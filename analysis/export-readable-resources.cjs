const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const project=path.resolve(__dirname,'..'),root=path.join(project,'recreation/cocos-3.8.8/native/original');
const out=path.join(project,'restored-assets'),completion=JSON.parse(fs.readFileSync(path.join(project,'evidence/bundle-completion-report.json'),'utf8'));
const inventory=JSON.parse(fs.readFileSync(path.join(project,'evidence/bundle-resource-index.json'),'utf8'));
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
function decode(value){const [id,...suffix]=value.split('@');if(id.length!==22)return value;let hex=id.slice(0,2);for(let i=2;i<22;i+=2){const a=alphabet.indexOf(id[i]),b=alphabet.indexOf(id[i+1]);hex+=(a>>2).toString(16)+(((a&3)<<2)|(b>>4)).toString(16)+(b&15).toString(16);}return hex.slice(0,8)+'-'+hex.slice(8,12)+'-'+hex.slice(12,16)+'-'+hex.slice(16,20)+'-'+hex.slice(20)+(suffix.length?'@'+suffix.join('@'):'');}
const exported=[],compiled=[];
function write(relative,data){const file=path.join(out,relative);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,data);return crypto.createHash('sha256').update(data).digest('hex');}
const derived=JSON.parse(fs.readFileSync(path.join(project,'evidence/splash-reference-restoration.json'),'utf8'));
for(const item of completion.imports){
 const original=JSON.parse(fs.readFileSync(path.join(root,item.relative),'utf8'));
 const configFile=fs.readdirSync(path.join(root,item.bundle)).find(f=>/^config\.[^.]+\.json$/.test(f));
 const config=JSON.parse(fs.readFileSync(path.join(root,item.bundle,configFile),'utf8'));
 const members=config.packs?.[item.id];
 if(members){
  const sections=Array.isArray(original)?original[5]:original.data;
  if(!Array.isArray(sections)||members.length!==sections.length)throw Error('Unsupported pack '+item.relative);
  members.forEach((index,position)=>{
   let data;
   if(Array.isArray(original))data=[...original.slice(0,5),...sections[position]];
   else if(original.type==='cc.Texture2D')data=[1,0,0,['cc.Texture2D'],0,[{base:sections[position][0],mipmaps:sections[position][1]}],[0],0,[],[],[]];
   else if(original.type==='cc.ImageAsset')data=sections[position];
   else throw Error('Unsupported custom pack type '+original.type);
   const uuid=decode(config.uuids[index]),relative=path.posix.join('compiled-imports',item.bundle,uuid+'.json');
   const digest=write(relative,JSON.stringify(data,null,2));compiled.push({bundle:item.bundle,uuid,relative,source:item.relative,sha256:digest});
  });
 }else{
  const relative=path.posix.join('compiled-imports',item.bundle,item.id+'.json');
  const digest=write(relative,JSON.stringify(original,null,2));compiled.push({bundle:item.bundle,uuid:item.id,relative,source:item.relative,sha256:digest});
 }
}
for(const item of completion.native){
 if(!['.png','.jpg','.jpeg','.mp3','.ogg','.wav','.plist','.ttf','.fnt'].includes(item.extension))continue;
 const aliases=inventory.assets.filter(a=>a.bundle===item.bundle&&a.uuid===item.id);
 const assetPath=aliases[0]?.path||'_unaddressed/'+item.id;
 const relative=path.posix.join('native',item.bundle,assetPath+item.extension);
 if(relative.includes('..')||relative.includes(':'))throw Error('Invalid path '+relative);
 const data=fs.readFileSync(path.join(root,item.relative)),sha256=write(relative,data);
 exported.push({...item,exported:relative,aliases:aliases.map(a=>a.path),bytes:data.length,sha256});
}
for(const item of derived.outputs){
 const uuid=path.basename(item.relative).replace(/\.(json|png)$/,'');
 const data=fs.readFileSync(path.join(root,item.relative));
 if(item.relative.endsWith('.json')){
  const relative=path.posix.join('compiled-imports/start-scene',uuid+'.json');
  const sha256=write(relative,JSON.stringify(JSON.parse(data),null,2));compiled.push({bundle:'start-scene',uuid,relative,source:item.relative,derivedFromAtlas:true,sha256});
 }else{
  const relative='native/start-scene/Texture/common/default_sprite_splash.png',sha256=write(relative,data);
  exported.push({bundle:'start-scene',id:uuid,extension:'.png',relative:item.relative,exported:relative,aliases:['Texture/common/default_sprite_splash'],bytes:data.length,sha256,derivedFromAtlas:true});
 }
}
const report={note:'Native files are original byte-for-byte copies with readable paths, except the separately marked lossless splash-atlas extraction. Compiled imports are lossless pack sections with shared tables expanded, NOT original TypeScript/editor .meta files.',nativeCount:exported.length,compiledCount:compiled.length,native:exported,compiled};
write('resource-catalog.json',JSON.stringify(report,null,2));
const levels=JSON.parse(fs.readFileSync(path.join(project,'evidence/level-resource-report.json'),'utf8'));
const imageByUUID=new Map(inventory.assets.filter(a=>a.type==='cc.SpriteFrame').map(a=>[a.uuid,a]));
const mapped=levels.levels.map(level=>{
 const record=compiled.find(a=>a.bundle===level.bundle&&a.uuid===level.prefabUUID);
 const doc=record&&JSON.parse(fs.readFileSync(path.join(out,record.relative),'utf8'));
 const dependencies=(doc?.[1]||[]).map(decode);
 const spriteFrames=dependencies.map(uuid=>imageByUUID.get(uuid)).filter(a=>a&&a.path.startsWith('Texture/gameMap/'));
 return {...level,compiled:record?.relative,images:spriteFrames.map(a=>({uuid:a.uuid,path:a.path,png:exported.find(e=>e.bundle===a.bundle&&e.id===a.uuid.split('@')[0]&&e.extension==='.png')?.exported||null}))};
});
write('level-assets.json',JSON.stringify(mapped,null,2));
write('README.txt','原版资源导出\r\n\r\nnative: 按可读资源路径命名的原始 PNG、音频、图集与字体，字节不变（标记 derivedFromAtlas 的启动占位图为原图集无损提取）。\r\ncompiled-imports: 将发布合并包逐资源拆分，保留共享类表、UUID和序列化字段；仍为发布格式。\r\nlevel-assets.json: 105关配置、预制体UUID、原始贴图之间的对应关系。\r\nresource-catalog.json: 来源与SHA256。\r\n\r\n此目录不是完整原始Cocos编辑器工程，不能把compiled-imports直接当作可编辑.prefab。可运行工程见 ../recreation/cocos-3.8.8。\r\n');
console.log(JSON.stringify({out,native:exported.length,compiled:compiled.length,levels:mapped.length,levelsWithImages:mapped.filter(a=>a.images.length).length}));

