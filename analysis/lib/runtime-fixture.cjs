const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'../..');
class Vec2{constructor(x=0,y=0){this.x=x;this.y=y;}clone(){return new Vec2(this.x,this.y);}set(x,y){if(typeof x==='object'){this.x=x.x;this.y=x.y;}else{this.x=x;this.y=y;}return this;}static distance(a,b){return Math.hypot(a.x-b.x,a.y-b.y);}}
exports.load=function(refactored=false,options={}){
 const definitions=new Map(),cache=new Map(),records=new Map(),order=[];
 const context=vm.createContext({console:{...console,error(){}},Math,Uint8Array,Uint16Array,Float32Array,Map,Set,WeakMap,TextEncoder,TextDecoder,Promise,setTimeout,clearTimeout,window:{},...(options.globals||{})});
 const resolve=(id,from)=>id.startsWith('.')?new URL(id,from).href:id;
 const System={register(id,deps,declare){if(typeof id!=='string'){deps(()=>{},{meta:{url:'bundle'}}).execute();return;}order.push({id,deps:[...deps]});records.set(id,{id,deps,declare,exports:{},state:0,watchers:[]});}};
 const requireModule=(id,from='')=>{let key=id.startsWith('.')?path.posix.normalize(path.posix.join(path.posix.dirname(from),id)):id;if(!definitions.has(key)&&definitions.has(key+'.js'))key+='.js';if(cache.has(key))return cache.get(key).exports;if(!definitions.has(key))throw Error('Missing CommonJS '+key);const module={exports:{}};cache.set(key,module);definitions.get(key)(p=>requireModule(p,key),module,module.exports);return module.exports;};
 if(refactored){const base=path.join(root,'recreation/cocos-3.8.8/native/vendor/refactored'),manifest=JSON.parse(fs.readFileSync(path.join(base,'manifest.json')));for(const file of [...manifest.files,'registry.js'])vm.runInContext(fs.readFileSync(path.join(base,file),'utf8'),context,{filename:file});context.window.installRefactoredDefinitions((id,fn)=>definitions.set(id,fn),requireModule,System);}
 else{vm.runInContext(fs.readFileSync(path.join(root,'output/behavior-refactor/baseline/definitions.js'),'utf8'),context);context.window.installOriginalDefinitions((id,fn)=>definitions.set(id,fn),requireModule,System);}
 for(const id of definitions.keys())if(!id.startsWith('@swc/'))requireModule(id);
 const engine=options.cc||{Vec2,Vec3:Vec2,cclegacy:{_RF:{push(){},pop(){}}}};
 records.set('cc',{exports:engine,state:3,watchers:[]});
 function instantiate(id){const rec=records.get(id);if(!rec)throw Error('Missing System '+id);if(rec.state)return rec;rec.state=1;rec.declaration=rec.declare((key,value)=>{if(typeof key==='string')rec.exports[key]=value;else Object.assign(rec.exports,key);for(const update of rec.watchers)update(rec.exports);return value;},{id,meta:{url:id}});rec.children=rec.deps.map((dep,index)=>{const child=instantiate(resolve(dep,id)),setter=rec.declaration.setters?.[index];if(setter){child.watchers.push(setter);setter(child.exports);}return child;});return rec;}
 function execute(rec){if(rec.state>=2)return rec.exports;rec.state=2;for(const child of rec.children||[])execute(child);rec.declaration?.execute();rec.state=3;return rec.exports;}
 return {order,records,Vec2,cc:engine,context,stub(file,exports){records.set('chunks:///_virtual/'+file,{exports,state:3,watchers:[]});},load:file=>execute(instantiate('chunks:///_virtual/'+file))};
};
