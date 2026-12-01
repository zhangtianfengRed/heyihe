// Recovered component classes are registered by runtime/bootstrap.js and the
// asset-only bundles have no scripts. The custom CJS engine has no Creator
// virtual-module resolver, so create bundles directly instead of importing
// virtual:///prerequisite-imports/<name> in the engine's default factory.
exports.install=function(cc){
 cc.assetManager.factory.register('bundle',(id,data,options,done)=>{
  let bundle;
  try{
   bundle=cc.assetManager.getBundle(data.name);
   if(!bundle){
    bundle=data.name==='resources'?cc.resources:new cc.AssetManager.Bundle();
    data.base=data.base||id.replace(/\/$/,'')+'/';
    bundle.init(data);
   }
  }catch(error){done(error);return;}
  done(null,bundle);
 });
};
