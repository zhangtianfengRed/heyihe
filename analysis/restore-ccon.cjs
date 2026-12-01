const fs=require('node:fs'),path=require('node:path');
const project=path.resolve(__dirname,'../recreation/cocos-3.8.8');
const root=path.join(project,'native/original');
function encode(doc,chunks){
 const json=Buffer.from(JSON.stringify(doc));const parts=[Buffer.alloc(16),json];let length=16+json.length;
 for(const chunk of chunks){const padding=(8-length%8)%8;if(padding){parts.push(Buffer.alloc(padding));length+=padding;}const size=Buffer.alloc(4);size.writeUInt32LE(chunk.length);parts.push(size,chunk);length+=4+chunk.length;}
 const header=parts[0];header.writeUInt32LE(0x4e4f4343,0);header.writeUInt32LE(1,4);header.writeUInt32LE(length,8);header.writeUInt32LE(json.length,12);return Buffer.concat(parts);
}
let count=0;
function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const f=path.join(dir,e.name);if(e.isDirectory())walk(f);else if(e.name.endsWith('.json')){let json;try{json=JSON.parse(fs.readFileSync(f,'utf8'));}catch{continue;}if(json.version===1&&json.document&&Array.isArray(json.chunks)){
 const chunks=json.chunks.map(ext=>fs.readFileSync(f.slice(0,-5)+ext));const out=f.slice(0,-5)+'.ccon';fs.writeFileSync(out,encode(json.document,chunks));count++;
}}}}
walk(root);
for(const bundle of fs.readdirSync(root)){const dir=path.join(root,bundle);if(!fs.statSync(dir).isDirectory())continue;for(const name of fs.readdirSync(dir)){const m=name.match(/^config\.([^.]+)\.json$/);if(m)fs.writeFileSync(path.join(dir,'index.'+m[1]+'.js'),'/* Original module classes registered by RestoreBootstrap. */');}}
if(fs.existsSync(path.join(project,'build/web')))fs.cpSync(root,path.join(project,'build/web/original'),{recursive:true});
console.log('Restored CCON animations: '+count);
module.exports={encode};
