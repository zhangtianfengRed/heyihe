const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),pack=path.join(root,'output/full-replacement-varied-20261027');
const destination=process.argv[2]?path.resolve(process.argv[2]):root;
const levels=JSON.parse(fs.readFileSync(path.join(pack,'levels.json'),'utf8')),original=JSON.parse(fs.readFileSync(path.join(root,'restored-assets/level-assets.json'),'utf8'));
const report=JSON.parse(fs.readFileSync(path.join(pack,'audit-report.json'),'utf8'));
if(levels.length!==105||report.passed!==105||report.failed.length||levels.some((l,i)=>l.level!==original[i].level||l.block!==original[i].block)||levels[2].block!==45)throw Error('105关校验未通过，拒绝激活');
const recreation=path.join(destination,'recreation'),assets=path.join(recreation,'custom-levels/assets');
for(const l of levels){const audit=JSON.parse(fs.readFileSync(path.join(pack,'audit',`level-${String(l.level).padStart(3,'0')}.json`),'utf8')),file=path.join(pack,'assets',path.basename(l.image));if(crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex')!==audit.sha256)throw Error('素材校验哈希不匹配 '+l.level);}
fs.mkdirSync(assets,{recursive:true});for(const l of levels)fs.copyFileSync(path.join(pack,'assets',path.basename(l.image)),path.join(assets,path.basename(l.image)));
for(const relative of ['editor-api.cjs','serve.cjs','editor/app.js','editor/game-adapter.js','editor/replacement-audit.html','editor/replacement-audit.js']){const src=path.join(root,'recreation',relative),dest=path.join(recreation,relative);if(src!==dest){fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(src,dest);}}
const target=path.join(recreation,'custom-levels/levels.json');fs.writeFileSync(target+'.replacement.tmp',JSON.stringify(levels,null,2));fs.renameSync(target+'.replacement.tmp',target);
const plan=JSON.parse(fs.readFileSync(path.join(pack,'plan.json'),'utf8'));const docs=path.join(destination,'replacement-pack-20261027');fs.mkdirSync(docs,{recursive:true});for(const name of ['plan.json','audit-report.json','README.txt'])fs.copyFileSync(path.join(pack,name),path.join(docs,name));
fs.writeFileSync(path.join(assets,'pack-meta.json'),JSON.stringify({families:plan.levels.reduce((o,l)=>(o[l.family]=(o[l.family]||0)+1,o),{}),version:'replacement-20261027',count:105,level3:45,categoryCounts:{'瓷器':63,'玻璃':21,'彩釉陶器':21},audit:'105 original cutter checks passed'},null,2));
console.log(JSON.stringify({published:destination,levels:levels.length,level3:levels[2].block,allOriginalPieceCountsPreserved:true}));
