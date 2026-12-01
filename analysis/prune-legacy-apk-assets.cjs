const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib');
const root=path.resolve(__dirname,'..');
const {readPNG}=require('./lib/png-rgba.cjs');
const crc=b=>{let c=0xffffffff;for(const x of b){c^=x;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0);}return (c^0xffffffff)>>>0;};
function chunk(type,data){const name=Buffer.from(type),n=Buffer.alloc(4),sum=Buffer.alloc(4);n.writeUInt32BE(data.length);sum.writeUInt32BE(crc(Buffer.concat([name,data])));return Buffer.concat([n,name,data,sum]);}
function emptyPNG(w,h){const header=Buffer.alloc(13);header.writeUInt32BE(w);header.writeUInt32BE(h,4);header[8]=8;header[9]=6;return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',header),chunk('IDAT',zlib.deflateSync(Buffer.alloc((w*4+1)*h),{level:9})),chunk('IEND',Buffer.alloc(0))]);}
exports.prune=function(game){
 const expected=path.join(root,'recreation/android-preview/build/assets/game');
 if(path.resolve(game)!==expected)throw Error('Pruning is restricted to APK staging');
 const assets=JSON.parse(fs.readFileSync(path.join(root,'evidence/bundle-resource-index.json'))).assets;
 const natives=JSON.parse(fs.readFileSync(path.join(root,'evidence/bundle-completion-report.json'))).native;
 const selected=assets.filter(a=>a.type==='cc.ImageAsset'&&!a.pack&&(/^(Texture\/gameMap\/lvl\d+|Texture\/mainLayer\/bg0|Texture\/game\/bg0|Texture\/transition\/.+|Texture\/settlement\/bg_blur)$/.test(a.path)));
 const changes=[];
 for(const a of selected){
  const files=natives.filter(n=>n.bundle===a.bundle&&n.id===a.uuid),png=files.find(n=>n.extension==='.png');
  if(!png)continue;
  const image=path.join(game,'original',png.relative),info=readPNG(image),metaFile=path.join(game,'original',a.resolvedImport),meta=JSON.parse(fs.readFileSync(metaFile));
  if(!meta?.[3]?.includes('cc.ImageAsset')||!meta?.[5]?.[0]?.fmt)throw Error('Unexpected ImageAsset '+a.path);
  let before=0;for(const n of files){const file=path.join(game,'original',n.relative);if(!file.startsWith(expected+path.sep))throw Error('Unsafe file');if(fs.existsSync(file)){before+=fs.statSync(file).size;fs.unlinkSync(file);}}
  const placeholder=emptyPNG(info.width,info.height);fs.writeFileSync(image,placeholder);
  // Index 0 is PNG in this installed engine's ImageAsset.extnames table.
  meta[5][0].fmt='0';fs.writeFileSync(metaFile,JSON.stringify(meta));
  changes.push({path:a.path,width:info.width,height:info.height,before,after:placeholder.length,removedVariants:files.map(f=>f.relative)});
 }
 const report={images:changes.length,bytesBefore:changes.reduce((s,a)=>s+a.before,0),bytesAfter:changes.reduce((s,a)=>s+a.after,0),sharedAtlasesPreserved:true,changes};
 fs.writeFileSync(path.join(root,'output/apk/legacy-prune-report.json'),JSON.stringify(report,null,2));console.log('Legacy images pruned:',report.images,'saved MB:',((report.bytesBefore-report.bytesAfter)/1048576).toFixed(2));return report;
};
