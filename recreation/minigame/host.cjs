// Platform services for the recovered runtime; no browser DOM implementation.
exports.createHost=function(tt,origin,loadScript,loadModule){
 const base=origin.replace(/\/+$/,'')+'/';
 const storage={getItem:k=>{const v=tt.getStorageSync(k);return v===''||v==null?null:String(v);},setItem:(k,v)=>tt.setStorageSync(k,String(v)),removeItem:k=>tt.removeStorageSync(k)};
 const absolute=p=>/^https?:\/\//.test(p)?p:base+String(p).replace(/^\//,'');
 const request=(url,type)=>new Promise((resolve,reject)=>tt.request({url:absolute(url),responseType:type==='binary'?'arraybuffer':'text',success:r=>resolve(r),fail:reject}));
 const fetch=async url=>{
  let target=String(url);if(target==='/api/editor/levels')target='custom-levels/levels.json';
  const r=await request(target,'text');
  return {ok:r.statusCode>=200&&r.statusCode<300,status:r.statusCode,json:async()=>typeof r.data==='string'?JSON.parse(r.data):r.data,arrayBuffer:async()=>{const binary=await request(target,'binary');if(binary.statusCode<200||binary.statusCode>=300)throw Error('HTTP '+binary.statusCode);return binary.data;}};
 };
 function Image(){
  const image=tt.createImage();let resolve,reject;
  const ready=new Promise((yes,no)=>{resolve=yes;reject=no;});ready.catch(()=>{});
  image.onload=()=>resolve();image.onerror=error=>reject(error);
  image.decode=()=>ready;
  try{Object.defineProperties(image,{naturalWidth:{get:()=>image.width},naturalHeight:{get:()=>image.height}});}catch(error){}
  return image;
 }
 const imageSource=image=>{
  // Native Image.src resolves URLs itself; callers explicitly use resourceURL.
  return image;
 };
 const empty=()=>({style:{},remove(){},appendChild(){},set textContent(v){},get textContent(){return '';}});
 const document={hidden:false,createElement:tag=>tag==='canvas'?tt.createCanvas():empty(),getElementById:()=>null,body:empty(),head:empty()};
 if(typeof tt.onHide==='function')tt.onHide(()=>document.hidden=true);
 if(typeof tt.onShow==='function')tt.onShow(()=>document.hidden=false);
 const location={origin:base.slice(0,-1),hostname:base.split('/')[2],search:''};
 class Params{constructor(query=''){this.query=query;}get(){return null;}has(){return false;}}
 class URL{
  constructor(p,from=base){
   const input=String(p);let value;
   if(/^\w+:\/\//.test(input))value=input;
   else if(input.startsWith('/'))value=from.match(/^\w+:\/\/[^/]*/)[0]+input;
   else value=from.slice(0,from.lastIndexOf('/')+1)+input;
   const match=value.match(/^(\w+:\/\/[^/]*)(\/[^?#]*)?(.*)$/);if(!match)throw Error('Invalid URL');
   const parts=[];for(const bit of (match[2]||'/').split('/')){if(bit==='..')parts.pop();else if(bit!=='.')parts.push(bit);}
   this.href=match[1]+parts.join('/')+match[3];this.origin=match[1];this.pathname=parts.join('/');
  }
 }
 const performance=(typeof tt.getPerformance==='function'?tt.getPerformance():null)||{now:()=>Date.now()};
 return {tt,localStorage:storage,fetch,Image,document,location,URL,URLSearchParams:Params,resourceURL:absolute,loadScript,loadModule,imageSource,performance,confirm:()=>false};
};

