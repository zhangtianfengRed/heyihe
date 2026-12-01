const assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{const {tracePixels}=await import('../recreation/editor/auto-outline.js');const image=(fn)=>{const data=new Uint8ClampedArray(100*100*4);for(let y=0;y<100;y++)for(let x=0;x<100;x++)data.set(fn(x,y),(y*100+x)*4);return data;};
const rect=tracePixels(image((x,y)=>x>=10&&x<90&&y>=20&&y<80?[0,70,120,255]:[0,0,0,0]),100,100);assert.equal(rect.outline.length,4);assert.equal(rect.holes.length,0);assert.equal(Math.min(...rect.outline.map(p=>p.x)),.1);assert.equal(Math.max(...rect.outline.map(p=>p.y)),.8);
const ring=tracePixels(image((x,y)=>{const r=Math.hypot(x-50,y-50);return r<40&&r>15?[10,50,100,255]:[0,0,0,0];}),100,100);assert.equal(ring.holes.length,1);assert(ring.outline.length>=8);
const opaque=tracePixels(image((x,y)=>{const r=Math.hypot(x-50,y-50);return r<40&&r>15?[10,50,100,255]:[255,255,255,255];}),100,100);assert.equal(opaque.mode,'背景分离');assert.equal(opaque.holes.length,0,'preserve enclosed white artwork');
const separate=tracePixels(image((x,y)=>(x>10&&x<60&&y>10&&y<80)||(x>80&&y>80)?[0,50,100,255]:[0,0,0,0]),100,100);assert.equal(separate.components,2);assert(Math.max(...separate.outline.map(p=>p.x))<.7);
assert.throws(()=>tracePixels(image(()=>[255,255,255,255]),100,100));
const report={passed:true,transparentRectangle:true,transparentHole:true,opaqueWhiteArtworkPreserved:true,largestObjectSelected:true,blankImageRejected:true};fs.writeFileSync('validation/auto-outline-tests.json',JSON.stringify(report,null,2));console.log(report);
})().catch(e=>{console.error(e);process.exitCode=1;});
