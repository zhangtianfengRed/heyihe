// Code-only hotfix: preserve v0010 resource URLs and avoid recompiling assets.
const fs=require('node:fs'),path=require('node:path');
const runtime=path.resolve(__dirname,'../dist/douyin/v0010/game/runtime');
const vendor=path.join(runtime,'vendor/refactored');
const names=[...JSON.parse(fs.readFileSync(path.join(vendor,'manifest.json'),'utf8')).files,'registry.js'];
const combined=path.join(runtime,'original-runtime.js');
if(names.every(name=>fs.existsSync(path.join(vendor,name)))){
 fs.writeFileSync(combined,'var window=globalThis;\n'+names.map(name=>fs.readFileSync(path.join(vendor,name),'utf8')).join('\n;\n'));
}else if(!fs.existsSync(combined))throw Error('Original runtime modules are missing');
const bootstrap=path.join(runtime,'bootstrap.js');
let code=fs.readFileSync(bootstrap,'utf8').replace(/const useRefactored =[\s\S]*?const factories =/,"const useRefactored = true;\nrequire('./original-runtime.js');\nconst factories =");
if(!code.includes("require('./original-runtime.js')"))throw Error('Bootstrap hotfix did not apply');
fs.writeFileSync(bootstrap,code);
fs.writeFileSync(path.join(runtime,'host-state.js'),"module.exports=require('./host.js').createHost(tt,'https://gamecasual.redtianfeng.xyz/v0010/',()=>{throw Error('Runtime scripts are statically packaged');});\n");
const skin=path.join(runtime,'ui-skin.js');code=fs.readFileSync(skin,'utf8');
if(code.includes('!main.node.isValid'))code=code.replace(/const unsubscribe = entry.subscribe\([\s\S]*?entry.refresh\(\);/,`const homeNode=main.node;
let unsubscribe=()=>{};
unsubscribe=entry.subscribe(state=>{if(!cc.isValid(homeNode,true)){unsubscribe();return;}if(desktop.isValid)desktop.active=state.desktopSupported&&!state.desktopAdded;if(sidebar.isValid)sidebar.active=state.sidebarSupported&&!state.sidebarDone;});
homeNode.once(cc.Node.EventType.NODE_DESTROYED,()=>unsubscribe());
entry.refresh();`);
if(code.includes('!main.node.isValid'))throw Error('Subscription hotfix did not apply');
fs.writeFileSync(skin,code);
for(const name of names){const file=path.resolve(vendor,name);if(!file.startsWith(runtime+path.sep))throw Error('Unexpected output path');if(fs.existsSync(file))fs.unlinkSync(file);}
console.log('Patched v0010 runtime loading and home subscription cleanup; resource URLs unchanged.');
