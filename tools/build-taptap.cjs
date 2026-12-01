const fs=require('node:fs');
const path=require('node:path');

const root=path.resolve(__dirname,'..');
const project=path.join(root,'recreation/cocos-3.8.8');

function reserveVersion(counter){
 const lock=counter+'.lock';
 const fd=fs.openSync(lock,'wx');
 try{
  const current=fs.readFileSync(counter,'utf8').trim();
  const next=Number(current)+1;
  if(!/^\d+$/.test(current)||!Number.isSafeInteger(next))throw Error('TapTap 构建编号记录无效：'+counter);
  const temporary=counter+'.tmp';
  fs.writeFileSync(temporary,next+'\n');
  fs.renameSync(temporary,counter);
  return 'v'+String(next).padStart(4,'0');
 }finally{
  fs.closeSync(fd);
  fs.unlinkSync(lock);
 }
}

async function main(config=require('./taptap-build.json'),output=path.join(root,'dist/taptap'),counter=path.join(__dirname,'taptap-build-number.txt'),{resourcesOnly=false,resume}={}){
 if(resume&&(!/^v\d+$/.test(resume)||resourcesOnly))throw Error('无效的 TapTap 续建版本');
 for(const key of resourcesOnly?['resourceOrigin']:['appId','gameName','resourceOrigin']){
  if(!config[key]?.trim())throw Error('请填写 tools/taptap-build.json 中的 '+key);
 }
 const origin=new URL(config.resourceOrigin);
 if(origin.protocol!=='https:'||!origin.pathname.endsWith('/')||origin.search||origin.hash){
  throw Error('TapTap resourceOrigin 必须是以 / 结尾的 HTTPS 资源目录');
 }
 if(!/^\d+\.\d+\.\d+$/.test(config.gameVersion))throw Error('gameVersion 必须采用三段式版本号');
 let convertWechatToTap,engine;
 if(!resourcesOnly){
 const plugin=path.resolve(process.env.TAPTAP_CONVERTER_HOME||path.join(root,'.build-cache/taptap-minigame-tools'));
 const converter=path.join(plugin,'dist/converter-ts.js');
 if(!fs.existsSync(converter))throw Error('找不到 TapTap 官方转换器。请查看 tools/README-taptap.md');
 try{
  ({convertWechatToTap}=require(converter));
 }catch(error){
  if(error.code!=='MODULE_NOT_FOUND')throw error;
  throw Error('TapTap 转换器依赖未安装，请在 '+plugin+' 执行 npm ci --omit=dev',{cause:error});
 }
 engine=await require('./build-minigame-engine.cjs').build(root,'WECHAT');
 }

 fs.mkdirSync(output,{recursive:true});
 const version=resume||reserveVersion(counter);
 const destination=path.join(output,version);
 if(!resume)fs.mkdirSync(destination);
 const resourceURL=new URL(version+'/',origin).href;
 const resources=path.join(destination,'resources');
 const stage=path.join(destination,'wechat-stage');
 const converted=path.join(destination,'tap');
 const resourceRecord=path.join(destination,'resource-export.json');

 let resourceBundles;
 if(resume){
  const saved=JSON.parse(fs.readFileSync(resourceRecord,'utf8'));
  if(saved.resourceURL!==resourceURL||fs.existsSync(path.join(destination,'release.json')))throw Error('该版本无法续建');
  resourceBundles=saved.resourceBundles;
 }else{
 console.log('正在导出 TapTap '+version+' 的资源…');
 fs.mkdirSync(resources);
 fs.cpSync(path.join(project,'native/original'),path.join(resources,'original'),{recursive:true});
 require('./prune-retired-art.cjs').prune(root,path.join(resources,'original'));
 resourceBundles=require('./build-resource-bundles.cjs').build(root,resources);
 if(resourcesOnly){
  fs.writeFileSync(resourceRecord,JSON.stringify({resourceURL,resourceBundles}));
  console.log('将 '+resources+' 的内容部署至 '+resourceURL);
  return;
 }
 }
 console.log('正在编译 TapTap 启动代码和业务模块…');
 require('./prepare-minigame.cjs').prepare({
  root,out:stage,resourceURL,typescript:engine.typescript,resourceBundles,taptap:config
 });
 fs.writeFileSync(path.join(stage,'game.json'),JSON.stringify({
  appId:config.appId,deviceOrientation:'portrait',productName:config.gameName
 }));
 const engineOutput=path.join(stage,'engine');
 fs.mkdirSync(engineOutput,{recursive:true});
 const terser=require(path.join(engine.engine,'node_modules/terser'));
 const box2d=path.join(engine.engine,'node_modules/@cocos/box2d');
 const engineSource=fs.readFileSync(path.join(engine.cache,engine.entry),'utf8')
  .replace(/require\(["']@cocos\/box2d["']\)/g,"require('./box2d.js')");
 fs.writeFileSync(path.join(engineOutput,'cc.js'),(await terser.minify(engineSource)).code);
 fs.writeFileSync(path.join(engineOutput,'box2d.js'),fs.readFileSync(path.join(box2d,'index.js'),'utf8')
  .replace("require('./build/box2d/box2d.umd')","require('./box2d-impl.js')"));
 fs.copyFileSync(path.join(box2d,'build/box2d/box2d.umd.js'),path.join(engineOutput,'box2d-impl.js'));
 for(const name of ['web-adapter.js','engine-adapter.js']){
  let source=fs.readFileSync(path.join(engine.engine,'bin/adapter/minigame/wechat',name),'utf8');
  if(name==='engine-adapter.js'){
   const original='download(url, parseJson, options, options.onFileProgress, onComplete);';
   if(!source.includes(original))throw Error('无法安装 TapTap JSON 加载诊断');
   source=source.replace(original,`download(url, parseJson, options, options.onFileProgress, function (err, data) {
    if (!err || !/^https?:\\/\\//.test(url)) {
      onComplete(err, data);
      return;
    }
    // A previous CDN error can survive as an XML response in the host cache.
    var retryUrl = url + (url.indexOf('?') === -1 ? '?' : '&') + 'tapJsonRetry=' + Date.now();
    download(retryUrl, parseJson, { header: options.header, reload: true, cacheEnabled: false }, options.onFileProgress, function (retryError, retryData) {
      if (retryError) console.error('[TapTap JSON] ' + retryUrl + ' - ' + retryError.message);
      onComplete(retryError, retryData);
    });
   });`);
  }
  fs.writeFileSync(path.join(stage,name),source);
 }
 fs.copyFileSync(path.join(__dirname,'taptap-game-entry.cjs'),path.join(stage,'game.js'));
 await convertWechatToTap({source:stage,target:converted,gameVersion:config.gameVersion,useSubpackage:false});
 if(!fs.existsSync(path.join(converted,'game.zip')))throw Error('转换器没有生成 game.zip');
 fs.writeFileSync(path.join(destination,'release.json'),JSON.stringify({version,resourceURL,appId:config.appId},null,2));
 console.log('TapTap 包：'+path.join(converted,'game.zip'));
 console.log('将 '+resources+' 的内容部署至 '+resourceURL);
}

module.exports={main,reserveVersion};
if(require.main===module){
 const args=process.argv.slice(2);
 main(undefined,undefined,undefined,{resourcesOnly:args.includes('--resources-only'),resume:args.find(arg=>arg.startsWith('--resume='))?.slice(9)})
  .catch(error=>{console.error(error.stack||error.message);process.exitCode=1;});
}
