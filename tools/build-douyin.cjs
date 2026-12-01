const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const config=JSON.parse(fs.readFileSync(path.join(__dirname,'douyin-build.json'),'utf8'));
function local(relative){const target=path.resolve(root,relative);if(!target.startsWith(root+path.sep))throw Error('Path must be inside the project');return target;}
async function main(){
 const started=Date.now();
 console.log('[1/7] 构建开始，正在检查引擎和构建缓存…');
 const output=local(config.outputDirectory),project=local(config.projectDirectory);
 const resourceOnly=process.argv.includes('--resources-only');
 const engine=resourceOnly?null:await require('./build-minigame-engine.cjs').build(root);
 fs.mkdirSync(output,{recursive:true});
 let next=1;
 for(const name of fs.readdirSync(output)){const match=/^v(\d+)(?:\.failed)?$/.exec(name);if(match)next=Math.max(next,Number(match[1])+1);}
 let version,destination;
 while(true){version='v'+String(next++).padStart(4,'0');destination=path.join(output,version);try{fs.mkdirSync(destination);break;}catch(error){if(error.code!=='EEXIST')throw error;}}
 const resourceURL=new URL(version+'/',config.resourceOrigin).href;
 console.log('[2/7] 已创建版本 '+version+'，正在导出原版 Bundle…');
 try{
  const resources=path.join(destination,'resources');fs.mkdirSync(resources);
  fs.cpSync(path.join(project,'native/original'),path.join(resources,'original'),{recursive:true,errorOnExist:true,force:false});
  require('./prune-retired-art.cjs').prune(root,path.join(resources,'original'));
  console.log('[3/7] 正在导出界面和各关卡的远程 Bundle…');
  const resourceBundles=require('./build-resource-bundles.cjs').build(root,resources);
  fs.writeFileSync(path.join(destination,'bundle-report.json'),JSON.stringify(resourceBundles.counts,null,2));
  if(engine){
   console.log('[4/7] 正在编译小游戏启动代码和界面逻辑…');
   const game=path.join(destination,'game');fs.mkdirSync(game);
   require('./prepare-minigame.cjs').prepare({root,out:game,resourceURL,typescript:engine.typescript,resourceBundles});
   fs.mkdirSync(path.join(game,'engine'));
   const terser=require(path.join(engine.engine,'node_modules/terser'));
   console.log('[5/7] 正在处理引擎代码，此阶段可能需要一些时间…');
   const minified=await terser.minify(fs.readFileSync(path.join(engine.cache,engine.entry),'utf8'),{compress:{passes:1},mangle:true,format:{comments:false}});
   fs.writeFileSync(path.join(game,'engine/cc.js'),minified.code);
   // ccbuild leaves the JavaScript Box2D package external; mini-games cannot
   // resolve node_modules, so package it with explicit local .js imports.
   const box2d=path.join(engine.engine,'node_modules/@cocos/box2d');
   fs.writeFileSync(path.join(game,'engine/cc.js'),minified.code.replace(/require\(["']@cocos\/box2d["']\)/g,"require('./box2d.js')"));
   fs.writeFileSync(path.join(game,'engine/box2d.js'),fs.readFileSync(path.join(box2d,'index.js'),'utf8').replace("require('./build/box2d/box2d.umd')","require('./box2d-impl.js')"));
   const boxImpl=await terser.minify(fs.readFileSync(path.join(box2d,'build/box2d/box2d.umd.js'),'utf8'),{compress:{passes:1},mangle:true,format:{comments:false}});
   fs.writeFileSync(path.join(game,'engine/box2d-impl.js'),boxImpl.code);
   for(const file of ['web-adapter.js','engine-adapter.js'])fs.copyFileSync(path.join(engine.engine,'bin/adapter/minigame/bytedance',file),path.join(game,file));
   const runtime=path.join(game,'runtime/original-runtime.js');
   console.log('[6/7] 正在打包游戏逻辑和平台适配器…');
   const sourceDir=path.join(project,'native/vendor/refactored'),runtimeManifest=JSON.parse(fs.readFileSync(path.join(sourceDir,'manifest.json'),'utf8'));
   const runtimeParts=['var window=globalThis;'];
   for(const file of [...runtimeManifest.files,'registry.js']){
    const compact=await terser.minify(fs.readFileSync(path.join(sourceDir,file),'utf8'),{compress:false,mangle:true,keep_classnames:true,keep_fnames:true,format:{comments:false}});
    runtimeParts.push(compact.code);
   }
   fs.writeFileSync(runtime,runtimeParts.join('\n;\n'));
   fs.writeFileSync(path.join(game,'game.js'),`require('./web-adapter.js');\n(async()=>{await require('./early-loading.js').show(tt,globalThis,require('./startup-background.js'));\nconst cc=require('./engine/cc.js');\nrequire('./engine-namespace.js').install(cc,globalThis,tt);\nrequire('./engine-adapter.js');\nrequire('./bundle-factory.js').install(cc);\nconst host=require('./runtime/host-state.js');\nconst load=cc.assetManager.loadBundle.bind(cc.assetManager);\ncc.assetManager.loadBundle=(name,opts,done)=>{if(typeof opts==='function'){done=opts;opts={};}return load(name==='internal'?host.resourceURL('original/internal'):name,opts||{},done);};\nawait require('./graphics-init.js').init(cc,{debugMode:0,settingsPath:'settings.json',overrideSettings:{profiling:{showFPS:false}}});cc.game.run();await new (require('./runtime/bootstrap.js').RestoreBootstrap)().start();})().catch(error=>{console.error(error);tt.showModal({title:'加载失败',content:'资源加载失败，请检查网络后重试',showCancel:false});});\n`);
   const invalid=[];const walk=dir=>{for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())walk(p);else if(/\.(png|mp3|jpg|wav|webp|astc)$/.test(p)||e.name==='levels.json')invalid.push(path.relative(game,p));}};walk(game);
   if(invalid.length)throw Error('首包包含关卡资源：'+invalid.join(','));
   let mainBytes=0;const measure=dir=>{for(const item of fs.readdirSync(dir,{withFileTypes:true})){const file=path.join(dir,item.name);if(item.isDirectory())measure(file);else mainBytes+=fs.statSync(file).size;}};measure(game);
   if(mainBytes>4*1024*1024)throw Error('首包超过 4 MiB：'+mainBytes+' bytes');
   console.log('首包：'+(mainBytes/1024/1024).toFixed(2)+' MiB；关卡资源不在首包内');
  }
  fs.writeFileSync(path.join(destination,'release.json'),JSON.stringify({version,resourceURL,appId:config.appId,status:resourceOnly?'resources-only':'built-not-device-verified',createdAt:new Date().toISOString()},null,2));
  console.log('[7/7] 输出检查完成');
  fs.writeFileSync(path.join(destination,'UPLOAD.txt'),`将 resources 目录内的内容上传至域名的 /${version}/ 目录。\n资源地址：${resourceURL}\n${resourceOnly?'仅资源导出':'game 为抖音开发者工具导入目录，尚需真机验证'}\n保留 original/ 和 bundles/ 两个目录层级。\nworkshop-ui 为公共美术 Bundle；level-catalog 为轻量目录；level-001 等各自包含本关配置和图片。\n通过 bundle.load 按单个资源加载，不整包预下载。\n不得覆盖其他版本目录。\n`);
  console.log(`导出完成：${path.relative(root,destination)}\n下载地址：${resourceURL}\n${resourceOnly?'未生成抖音包':'已生成 game 目录（尚未真机验证）'}`);
  console.log(`资源目录：${path.relative(root,resources)}\n${resourceOnly?'':'包体目录：'+path.relative(root,path.join(destination,'game'))+'\n'}耗时：${((Date.now()-started)/1000).toFixed(1)} 秒`);
 }catch(error){fs.writeFileSync(path.join(destination,'FAILED.txt'),error.message);throw error;}
}
main().catch(error=>{console.error(error.stack||error.message);process.exitCode=1;});
