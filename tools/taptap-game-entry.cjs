if(typeof wx==='undefined')GameGlobal.wx=tap;
require('./web-adapter.js');

(async()=>{
 const cc=require('./engine/cc.js');
 const legacy=cc.cclegacy;
 for(const key of Object.keys(cc)){
  if(!(key in legacy))Object.defineProperty(legacy,key,{value:cc[key],configurable:true});
 }
 globalThis.cc=legacy;
 GameGlobal.cc=legacy;
 if(globalThis.window)globalThis.window.cc=legacy;
 require('./engine-adapter.js');
 require('./bundle-factory.js').install(cc);
 const host=require('./runtime/host-state.js');
 const load=cc.assetManager.loadBundle.bind(cc.assetManager);
 cc.assetManager.loadBundle=(name,options,done)=>{
  if(typeof options==='function'){done=options;options={};}
  return load(name==='internal'?host.resourceURL('original/internal'):name,options||{},done);
 };
 await require('./graphics-init.js').init(cc,{debugMode:0,settingsPath:'settings.json',overrideSettings:{profiling:{showFPS:false}}});
 cc.game.run();
 await new (require('./runtime/bootstrap.js').RestoreBootstrap)().start();
})().catch(error=>{
 console.error(error);
 if(tap.showModal)tap.showModal({title:'加载失败',content:'请检查网络后重试',showCancel:false});
});
