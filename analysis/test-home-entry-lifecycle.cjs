const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const file='dist/douyin/v0010/game/runtime/ui-skin.js',source=fs.readFileSync(file,'utf8');
const block=source.match(/const homeNode\s*=\s*main.node;[\s\S]*?entry.refresh\(\);/)?.[0];
assert(block,'Missing home-node subscription cleanup');
function fixture(){
 const listeners=new Set();let destroy;
 const node={isValid:true,once(name,fn){destroy=fn;}},main={node},desktop={isValid:true},sidebar={isValid:true};
 const state={desktopSupported:true,desktopAdded:false,sidebarSupported:true,sidebarDone:false};
 const entry={subscribe(fn){listeners.add(fn);fn(state);return()=>listeners.delete(fn);},refresh(){for(const fn of listeners)fn(state);}};
 vm.runInNewContext(block,{main,desktop,sidebar,entry,cc:{isValid:n=>!!n?.isValid&&!n.destroying,Node:{EventType:{NODE_DESTROYED:'destroy'}}}});
 return {listeners,node,main,desktop,sidebar,state,entry,destroy:()=>destroy()};
}
const a=fixture();assert.equal(a.desktop.active,true);a.main.node=null;a.node.isValid=false;assert.doesNotThrow(()=>a.entry.refresh());assert.equal(a.listeners.size,0);
const b=fixture();b.destroy();assert.equal(b.listeners.size,0);assert.doesNotThrow(()=>b.entry.refresh());
const c=fixture();c.node.destroying=true;assert.doesNotThrow(()=>c.entry.refresh());assert.equal(c.listeners.size,0);
const runtime=fs.readFileSync('dist/douyin/v0010/game/runtime/original-runtime.js','utf8'),scope={};vm.runInNewContext(runtime,scope);assert.equal(typeof scope.installRefactoredDefinitions,'function');
const boot=fs.readFileSync('dist/douyin/v0010/game/runtime/bootstrap.js','utf8');assert(boot.includes("require('./original-runtime.js')"));assert(!boot.includes('vendor/refactored/registry.js'));
console.log('PASS: live updates, null main.node after destruction, pending destruction, unsubscribe on node destruction, combined runtime registers without registry imports');
