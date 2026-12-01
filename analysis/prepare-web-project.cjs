const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const parser=require('D:/rev/.npm-cache/_npx/a1722018f28f9df2/node_modules/@babel/parser');
const root=path.resolve(__dirname,'..'),project=path.join(root,'recreation/cocos-3.8.8');
const extracted=path.join(root,'extracted/wechat-wx47f02a2991c4baf9-v1');
const template='C:/ProgramData/Cocos/editors/Creator/3.8.8/resources/templates/empty-2d';
fs.mkdirSync(project,{recursive:true});
fs.cpSync(template,project,{recursive:true});
for(const dir of ['assets','native/original','native/vendor','settings/v2/packages','build-templates/web-desktop'])fs.mkdirSync(path.join(project,dir),{recursive:true});
fs.writeFileSync(path.join(project,'package.json'),JSON.stringify({name:'heyihe-web-restoration',uuid:'71ddc66b-e073-4674-a389-1ce9f334765e',creator:{version:'3.8.8'},version:'1.0.0'},null,2));
const modules=[];
for(const relative of ['__APP__/game.js','_subpackages_main_/subpackages/main/game.js','_subpackages_resources_/subpackages/resources/game.js','_subpackages_config_/subpackages/config/game.js','_subpackages_Script_bundle_/subpackages/Script_bundle/game.js']){
 const source=fs.readFileSync(path.join(extracted,relative),'utf8');
 const ast=parser.parse(source,{sourceType:'script'});
 function walk(n){if(!n||typeof n!=='object')return;if(n.type==='CallExpression'&&n.callee.name==='define'&&typeof n.arguments[0]?.value==='string'){
  const id=n.arguments[0].value;
  if(!['cocos-js/cc.b9338.js','engine-adapter.js','web-adapter.js','first-screen.js','game.js','src/system.bundle.f45da.js','src/polyfills.bundle.43263.js','application.aa5e4.js','src/import-map.b97c0.js'].includes(id))modules.push(source.slice(n.start,n.end)+';');
 }for(const v of Object.values(n)){if(Array.isArray(v))v.forEach(walk);else if(v&&typeof v==='object')walk(v)}}walk(ast);
}
fs.writeFileSync(path.join(project,'native/vendor/original-definitions.js'),`window.installOriginalDefinitions=function(define,require,System){\n${modules.join('\n')}\n};\n`);
const bundles={internal:'__APP__/assets/internal','start-scene':'__APP__/assets/start-scene',resources:'_subpackages_resources_/subpackages/resources',main:'_subpackages_main_/subpackages/main',config:'_subpackages_config_/subpackages/config',Script_bundle:'_subpackages_Script_bundle_/subpackages/Script_bundle'};
for(const [name,relative]of Object.entries(bundles)){
 const dest=path.join(project,'native/original',name);fs.cpSync(path.join(extracted,relative),dest,{recursive:true});
 const config=fs.readdirSync(dest).find(x=>/^config\..*\.json$/.test(x));fs.copyFileSync(path.join(dest,config),path.join(dest,'config.json'));
 fs.writeFileSync(path.join(dest,'index.js'),'/* Original declarations are loaded by RestoreBootstrap. */\n');
}
const cache=path.join(root,'input/wechat-gamecaches');
const cacheIndex=JSON.parse(fs.readFileSync(path.join(cache,'cacheList.json'),'utf8'));
const mapping=[];
for(const [url,info]of Object.entries(cacheIndex.files)){
 const parsed=new URL(url);if(parsed.hostname!=='ares.kampfiregames.cn'||!parsed.pathname.startsWith('/jigsaw/remote/remote/'))continue;
 const relative=parsed.pathname.slice('/jigsaw/remote/remote/'.length);
 const input=path.join(cache,info.url.replace('wxfile://usr/gamecaches/',''));
 if(!fs.existsSync(input))continue;
 const dest=path.join(project,'native/original/remote',relative);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(input,dest);
 mapping.push({url,source:input,target:dest,sha256:crypto.createHash('sha256').update(fs.readFileSync(dest)).digest('hex')});
}
const remote=path.join(project,'native/original/remote');fs.mkdirSync(remote,{recursive:true});fs.copyFileSync(path.join(root,'input/remote-wechat/config.62e77.json'),path.join(remote,'config.json'));
fs.writeFileSync(path.join(remote,'index.js'),'/* Original remote bundle has no independent game code. */');
fs.writeFileSync(path.join(root,'evidence/cache-url-mapping.json'),JSON.stringify(mapping,null,2));
const scriptUUID='eedc9d82-927f-4219-b8a7-b209ee037230',sceneUUID='184dcfc0-f16b-4d07-9937-b713c0129b7b';
fs.writeFileSync(path.join(project,'assets/RestoreBootstrap.ts.meta'),JSON.stringify({ver:'4.0.24',importer:'typescript',imported:true,uuid:scriptUUID,files:[],subMetas:{},userData:{}},null,2));
const scene=[{__type__:'cc.SceneAsset',_name:'Restore',_objFlags:0,_native:'',scene:{__id__:1}},{__type__:'cc.Scene',_name:'Restore',_objFlags:0,_parent:null,_children:[{__id__:2}],_active:true,_components:[],_prefab:null,autoReleaseAssets:false,_globals:{__id__:4},_id:sceneUUID},{__type__:'cc.Node',_name:'RestoreBootstrap',_objFlags:0,_parent:{__id__:1},_children:[],_active:true,_components:[{__id__:3}],_prefab:null,_lpos:{__type__:'cc.Vec3',x:0,y:0,z:0},_lrot:{__type__:'cc.Quat',x:0,y:0,z:0,w:1},_lscale:{__type__:'cc.Vec3',x:1,y:1,z:1},_mobility:0,_layer:1073741824,_euler:{__type__:'cc.Vec3',x:0,y:0,z:0},_id:'restore-bootstrap'},{__type__:scriptUUID,_name:'',_objFlags:0,node:{__id__:2},_enabled:true,__prefab:null,_id:'restore-component'},{__type__:'cc.SceneGlobals'}];
fs.writeFileSync(path.join(project,'assets/Restore.scene'),JSON.stringify(scene,null,2));
fs.writeFileSync(path.join(project,'assets/Restore.scene.meta'),JSON.stringify({ver:'1.1.50',importer:'scene',imported:true,uuid:sceneUUID,files:['.json'],subMetas:{},userData:{}},null,2));
fs.writeFileSync(path.join(root,'analysis/web-build-config.json'),JSON.stringify({name:'heyihe',platform:'web-desktop',debug:true,sourceMaps:true,startScene:sceneUUID,scenes:[{url:'db://assets/Restore.scene',uuid:sceneUUID}],buildPath:'project://build',outputName:'web',md5Cache:false,orientation:'portrait',mainBundleCompressionType:'merge_dep'},null,2));
console.log(JSON.stringify({project,definitions:modules.length,cachedResources:mapping.length,sceneUUID}));
