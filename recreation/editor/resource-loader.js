// Every image acquisition has one matching release. Bundles stay mounted;
// their loaded assets do not stay resident once the last consumer lets go.
export function createResourceLoader(cc,options={}){
 const bundles=new Map(),images=new Map();
 const bundled=!!options.manifest;
 const key=url=>String(url).replace(options.resourceOrigin||'\0','/');
 const entry=url=>{const value=options.manifest[key(url)];if(!value)throw Error('资源未打入 Bundle: '+url);return value;};
 function trimBundles(){for(const [name,slot] of bundles){if(bundles.size<=(options.bundleCacheLimit||6))break;if(slot.users||!slot.value)continue;bundles.delete(name);cc.assetManager.removeBundle?.(slot.value);}}
 async function load(url,type){
  const spec=entry(url);let slot=bundles.get(spec.bundle);
  if(!slot){slot={users:0,value:null,promise:null};bundles.set(spec.bundle,slot);slot.promise=new Promise((resolve,reject)=>cc.assetManager.loadBundle(options.bundleOrigin+spec.bundle,(error,value)=>error?reject(error):resolve(value))).then(value=>(slot.value=value)).catch(error=>{if(bundles.get(spec.bundle)===slot)bundles.delete(spec.bundle);throw error;});}
  bundles.delete(spec.bundle);bundles.set(spec.bundle,slot);slot.users++;
  let unlocked=false;const unlock=()=>{if(unlocked)return;unlocked=true;slot.users--;trimBundles();};
  try{const b=await slot.promise,asset=await new Promise((resolve,reject)=>b.load(spec.path,type,(error,value)=>error?reject(error):resolve(value)));return {asset,unlock};}catch(error){unlock();throw error;}
 }
 return {
  async json(url){
   if(!bundled){const result=await fetch(url);if(!result.ok)throw Error('资源读取失败 '+url);return result.json();}
   const {asset,unlock}=await load(url,cc.JsonAsset);asset.addRef();
   try{return JSON.parse(JSON.stringify(asset.json));}finally{asset.decRef();unlock();}
  },
  async acquireImage(url){
   const id=key(url);let record=images.get(id);
   if(!record){
    record={users:0,promise:null};images.set(id,record);
    record.promise=(async()=>{if(bundled){const loaded=await load(url,cc.ImageAsset);loaded.asset.addRef();return loaded;}
     const image=new Image();image.src=url;await image.decode();const asset=new cc.ImageAsset(image);asset.addRef();return {asset,unlock(){}};
    })().catch(error=>{if(images.get(id)===record)images.delete(id);throw error;});
   }
   record.users++;
   let loaded;try{loaded=await record.promise;}catch(error){record.users--;throw error;}
   const {asset,unlock}=loaded;
   let released=false;
   return {asset,image:asset.data,release(){if(released)return;released=true;if(--record.users===0){images.delete(id);asset.decRef();unlock();}}};
  },
  stats(){return {imageEntries:images.size,imageUsers:[...images.values()].reduce((sum,r)=>sum+r.users,0),mountedBundles:bundles.size};}
 };
}
