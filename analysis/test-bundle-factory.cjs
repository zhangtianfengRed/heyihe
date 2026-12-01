const assert=require('node:assert/strict');
const {install}=require('../recreation/minigame/bundle-factory.cjs');
const bundles=new Map();let handler,created=0;
class Bundle{constructor(){created++;}init(data){if(data.name==='broken')throw Error('bad config');this.config=data;bundles.set(data.name,this);}}
const resources=new Bundle(),cc={resources,AssetManager:{Bundle},assetManager:{getBundle:name=>bundles.get(name),factory:{register(type,fn){assert.equal(type,'bundle');handler=fn;}}}};
install(cc);
function load(name,base){let calls=0,result,error;handler('https://example.test/v0010/'+name,{name,base},{},(e,b)=>{calls++;error=e;result=b;});assert.equal(calls,1);return {result,error};}
const first=load('internal');assert.ifError(first.error);assert.equal(first.result.config.base,'https://example.test/v0010/internal/');
const before=created;assert.equal(load('internal').result,first.result);assert.equal(created,before);
assert.equal(load('resources','/cached/').result,resources);assert.equal(resources.config.base,'/cached/');
assert(load('broken').error);assert.ifError(load('level-001').error);
console.log('PASS: synchronous local bundle creation without virtual imports, reuse, resources singleton, preserved cache base, error propagation');
