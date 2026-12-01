const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../recreation/cocos-3.8.8/native/original');
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
function decode(value){const [id,...suffix]=value.split('@');if(id.length!==22)return value;let hex=id.slice(0,2);for(let i=2;i<22;i+=2){const a=alphabet.indexOf(id[i]),b=alphabet.indexOf(id[i+1]);hex+=(a>>2).toString(16)+(((a&3)<<2)|(b>>4)).toString(16)+(b&15).toString(16);}return hex.slice(0,8)+'-'+hex.slice(8,12)+'-'+hex.slice(12,16)+'-'+hex.slice(16,20)+'-'+hex.slice(20)+(suffix.length?'@'+suffix.join('@'):'');}
const assets=[],bundles=[];
const configs=new Map();
for(const name of fs.readdirSync(root)){const dir=path.join(root,name);if(!fs.statSync(dir).isDirectory())continue;const file=fs.readdirSync(dir).find(f=>/^config\.[^.]+\.json$/.test(f));if(file)configs.set(name,JSON.parse(fs.readFileSync(path.join(dir,file),'utf8')));}
for(const name of fs.readdirSync(root)){
 const dir=path.join(root,name);if(!fs.statSync(dir).isDirectory())continue;
 const configFile=fs.readdirSync(dir).find(f=>/^config\.[^.]+\.json$/.test(f));if(!configFile)continue;
 const config=JSON.parse(fs.readFileSync(path.join(dir,configFile),'utf8'));
 const ids=config.uuids.map(decode),versions=new Map(),packFor=new Map();
 for(let i=0;i<(config.versions?.import?.length||0);i+=2){const key=config.versions.import[i];versions.set(ids[key]||key,config.versions.import[i+1]);}
 for(const [pack,members] of Object.entries(config.packs||{}))for(const index of members)if(!packFor.has(index))packFor.set(index,pack);
 let localImports=0;
 for(const [index,[assetPath,type]] of Object.entries(config.paths||{})){
  const uuid=ids[index],pack=packFor.get(+index),id=pack||uuid;
  let extension='.json';for(const [ext,members] of Object.entries(config.extensionMap||{}))if(!pack&&members.includes(+index))extension=ext;
  const relative=path.posix.join(name,config.importBase,id.slice(0,2),id+(versions.has(id)?'.'+versions.get(id):'')+extension);
  let resolvedImport=relative;
  const redirectPosition=(config.redirect||[]).findIndex((value,i)=>i%2===0&&+value===+index);
  if(redirectPosition>=0){
   const owner=config.deps[+config.redirect[redirectPosition+1]],target=configs.get(owner),targetIndex=target?.uuids.map(decode).indexOf(uuid);
   let targetId=uuid;
   for(const [pack,members] of Object.entries(target?.packs||{}))if(members.includes(targetIndex)){targetId=pack;break;}
   let version='';for(let i=0;i<(target?.versions?.import?.length||0);i+=2)if((target.uuids.map(decode)[target.versions.import[i]]||target.versions.import[i])===targetId)version='.'+target.versions.import[i+1];
   resolvedImport=path.posix.join(owner,target?.importBase||'import',targetId.slice(0,2),targetId+version+'.json');
  }
  const exists=fs.existsSync(path.join(root,resolvedImport))||(extension==='.ccon'&&fs.existsSync(path.join(root,resolvedImport.replace(/\.ccon$/,'.json'))));
  if(exists)localImports++;
  assets.push({bundle:name,path:assetPath,type:config.types[type],uuid,pack:pack||null,import:relative,resolvedImport,localImport:exists});
 }
 bundles.push({name,uuidCount:ids.length,pathCount:Object.keys(config.paths||{}).length,packCount:Object.keys(config.packs||{}).length,localImportPaths:localImports});
}
const report={note:'Index and local import availability only; native images/audio dependencies may still be missing. Runtime bundles are not original editor sources.',bundles,assets};
fs.writeFileSync(path.resolve(__dirname,'../evidence/bundle-resource-index.json'),JSON.stringify(report,null,2));
console.log(JSON.stringify(bundles,null,2));
