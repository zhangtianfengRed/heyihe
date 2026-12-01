const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const project=path.join(__dirname,'cocos-3.8.8'),web=path.join(project,'build/web'),native=path.join(project,'native');
const inflight=new Map();
const editorAPI=require('./editor-api.cjs');
const offline=process.argv.includes('--offline');
const portArg=process.argv.indexOf('--port'),port=portArg<0?7457:Number(process.argv[portArg+1]);
if(!Number.isInteger(port)||port<1024||port>65535)throw Error('Invalid port');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.css':'text/css','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.mp3':'audio/mpeg','.wasm':'application/wasm','.svg':'image/svg+xml'};
async function getRemote(relative,target){
 if(inflight.has(relative))return inflight.get(relative);
 const promise=(async()=>{
  const source='https://ares.kampfiregames.cn/jigsaw/remote/remote/'+relative;
  const response=await fetch(source,{signal:AbortSignal.timeout(30000)});if(!response.ok)throw Error(response.status+' '+source);
  const data=Buffer.from(await response.arrayBuffer());fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,data);
  const built=path.join(web,'original/remote',relative);fs.mkdirSync(path.dirname(built),{recursive:true});fs.writeFileSync(built,data);
  fs.appendFileSync(path.join(__dirname,'../evidence/downloaded-original-assets.jsonl'),JSON.stringify({source,relative,bytes:data.length,sha256:crypto.createHash('sha256').update(data).digest('hex')})+'\n');return data;
 })();inflight.set(relative,promise);try{return await promise;}finally{inflight.delete(relative);}
}
const server=http.createServer(async(req,res)=>{
 try{
 const parsedURL=new URL(req.url,'http://localhost');
 if(await editorAPI(req,res,parsedURL))return;
 if(req.method==='POST'&&parsedURL.pathname==='/validation/ui-skin-results'){
  if(req.headers.origin&&req.headers.origin!==`http://${req.headers.host}`){res.writeHead(403);return res.end();}
  let body='';for await(const chunk of req){body+=chunk;if(body.length>1000000){res.writeHead(413);return res.end();}}
  const report=JSON.parse(body);if(!Number.isInteger(report.level)||report.level<1||report.level>10000||!report.checks){res.writeHead(400);return res.end();}
  const dir=path.join(__dirname,'../validation/ui-skin');fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'level-'+report.level+'.json'),JSON.stringify(report,null,2));res.writeHead(200,{'Content-Type':'application/json'});return res.end('{"saved":true}');
 }
 if(req.method==='POST'&&parsedURL.pathname==='/validation/replacement-results'){
  if(req.headers.origin&&req.headers.origin!==`http://${req.headers.host}`){res.writeHead(403);return res.end();}
  let body='';for await(const chunk of req){body+=chunk;if(body.length>1000000){res.writeHead(413);return res.end();}}
  const report=JSON.parse(body);if(!Array.isArray(report.levels)||report.levels.length>10000){res.writeHead(400);return res.end();}
  const target=path.join(__dirname,'../validation/replacement-browser-audit.json');fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,JSON.stringify(report,null,2));res.writeHead(200,{'Content-Type':'application/json'});return res.end('{"saved":true}');
 }
 if(req.method==='POST'&&req.url==='/validation/results'){
  let body='';for await(const chunk of req){body+=chunk;if(body.length>3000000){res.writeHead(413);return res.end();}}
  const report=JSON.parse(body);if(!report||!Array.isArray(report.assets)){res.writeHead(400);return res.end();}
  const target=path.join(__dirname,'../validation/bundle-runtime-audit.json');fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,JSON.stringify(report,null,2));res.writeHead(200,{'Content-Type':'application/json'});return res.end('{"saved":true}');
 }
 const route=decodeURIComponent(new URL(req.url,'http://localhost').pathname).replace(/^\/+/,''),relative=route||'index.html';
 if(relative.split('/').some(p=>p==='..')||relative.includes('\\')||relative.includes(':')){res.writeHead(400);return res.end();}
 const isNative=relative.startsWith('original/')||relative.startsWith('vendor/');
 const target=relative.startsWith('editor-assets/')?path.join(__dirname,'../restored-assets',relative.slice(14)):relative==='level-editor.html'||relative.startsWith('editor/')||relative.startsWith('custom-levels/assets/')?path.join(__dirname,relative):path.join(web,relative);
 let data;if(fs.existsSync(target)&&fs.statSync(target).isFile())data=fs.readFileSync(target);
 else if(!offline&&relative.startsWith('original/remote/')&&!relative.endsWith('/index.js')) data=await getRemote(relative.slice('original/remote/'.length),target);
 else{console.error('LOCAL_MISSING '+relative);res.writeHead(404);return res.end('Not found: '+relative);}
 res.writeHead(200,{'Content-Type':mime[path.extname(relative)]||'application/octet-stream','Access-Control-Allow-Origin':'*','Cache-Control':'no-cache'});res.end(data);
 }catch(err){console.error(err.message);res.writeHead(502);res.end(err.message);}
});
server.listen(port,'127.0.0.1',()=>console.log('合一合 Cocos 3.8.8: http://127.0.0.1:'+port+' '+(offline?'OFFLINE':'CDN fallback enabled')));
