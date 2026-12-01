// Published effects contain GLSL ES 1.0 sources. Select WebGL1 before Cocos
// creates its graphics device; WebGL2 would request a missing glsl3.vert.
exports.init=async function(cc,config){
 const legacy=cc.cclegacy;
 if(!legacy.WebGLDevice)throw Error('WebGL1 graphics backend is missing');
 const descriptor=Object.getOwnPropertyDescriptor(legacy,'WebGL2Device');
 try{
  Object.defineProperty(legacy,'WebGL2Device',{value:undefined,writable:true,configurable:true});
  return await cc.game.init(config);
 }finally{
  if(descriptor)Object.defineProperty(legacy,'WebGL2Device',descriptor);
  else delete legacy.WebGL2Device;
 }
};
