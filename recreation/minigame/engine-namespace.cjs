// Official mini-game adapters patch cclegacy. Some legacy exports (including
// AssetLibrary) are getter-only deprecation shims; never assign over them.
exports.install=function(cc,scope,platform){
 const legacy=cc.cclegacy;
 if(!legacy)throw Error('Cocos cclegacy namespace is missing');
 for(const key of Object.keys(cc)){
  if(!(key in legacy))Object.defineProperty(legacy,key,{value:cc[key],writable:true,configurable:true,enumerable:true});
 }
 scope.cc=legacy;scope.tt=platform;scope.window=scope.window||scope;scope.window.cc=legacy;
 return legacy;
};
