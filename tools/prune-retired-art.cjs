const fs=require('node:fs'),path=require('node:path');
exports.prune=(root,original)=>{
 original=path.resolve(original);const source=path.resolve(root,'recreation/cocos-3.8.8/native/original');
 if(original===source||!original.startsWith(path.resolve(root)+path.sep))throw Error('Only generated project output can be pruned');
 const text=fs.readFileSync(path.join(root,'recreation/editor/retired-art-policy.js'),'utf8'),policy=JSON.parse(text.slice(text.indexOf('=')+1).trim().replace(/;$/,''));
 const assets=JSON.parse(fs.readFileSync(path.join(root,'evidence/bundle-resource-index.json'))).assets,natives=JSON.parse(fs.readFileSync(path.join(root,'evidence/bundle-completion-report.json'))).native;
 let bytes=0;const removed=[];
 for(const asset of assets.filter(a=>a.type==='cc.ImageAsset'&&policy[a.uuid])){
  const file=path.join(original,asset.resolvedImport),meta=JSON.parse(fs.readFileSync(file));
  if(!meta[3]?.includes('cc.ImageAsset')||!meta[5]?.[0]?.fmt)throw Error('Unexpected image serialization '+asset.path);
  meta[5][0].fmt='0';fs.writeFileSync(file,JSON.stringify(meta));
  for(const native of natives.filter(n=>n.bundle===asset.bundle&&n.id===asset.uuid)){
   const target=path.resolve(original,native.relative);if(!target.startsWith(original+path.sep))throw Error('Invalid native path');
   if(fs.existsSync(target)){bytes+=fs.statSync(target).size;fs.unlinkSync(target);}
  }
  removed.push({path:asset.path,uuid:asset.uuid});
 }
 const report={images:removed.length,removedBytes:bytes,sharedAtlasesPreserved:true,inMemoryTransparentReplacements:true,removed};
 fs.writeFileSync(path.join(original,'retired-art-report.json'),JSON.stringify(report,null,2));
 console.log('Retired legacy art: '+removed.length+' images, '+(bytes/1048576).toFixed(2)+' MiB removed');return report;
};
