// Trace the largest connected silhouette; normalized coordinates match the editor image.
export function tracePixels(data,w,h,{threshold=40,alphaOnly=false}={}){
 const total=w*h,mask=new Uint8Array(total),background=new Uint8Array(total);
 let transparent=0;for(let i=0;i<total;i++)if(data[i*4+3]<20)transparent++;
 const hasAlpha=transparent>total*.005;
 if(hasAlpha||alphaOnly){for(let i=0;i<total;i++)mask[i]=data[i*4+3]>=32?1:0;}
 else{
  const corner=[];for(const [x,y] of [[0,0],[w-1,0],[0,h-1],[w-1,h-1]]){const i=(y*w+x)*4;corner.push([data[i],data[i+1],data[i+2]]);}
  const color=[0,1,2].map(k=>corner.map(c=>c[k]).sort((a,b)=>a-b)[1]);
  const isBG=i=>data[i*4+3]<32||Math.hypot(data[i*4]-color[0],data[i*4+1]-color[1],data[i*4+2]-color[2])<=threshold;
  const queue=new Int32Array(total);let head=0,tail=0;
  const add=i=>{if(!background[i]&&isBG(i)){background[i]=1;queue[tail++]=i;}};
  for(let x=0;x<w;x++){add(x);add((h-1)*w+x);}for(let y=0;y<h;y++){add(y*w);add(y*w+w-1);}
  while(head<tail){const i=queue[head++],x=i%w,y=Math.floor(i/w);if(x)add(i-1);if(x<w-1)add(i+1);if(y)add(i-w);if(y<h-1)add(i+w);}
  // Keep enclosed light artwork; opaque images only remove edge-connected background.
  for(let i=0;i<total;i++)mask[i]=!background[i]?1:0;
 }
 // Keep one connected object; separate decorative details are reported instead of joined.
 const visited=new Uint8Array(total);let largest=[],components=0;
 for(let start=0;start<total;start++)if(mask[start]&&!visited[start]){const component=[start];visited[start]=1;for(let p=0;p<component.length;p++){const i=component[p],x=i%w,y=Math.floor(i/w);for(const n of [x?i-1:-1,x<w-1?i+1:-1,y?i-w:-1,y<h-1?i+w:-1])if(n>=0&&mask[n]&&!visited[n]){visited[n]=1;component.push(n);}}if(component.length>total*.001)components++;if(component.length>largest.length)largest=component;}
 if(largest.length<total*.005)throw Error('未识别到清晰主体，请调整背景容差，或使用透明PNG。');
 if(largest.length>total*.985)throw Error('无法区分图片与背景，推荐上传透明PNG，或手动描边。');
 mask.fill(0);for(const i of largest)mask[i]=1;
 const stride=w+1,edges=new Map();
 const edge=(a,b)=>{if(!edges.has(a))edges.set(a,[]);edges.get(a).push(b);};
 for(const i of largest){const x=i%w,y=Math.floor(i/w),a=y*stride+x;if(!y||!mask[i-w])edge(a,a+1);if(x===w-1||!mask[i+1])edge(a+1,a+stride+1);if(y===h-1||!mask[i+w])edge(a+stride+1,a+stride);if(!x||!mask[i-1])edge(a+stride,a);}
 const loops=[];let count=0;
 while(edges.size){const first=edges.keys().next().value;let a=first,prev=null,loop=[];do{loop.push({x:a%stride,y:Math.floor(a/stride)});const options=edges.get(a);if(!options?.length)throw Error('边缘不连续，请调整容差或手动描边。');let index=0;if(options.length>1&&prev!==null){const ax=a%stride-prev%stride,ay=Math.floor(a/stride)-Math.floor(prev/stride);let best=-Infinity;options.forEach((b,j)=>{const bx=b%stride-a%stride,by=Math.floor(b/stride)-Math.floor(a/stride),score=(ax*by-ay*bx)*2+(ax*bx+ay*by);if(score>best){best=score;index=j;}});}const b=options.splice(index,1)[0];if(!options.length)edges.delete(a);prev=a;a=b;if(++count>total*5)throw Error('轮廓过于复杂，请使用清晰的单主体图片。');}while(a!==first);if(loop.length>=3)loops.push(loop);}
 const area=p=>p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a.x*b.y-b.x*a.y;},0)/2;
 loops.sort((a,b)=>Math.abs(area(b))-Math.abs(area(a)));const outer=loops[0];
 const simplify=p=>{let far=1;for(let i=2;i<p.length;i++)if((p[i].x-p[0].x)**2+(p[i].y-p[0].y)**2>(p[far].x-p[0].x)**2+(p[far].y-p[0].y)**2)far=i;
  const rdp=(points,t)=>{if(points.length<=2)return points;const a=points[0],b=points.at(-1),dx=b.x-a.x,dy=b.y-a.y,len=dx*dx+dy*dy;let max=0,index=0;for(let i=1;i<points.length-1;i++){const q=points[i],u=len?Math.max(0,Math.min(1,((q.x-a.x)*dx+(q.y-a.y)*dy)/len)):0,d=(q.x-a.x-u*dx)**2+(q.y-a.y-u*dy)**2;if(d>max){max=d;index=i;}}return max>t*t?[...rdp(points.slice(0,index+1),t).slice(0,-1),...rdp(points.slice(index),t)]:[a,b];};
  let tolerance=1.1,result;do{result=[...rdp(p.slice(0,far+1),tolerance).slice(0,-1),...rdp([...p.slice(far),p[0]],tolerance).slice(0,-1)];tolerance*=1.3;}while(result.length>180);if(result.length<3)throw Error('轮廓过小，请使用更大的清晰图片');return result.map(a=>({x:a.x/w,y:a.y/h}));};
 const holes=loops.slice(1).filter(p=>area(p)*area(outer)<0&&Math.abs(area(p))>total*.0015).slice(0,12).map(simplify);
 return {outline:simplify(outer),holes,mode:hasAlpha?'透明边缘':'背景分离',components};
}
export function traceImage(image,options){const scale=Math.min(1,384/Math.max(image.naturalWidth,image.naturalHeight)),w=Math.max(2,Math.round(image.naturalWidth*scale)),h=Math.max(2,Math.round(image.naturalHeight*scale)),canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(image,0,0,w,h);return tracePixels(ctx.getImageData(0,0,w,h).data,w,h,options);}
