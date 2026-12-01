const assert=require('node:assert/strict'),{init}=require('../recreation/minigame/graphics-init.cjs');
(async()=>{
 const WebGL1=class{},WebGL2=class{},legacy={WebGLDevice:WebGL1,WebGL2Device:WebGL2},config={settingsPath:'settings.json'};
 const descriptor=Object.getOwnPropertyDescriptor(legacy,'WebGL2Device');
 let called=0;const cc={cclegacy:legacy,game:{async init(value){called++;assert.equal(value,config);assert.equal(legacy.WebGL2Device,undefined);assert.equal(legacy.WebGLDevice,WebGL1);return 'initialized';}}};
 assert.equal(await init(cc,config),'initialized');assert.equal(called,1);assert.deepEqual(Object.getOwnPropertyDescriptor(legacy,'WebGL2Device'),descriptor);
 cc.game.init=async()=>{throw Error('init failed');};await assert.rejects(init(cc,config),/init failed/);assert.equal(legacy.WebGL2Device,WebGL2);
 await assert.rejects(init({cclegacy:{},game:{}},config),/WebGL1/);
 console.log('PASS: WebGL1 selection, original config forwarded, restore on success/failure, missing backend reported');
})().catch(error=>{console.error(error);process.exitCode=1;});
