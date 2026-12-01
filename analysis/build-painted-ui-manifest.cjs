const fs=require('node:fs');
const {readPNG}=require('./lib/png-rgba.cjs');
const root='recreation/editor/painted-assets-20261028/';
function bounds(p,region=[0,0,1,1]){
 const [a,b,c,d]=region,x0=Math.floor(a*p.width),y0=Math.floor(b*p.height),x1=Math.floor(c*p.width),y1=Math.floor(d*p.height);
 const visited=new Uint8Array(p.width*p.height);let largest=[];
 for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const start=y*p.width+x;if(visited[start]||p.data[start*4+3]<64)continue;const list=[start];visited[start]=1;
  for(let i=0;i<list.length;i++){const q=list[i],xx=q%p.width,yy=Math.floor(q/p.width);for(const v of [xx>x0?q-1:-1,xx+1<x1?q+1:-1,yy>y0?q-p.width:-1,yy+1<y1?q+p.width:-1])if(v>=0&&!visited[v]&&p.data[v*4+3]>=64){visited[v]=1;list.push(v);}}
  if(list.length>largest.length)largest=list;
 }
 if(!largest.length)throw Error('Empty asset');let left=x1,top=y1,right=x0,bottom=y0;
 for(const q of largest){const x=q%p.width,y=Math.floor(q/p.width);left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x);bottom=Math.max(bottom,y);}
 return {x:left,y:top,width:right-left+1,height:bottom-top+1};
}
const assets={};
for(const key of ['home-background','game-background','work-mat','settings-panel','hint-panel','success-background','tutorial-hand','photo-panel','photo-button']){const p=readPNG(root+key+'.png');assets[key]={file:key+'.png',width:p.width,height:p.height,rect:key.endsWith('background')?{x:0,y:0,width:p.width,height:p.height}:bounds(p),transparentPixels:p.transparent};}
const atlas=readPNG(root+'controls-atlas.png');
for(const [key,region] of Object.entries({'title-logo':[0,.08,.51,.34],nameplate:[.51,.13,1,.34],'start-button':[0,.4,.55,.64],'hint-button':[.56,.4,1,.64],'settings-button':[.07,.7,.34,.96],'energy-badge':[.44,.71,1,.96]}))assets[key]={file:'controls-atlas.png',width:atlas.width,height:atlas.height,rect:bounds(atlas,region),transparentPixels:atlas.transparent};
fs.writeFileSync(root+'manifest.json',JSON.stringify({version:'painted-wood-first-five-20261028',assets},null,2));console.log(assets);
