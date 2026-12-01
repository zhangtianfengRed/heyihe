// Emit the Cocos 3.x AssetManager bundle format. These are real JsonAsset and
// ImageAsset imports, not directories merely renamed to "bundle".
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
exports.build=function(root,output){
 const manifest={};
 function bundle(name){
  const dir=path.join(output,'bundles',name),config={importBase:'import',nativeBase:'native',name,deps:[],uuids:[],paths:{},scenes:{},packs:{},versions:{import:[],native:[]},redirect:[],debug:false,extensionMap:{},hasPreloadScript:false,dependencyRelationships:{},types:['cc.JsonAsset','cc.ImageAsset']};
  const entries=new Map();
  function add(url,file,type,value){
   if(entries.has(url))return;
   const key=url.replace(/^\//,'').replace(/\.[^.\/]+$/,''),hash=crypto.createHash('sha256').update(name+':'+key).digest('hex').slice(0,32),uuid=hash.replace(/^(........)(....)(....)(....)(............)$/,'$1-$2-$3-$4-$5');
   const index=config.uuids.push(uuid)-1;config.paths[index]=[key,type==='json'?0:1];
   const dest=path.join(dir,'import',uuid.slice(0,2),uuid+'.json');fs.mkdirSync(path.dirname(dest),{recursive:true});
   if(type==='json')fs.writeFileSync(dest,JSON.stringify([1,0,0,[['cc.JsonAsset',['_name','json'],1]],[[0,0,1,3]],[[0,path.basename(key),value]],0,0,[],[],[]]));
   else{
    const extension=path.extname(file).toLowerCase(),formats={'.png':'0','.jpg':'1','.jpeg':'2','.webp':'4'};
    if(!formats[extension])throw Error('Unsupported bundle image '+file);
    fs.writeFileSync(dest,JSON.stringify([1,0,0,['cc.ImageAsset'],0,[{fmt:formats[extension],w:0,h:0},-1],[0],0,[],[],[]]));
    const native=path.join(dir,'native',uuid.slice(0,2),uuid+extension);fs.mkdirSync(path.dirname(native),{recursive:true});fs.copyFileSync(file,native);
   }
   manifest[url]={bundle:name,path:key,type};entries.set(url,true);
  }
  return {add,finish(){fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'config.json'),JSON.stringify(config));fs.writeFileSync(path.join(dir,'index.js'),'// Asset-only bundle.\n');return entries.size;}};
 }
 const ui=bundle('workshop-ui'),levels=bundle('level-catalog');
 const art=path.join(root,'recreation/editor/painted-assets-20261028'),metadata=JSON.parse(fs.readFileSync(path.join(art,'manifest.json'),'utf8'));
 ui.add('/editor/painted-assets-20261028/manifest.json',null,'json',metadata);
 for(const asset of Object.values(metadata.assets))ui.add('/editor/painted-assets-20261028/'+asset.file,path.join(art,asset.file),'image');
 const data=JSON.parse(fs.readFileSync(path.join(root,'recreation/custom-levels/levels.json'),'utf8'));
 levels.add('/api/editor/levels',null,'json',data.map(({outline,holes,...summary})=>summary));
 let imageCount=0;const levelBundles=[];
 for(const level of data){
  const name='level-'+String(level.level).padStart(3,'0'),images=bundle(name);
  images.add('/level-config/'+name+'.json',null,'json',level);
  const url=level.image;
  const relative=url.startsWith('/custom-levels/')?'recreation'+url:url.startsWith('/editor-assets/')?'restored-assets/'+url.slice('/editor-assets/'.length):null;
  if(!relative)throw Error('Unmapped level image '+url);
  const file=path.resolve(root,relative);if(!file.startsWith(path.resolve(root)+path.sep))throw Error('Image escapes workspace');
  images.add(url,file,'image');
  imageCount++;levelBundles.push({name,assets:images.finish()});
 }
 const counts={ui:ui.finish(),catalog:levels.finish(),images:imageCount,levelBundles};
 return {manifest,counts};
};
