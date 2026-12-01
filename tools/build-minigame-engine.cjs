const fs=require('node:fs'),path=require('node:path');
exports.build=async function(root,platform='BYTEDANCE'){
 const home=process.env.COCOS_CREATOR_HOME||path.join(process.env.ProgramData||'', 'Cocos/editors/Creator/3.8.8');
 const engine=path.join(home,'resources/resources/3d/engine');
 if(!fs.existsSync(engine))throw Error('找不到 Cocos Creator 3.8.8。请设置 COCOS_CREATOR_HOME 环境变量指向安装目录。');
 const cache=path.join(root,platform==='WECHAT'?'.build-cache/taptap-engine-v1':'.build-cache/douyin-engine-v2');fs.mkdirSync(cache,{recursive:true});
 const info=path.join(cache,'engine-build-result.json');
 if(!fs.existsSync(info)){
  console.log('正在首次编译 Cocos 引擎，首次构建会更慢…');
  const {buildEngine}=require(path.join(engine,'node_modules/@cocos/ccbuild'));
  const configs=JSON.parse(fs.readFileSync(path.join(root,'recreation/cocos-3.8.8/settings/v2/packages/engine.json'),'utf8'));
  const features=[...new Set([...configs.modules.configs.defaultConfig.includeModules.filter(f=>!f.startsWith('physics-')&&!['dragon-bones','spine-3.8','tiled-map','custom-pipeline'].includes(f)),'3d','particle','legacy-pipeline','physics-builtin','physics-2d-box2d'])];
  const result=await buildEngine({engine,out:cache,features,mode:'BUILD',platform,moduleFormat:'cjs',compress:false,sourceMap:false,split:false,flags:{DEBUG:false},mangleProperties:false,targets:{chrome:'80'}});
  fs.writeFileSync(info,JSON.stringify(result));
 }else console.log('复用已编译的 Cocos 引擎缓存');
 const result=JSON.parse(fs.readFileSync(info,'utf8'));
 // Original published components call super as ES5 functions.
 const babel=require(path.join(root,'analysis/build-tools/node_modules/@babel/core'));
 const file=path.join(cache,result.exports.cc);
 if(!fs.existsSync(path.join(cache,'lowered.flag'))){
  const transformed=babel.transformFileSync(file,{configFile:false,babelrc:false,comments:false,compact:true,presets:[[require.resolve(path.join(root,'analysis/build-tools/node_modules/@babel/preset-env')),{targets:{chrome:'49'},modules:false,loose:true,include:['@babel/plugin-transform-classes']}]]});
  fs.writeFileSync(file,transformed.code);fs.writeFileSync(path.join(cache,'lowered.flag'),'1');
 }
 return {cache,entry:result.exports.cc,engine,typescript:require(path.join(engine,'node_modules/typescript'))};
};
