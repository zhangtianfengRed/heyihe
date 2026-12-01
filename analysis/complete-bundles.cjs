const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const project=path.resolve(__dirname,'../recreation/cocos-3.8.8');
const root=path.join(project,'native/original'),evidence=path.resolve(__dirname,'../evidence');
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
function decode(value){const [id,...suffix]=value.split('@');if(id.length!==22)return value;let hex=id.slice(0,2);for(let i=2;i<22;i+=2){const a=alphabet.indexOf(id[i]),b=alphabet.indexOf(id[i+1]);hex+=(a>>2).toString(16)+(((a&3)<<2)|(b>>4)).toString(16)+(b&15).toString(16);}return hex.slice(0,8)+'-'+hex.slice(8,12)+'-'+hex.slice(12,16)+'-'+hex.slice(16,20)+'-'+hex.slice(20)+(suffix.length?'@'+suffix.join('@'):'');}
const failures=[],manifest=[],configs=[],imports=[];
const sha=data=>crypto.createHash('sha256').update(data).digest('hex');
for(const name of fs.readdirSync(root)){
 const dir=path.join(root,name);if(!fs.statSync(dir).isDirectory())continue;
 const file=fs.readdirSync(dir).find(f=>/^config\.[^.]+\.json$/.test(f));if(!file)continue;
 const config=JSON.parse(fs.readFileSync(path.join(dir,file),'utf8'));
 config.ids=config.uuids.map(decode);configs.push(config);
 const extFor=new Map();for(const [ext,members] of Object.entries(config.extensionMap||{}))for(const i of members)extFor.set(config.ids[i],ext);
 for(let i=0;i<(config.versions?.import?.length||0);i+=2){
  const key=config.versions.import[i],id=config.ids[key]||key,version=config.versions.import[i+1];
  const ext=extFor.get(id)||'.json';
  imports.push({bundle:name,id,version,ext,relative:path.posix.join(name,config.importBase,id.slice(0,2),id+'.'+version+(ext==='.ccon'?'.json':ext))});
 }
}
async function acquire(relative){
 const target=path.join(root,relative);let data,cached=true;
 if(fs.existsSync(target))data=fs.readFileSync(target);else{
  if(!relative.startsWith('remote/'))throw Error('Missing non-remote packaged file: '+relative);
  const url='https://ares.kampfiregames.cn/jigsaw/remote/'+relative;
  cached=false;
  for(let attempt=0;attempt<3;attempt++){
   try{const response=await fetch(url,{signal:AbortSignal.timeout(30000)});if(!response.ok){const e=Error(response.status+' '+url);e.status=response.status;throw e;}data=Buffer.from(await response.arrayBuffer());break;}
   catch(e){if(e.status===404||attempt===2)throw e;}
  }
  fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,data);
 }
 const entry={relative,bytes:data.length,sha256:sha(data),cached};manifest.push(entry);
 fs.appendFileSync(path.join(evidence,'bundle-completion-progress.jsonl'),JSON.stringify(entry)+'\n');
 return data;
}
async function pool(items,work){let next=0,done=0;await Promise.all(Array.from({length:6},async()=>{while(next<items.length){const item=items[next++];try{await work(item);}catch(error){failures.push({item,error:error.message});}if(++done%40===0)console.log('processed '+done+'/'+items.length);}}));}
function findObjects(value,predicate,out=[]){if(value&&typeof value==='object'){if(predicate(value))out.push(value);for(const v of Object.values(value))findObjects(v,predicate,out);}return out;}
(async()=>{
 console.log('Import files in version tables: '+imports.length);
 await pool(imports,async item=>{
  const data=await acquire(item.relative);
  if(path.extname(item.relative)!=='.json')return;
  const json=JSON.parse(data.toString('utf8'));item.json=json;
  if(item.ext==='.ccon'){
   if(json.version!==1||!json.document||!Array.isArray(json.chunks))throw Error('Invalid CCON JSON: '+item.relative);
   for(const ext of json.chunks)await acquire(item.relative.slice(0,-5)+ext);
  }
 });
 const native=[];
 for(const config of configs){
  const entries=config.versions?.native||[];
  for(let i=0;i<entries.length;i+=2){
   const id=config.ids[entries[i]]||entries[i],version=entries[i+1];
   let item=imports.find(a=>a.bundle===config.name&&a.id===id);
   if(!item?.json){
    const index=config.ids.indexOf(id);
    for(const [pack,members] of Object.entries(config.packs||{})){
     const position=members.indexOf(index);if(position<0)continue;
     const packed=imports.find(a=>a.bundle===config.name&&a.id===pack);
     if(packed?.json?.[5]?.[position]){item={json:[...packed.json.slice(0,5),...packed.json[5][position]]};break;}
    }
   }
   if(!item?.json){failures.push({bundle:config.name,id,error:'Native metadata import missing'});continue;}
   const extensions=new Set();
   for(const image of findObjects(item.json,v=>typeof v.fmt==='string'))for(const fmt of image.fmt.split('_')){
    const token=fmt.split('@')[0],ext=['.png','.jpg','.jpeg','.bmp','.webp','.pvr','.pkm','.astc'][+token]||token;
    if(/^\.[a-z0-9]+$/i.test(ext))extensions.add(ext);
   }
   function walk(v){if(typeof v==='string'&&/^\.(mp3|ogg|wav|plist|ttf|fnt|bin|json|png|jpe?g|webp)$/i.test(v))extensions.add(v);else if(v&&typeof v==='object')for(const a of Object.values(v))walk(a);}
   walk(item.json);
   if(!extensions.size){failures.push({bundle:config.name,id,error:'Unknown native extension'});continue;}
   for(const ext of extensions)native.push({bundle:config.name,id,extension:ext,relative:path.posix.join(config.name,config.nativeBase,id.slice(0,2),id+'.'+version+ext)});
  }
 }
 console.log('Native files including published format variants: '+native.length);
 await pool(native,item=>acquire(item.relative));
 const report={date:new Date().toISOString(),importRecords:imports.length,nativeRecords:native.length,files:manifest.length,bytes:manifest.reduce((sum,a)=>sum+a.bytes,0),failures,manifest,imports:imports.map(({json,...rest})=>rest),native};
 fs.writeFileSync(path.join(evidence,'bundle-completion-report.json'),JSON.stringify(report,null,2));
 fs.cpSync(root,path.join(project,'build/web/original'),{recursive:true});
 console.log(JSON.stringify({imports:imports.length,native:native.length,files:manifest.length,bytes:report.bytes,failures:failures.length}));
 if(failures.length){console.log(JSON.stringify(failures.slice(0,8),null,2));process.exitCode=1;}
})().catch(error=>{console.error(error);process.exitCode=1;});
