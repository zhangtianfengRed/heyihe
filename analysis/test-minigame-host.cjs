const assert=require('node:assert/strict');
const {createHost}=require('../recreation/minigame/host.cjs');
const values=new Map(),requests=[];
const tt={getStorageSync:k=>values.get(k),setStorageSync:(k,v)=>values.set(k,v),removeStorageSync:k=>values.delete(k),request:o=>{requests.push(o);o.success({statusCode:200,data:o.responseType==='arraybuffer'?new ArrayBuffer(2):'[{"level":1}]'});},createImage:()=>({width:100,height:200}),createCanvas:()=>({getContext:()=>({})})};
(async()=>{
 const host=createHost(tt,'https://gamecasual.redtianfeng.xyz/v0002/',()=>{});
 host.localStorage.setItem('test','1');assert.equal(host.localStorage.getItem('test'),'1');
 const response=await host.fetch('/api/editor/levels');assert.deepEqual(await response.json(),[{level:1}]);assert.equal(requests[0].url,'https://gamecasual.redtianfeng.xyz/v0002/custom-levels/levels.json');
 assert.equal(host.resourceURL('/custom-levels/a.png'),'https://gamecasual.redtianfeng.xyz/v0002/custom-levels/a.png');
 assert.equal(new host.URL('./a','chunks:///_virtual/test.js').href,'chunks:///_virtual/a');
 const image=new host.Image();image.onload();await image.decode();assert.equal(image.naturalWidth,100);
 console.log('PASS: local storage, versioned config requests, resource URL, System module URL, image decode');
})().catch(e=>{console.error(e);process.exitCode=1;});
