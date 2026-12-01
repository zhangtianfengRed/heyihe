const fs=require('node:fs'),path=require('node:path');
process.env.NODE_PATH=path.join(__dirname,'build-tools/node_modules');require('node:module').Module._initPaths();
const project=path.resolve(__dirname,'../recreation/cocos-3.8.8');
const engine=path.resolve('C:/ProgramData/Cocos/editors/Creator/3.8.8/resources/resources/3d/engine');
const {buildEngine}=require(engine+'/node_modules/@cocos/ccbuild');
const ts=require(engine+'/node_modules/typescript');
const out=path.join(project,'build/web');
(async()=>{
 fs.mkdirSync(out,{recursive:true});
 const engineOut=path.join(out,'engine-web');
 if(!fs.existsSync(path.join(engineOut,'engine-build-result.json'))){
  const engineSettings=JSON.parse(fs.readFileSync(path.join(project,'settings/v2/packages/engine.json'),'utf8'));
  const features=[...new Set([...engineSettings.modules.configs.defaultConfig.includeModules.filter(f=>!f.startsWith('physics-')&&!['dragon-bones','spine-3.8','tiled-map','custom-pipeline'].includes(f)),'3d','particle','legacy-pipeline','physics-2d-framework'])];
  process.chdir(engine);
  const result=await buildEngine({engine,out:engineOut,features,mode:'BUILD',platform:'HTML5',moduleFormat:'esm',compress:false,sourceMap:false,split:false,flags:{DEBUG:true},mangleProperties:false,targets:{chrome:'120'}});
  fs.writeFileSync(path.join(engineOut,'engine-build-result.json'),JSON.stringify(result,null,2));
 }
 const result=JSON.parse(fs.readFileSync(path.join(engineOut,'engine-build-result.json'),'utf8'));
 // Published 3.8.5 components use ES5 super.call(this). Lower the 3.8.8 engine
 // classes as well, rather than rewriting the recovered gameplay constructors.
 const lowered=path.join(engineOut,'es5-call-compatible.flag');
 if(!fs.existsSync(lowered)){
   const babel=require(path.join(__dirname,'build-tools/node_modules/@babel/core'));
   const transformed=babel.transformFileSync(path.join(engineOut,result.exports.cc),{configFile:false,babelrc:false,comments:false,compact:false,presets:[[require.resolve('@babel/preset-env'),{targets:{chrome:'49'},modules:false,loose:true,include:['@babel/plugin-transform-classes']}]]});
   fs.writeFileSync(path.join(engineOut,result.exports.cc),transformed.code);fs.writeFileSync(lowered,'3.8.8 engine; ES5-compatible classes');
 }
 fs.cpSync(path.join(project,'native'),out,{recursive:true});
 require('../tools/prune-retired-art.cjs').prune(path.resolve(__dirname,'..'),path.join(out,'original'));
 require('../tools/stage-web-resources.cjs').stage(path.resolve(__dirname,'..'),out);
 const source=fs.readFileSync(path.join(project,'assets/RestoreBootstrap.ts'),'utf8');
 const compiled=ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2020,module:ts.ModuleKind.ES2020,experimentalDecorators:true}});
 fs.writeFileSync(path.join(out,'RestoreBootstrap.js'),compiled.outputText);
 const originalSettings=JSON.parse(fs.readFileSync(path.resolve(__dirname,'../extracted/wechat-wx47f02a2991c4baf9-v1/__APP__/src/settings.b3691.json'),'utf8'));
 originalSettings.engine.platform='web-desktop';originalSettings.scripting.scriptPackages=[];
 originalSettings.assets.server='';originalSettings.assets.preloadBundles=[];originalSettings.assets.projectBundles=[];originalSettings.launch.launchScene='';
 originalSettings.screen.exactFitScreen=false;originalSettings.screen.designResolution={width:720,height:1560,policy:3};
 fs.writeFileSync(path.join(out,'settings.json'),JSON.stringify(originalSettings));
 fs.writeFileSync(path.join(out,'index.html'),`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=no"><title>脑子跟不上</title><style>html,body{margin:0;width:100%;height:100%;background:#d9e0e5;overflow:hidden}#GameDiv{position:absolute;inset:0;margin:auto;width:min(100vw,46.1538vh);height:100%;background:#fcf9ed}#Cocos3dGameContainer,#GameCanvas{width:100%;height:100%}canvas{display:block;touch-action:none}</style><script type="importmap">${JSON.stringify({imports:{cc:'./engine-web/'+result.exports.cc}})}</script></head><body><div id="startup-cover" style="position:fixed;inset:0;z-index:1500;background:#fcf9ed;display:grid;place-items:center;color:#75432f;font:18px Microsoft YaHei,sans-serif">正在准备…</div><div id="GameDiv"><div id="Cocos3dGameContainer"><canvas id="GameCanvas" tabindex="0"></canvas></div></div><script type="module">
import * as cc from 'cc';
import {RestoreBootstrap} from './RestoreBootstrap.js';
window.__engine=cc;window.__bootErrors=[];
window.addEventListener('error',e=>window.__bootErrors.push(String(e.error?.stack||e.message)));
window.addEventListener('unhandledrejection',e=>window.__bootErrors.push(String(e.reason?.stack||e.reason)));
const load=cc.assetManager.loadBundle.bind(cc.assetManager);
cc.assetManager.loadBundle=(name,opts,done)=>{if(typeof opts==='function'){done=opts;opts={};}return load(name==='internal'?new URL('original/internal',location.href).href:name,opts||{},done);};
cc.assetManager.factory.register('bundle',(id,data,options,done)=>{try{let bundle=cc.assetManager.getBundle(data.name);if(!bundle){bundle=data.name==='resources'?cc.resources:new cc.AssetManager.Bundle();data.base=data.base||id+'/';bundle.init(data);}done(null,bundle);}catch(e){done(e);}});
// The original WeChat shader payload contains GLSL1 only. Select WebGL1 rather
// than replacing the original effects with guessed browser materials.
const webgl2=globalThis.WebGL2RenderingContext;globalThis.WebGL2RenderingContext=undefined;
try{await cc.game.init({debugMode:3,settingsPath:'./settings.json',overrideSettings:{profiling:{showFPS:false}}});globalThis.WebGL2RenderingContext=webgl2;cc.game.run();await new RestoreBootstrap().start();}catch(e){globalThis.WebGL2RenderingContext=webgl2;console.error(e);window.__bootErrors.push(String(e.stack||e));const d=document.createElement('pre');d.style.cssText='position:fixed;inset:0;background:#fff;z-index:2000;white-space:pre-wrap';d.textContent=e.stack||e;document.body.appendChild(d);}
</script></body></html>`);
 require('../tools/adapt-static-web.cjs').adapt(out);
 console.log(JSON.stringify({out,engineExports:result.exports,success:true}));
})().catch(e=>{console.error(e);process.exitCode=1;});






