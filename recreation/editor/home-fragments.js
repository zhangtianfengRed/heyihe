// A deterministic exploded view of the real level cuts, rendered into one
// texture so the home preview does not instantiate interactive game pieces.
export function createFragmentLayout(level,pieces){
 const aspect=level.aspect||1,width=aspect>=1?360:360*aspect,height=aspect>=1?360/aspect:360;
 let seed=(Number(level.seeds)||1)>>>0;
 const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 return pieces.map(({polygon})=>{
  let area=0,x=0,y=0;
  for(let i=0;i<polygon.length;i++){const a=polygon[i],b=polygon[(i+1)%polygon.length],cross=a.x*b.y-b.x*a.y;area+=cross;x+=(a.x+b.x)*cross;y+=(a.y+b.y)*cross;}
  const center=Math.abs(area)>1e-8?{x:x/(3*area),y:y/(3*area)}:{x:polygon.reduce((sum,p)=>sum+p.x,0)/polygon.length,y:polygon.reduce((sum,p)=>sum+p.y,0)/polygon.length};
  return {polygon,center,width,height,x:250+(center.x-.5)*width*1.2+(random()-.5)*12,y:250+(center.y-.5)*height*1.2+(random()-.5)*12,angle:(random()-.5)*.26};
 });
}
export function renderHomeFragments(canvas,image,level,pieces){
 const scale=2;canvas.width=canvas.height=500*scale;
 const context=canvas.getContext('2d');context.scale(scale,scale);context.imageSmoothingEnabled=true;context.imageSmoothingQuality='high';
 for(const piece of createFragmentLayout(level,pieces)){
  const {polygon,center,width,height}=piece;context.save();context.translate(piece.x,piece.y);context.rotate(piece.angle);context.scale(.94,.94);
  context.beginPath();polygon.forEach((p,i)=>context[i?'lineTo':'moveTo']((p.x-center.x)*width,(p.y-center.y)*height));context.closePath();
  context.shadowColor='rgba(112,88,59,0.25)';context.shadowOffsetX=2;context.shadowOffsetY=3;context.shadowBlur=2;
  context.fillStyle='#dbc5a2';context.fill();context.shadowColor='transparent';
  context.save();context.clip();context.drawImage(image,-center.x*width,-center.y*height,width,height);context.restore();
  context.strokeStyle='rgba(151,121,85,0.85)';context.lineWidth=1.5;context.lineJoin='round';context.stroke();context.restore();
 }
}
