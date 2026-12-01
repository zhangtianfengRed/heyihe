const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),dir=path.join(__dirname,'custom-levels'),store=path.join(dir,'levels.json');
function read(){return fs.existsSync(store)?JSON.parse(fs.readFileSync(store,'utf8')):[];}
function validate(l){
 if(!Number.isInteger(l.level)||l.level<1||l.level>10000)throw Error('关卡号须为 1～10000 的整数');
 if(typeof l.name!=='string'||!l.name.trim()||l.name.length>100)throw Error('请填写名称（最多100字）');
 if(!Number.isInteger(l.block)||l.block<6||l.block>60)throw Error('碎片数量须为 6～60');
 if(!Number.isInteger(l.seeds)||l.seeds<0||l.seeds>2147483647)throw Error('种子须为 0～2147483647 的整数');
 if(!Number.isFinite(l.aspect)||l.aspect<.05||l.aspect>20)throw Error('图片比例无效');
 for(const p of [l.outline,...(l.holes||[])])if(!Array.isArray(p)||p.length<3||p.length>256||p.some(v=>!Number.isFinite(v.x)||!Number.isFinite(v.y)||v.x<0||v.x>1||v.y<0||v.y>1))throw Error('轮廓需要3～256个有效顶点');
 if(!Array.isArray(l.holes)||l.holes.length>12)throw Error('孔洞数据无效');
 if(typeof l.image!=='string'||!(/^\/editor-assets\/native\/remote\/[\w/.-]+\.png$/.test(l.image)||/^\/custom-levels\/assets\/[a-z0-9-]+\.png$/.test(l.image)||/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(l.image)))throw Error('请选择 PNG、JPEG 或 WebP 图片');
 return {level:l.level,name:l.name.trim(),block:l.block,seeds:l.seeds,text:String(l.text||'').slice(0,2000),text_show:l.text_show?1:0,ver:'editor-1',prefab:'gameLvl3',image:l.image,aspect:l.aspect,outline:l.outline,holes:l.holes,...(l.partitionMode==='standard'?{partitionMode:'standard'}:{})};
}
module.exports=async function(req,res,url){
 const send=(code,value)=>{res.writeHead(code,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(value));};
 if(url.pathname==='/api/editor/levels'&&req.method==='GET'){send(200,read());return true;}
 if(url.pathname==='/api/editor/catalog'&&req.method==='GET'){send(200,JSON.parse(fs.readFileSync(path.join(root,'restored-assets/level-assets.json'),'utf8')));return true;}
 if(url.pathname==='/api/editor/levels'&&req.method==='POST'){
  if(req.headers.origin&&req.headers.origin!==`http://${req.headers.host}`){send(403,{error:'仅允许本地同源保存'});return true;}
  try{let body='';for await(const chunk of req){body+=chunk;if(body.length>16000000){send(413,{error:'图片过大，请使用小于10MB的图片'});return true;}}
   const l=validate(JSON.parse(body)),all=read(),i=all.findIndex(a=>a.level===l.level);if(i<0)all.push(l);else all[i]=l;
   fs.mkdirSync(dir,{recursive:true});if(fs.existsSync(store))fs.copyFileSync(store,store+'.bak');fs.writeFileSync(store+'.tmp',JSON.stringify(all.sort((a,b)=>a.level-b.level),null,2));fs.renameSync(store+'.tmp',store);send(200,{saved:true,level:l.level});
  }catch(e){send(400,{error:e.message});}return true;
 }
 if(url.pathname.startsWith('/api/editor/')){send(404,{error:'接口不存在'});return true;}
 return false;
};
module.exports.validate=validate;
