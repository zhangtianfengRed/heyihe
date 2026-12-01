// Original procedural composition: pentatonic plucks and soft flute, 80 BPM.
const fs=require('node:fs'),path=require('node:path');
const rate=32000,beat=.75,bars=24,duration=bars*4*beat,length=Math.round(duration*rate);
const left=new Float32Array(length),right=new Float32Array(length);
const hz=m=>440*Math.pow(2,(m-69)/12);
function add(time,midi,amp,kind='pluck',pan=0){
 const f=hz(midi),tail=kind==='flute'?2.1:3.6,start=Math.round(time*rate);
 for(let i=0;i<tail*rate;i++){
  const t=i/rate;let value=0;
  if(kind==='pluck'){
   const attack=1-Math.exp(-t*210);
   for(let k=1;k<=7;k++)value+=Math.sin(2*Math.PI*f*k*(1+.00007*k*k)*t)*Math.exp(-t*(1.6+k*.62))/(k*k*.65+.35);
   value*=attack;
  }else{
   const envelope=Math.min(1,t/.16)*Math.exp(-t*.9)*Math.min(1,(tail-t)/.3);
   const phase=2*Math.PI*f*t+.035*Math.sin(2*Math.PI*4.5*t);
   value=(Math.sin(phase)+.13*Math.sin(2*phase)+.035*Math.sin(3*phase))*envelope;
  }
  const index=(start+i)%length;
  left[index]+=value*amp*Math.sqrt((1-pan)/2);right[index]+=value*amp*Math.sqrt((1+pan)/2);
 }
}
const melodies=[
 [[0,74],[1,76],[2.5,79]],[[.5,81],[2,79],[3,76]],
 [[0,74],[1.5,72],[3,69]],[[0,72],[2,74]],
 [[0,76],[1,79],[2.5,81]],[[0,83],[1.5,81],[3,79]],
 [[.5,76],[2,74],[3,72]],[[0,69],[2,72]],
 [[0,74],[1.5,79],[3,76]],[[.5,81],[2.5,79]],
 [[0,76],[1,74],[2.5,72]],[[0,69],[2.5,67]],
 [[.5,72],[2,74],[3,76]],[[0,79],[2,76]],
 [[0,74],[1.5,72],[3,69]],[[0,72],[2,74]],
 [[0,79],[1.5,81],[3,79]],[[.5,76],[2.5,74]],
 [[0,72],[1.5,69],[3,72]],[[0,74],[2.5,76]],
 [[0,79],[1,76],[2.5,74]],[[.5,72],[2,69]],
 [[0,67],[1.5,69],[3,72]],[[0,74],[2,69]]
];
const roots=[50,48,45,48,53,55,50,48];
for(let bar=0;bar<bars;bar++){
 const base=bar*4*beat,root=roots[bar%8];
 add(base,root,.105,'pluck',-.23);
 add(base+1.5*beat,root+12,.055,'pluck',.3);
 if(bar%4!==3)add(base+3*beat,root+19,.038,'pluck',-.35);
 for(const [position,note] of melodies[bar])add(base+position*beat,note,.135,'pluck',.12);
 if([3,7,11,15,19,23].includes(bar))add(base+.5*beat,melodies[bar][0][1]+12,.033,'flute',-.25);
}
// Quiet stereo room reflections; circular taps keep the file loopable.
const dryL=left.slice(),dryR=right.slice();
for(const [delay,gain] of [[.113,.13],[.191,.09],[.307,.06],[.419,.035]]){
 const shift=Math.round(delay*rate);
 for(let i=0;i<length;i++){const j=(i+shift)%length;left[j]+=dryR[i]*gain;right[j]+=dryL[i]*gain;}
}
let peak=0;for(let i=0;i<length;i++)peak=Math.max(peak,Math.abs(left[i]),Math.abs(right[i]));
const gain=.72/Math.max(peak,.001),bytes=length*4,buffer=Buffer.alloc(44+bytes);
buffer.write('RIFF');buffer.writeUInt32LE(36+bytes,4);buffer.write('WAVEfmt ',8);buffer.writeUInt32LE(16,16);buffer.writeUInt16LE(1,20);buffer.writeUInt16LE(2,22);buffer.writeUInt32LE(rate,24);buffer.writeUInt32LE(rate*4,28);buffer.writeUInt16LE(4,32);buffer.writeUInt16LE(16,34);buffer.write('data',36);buffer.writeUInt32LE(bytes,40);
for(let i=0;i<length;i++){buffer.writeInt16LE(Math.round(Math.max(-1,Math.min(1,left[i]*gain))*32767),44+i*4);buffer.writeInt16LE(Math.round(Math.max(-1,Math.min(1,right[i]*gain))*32767),46+i*4);}
const out=path.join(__dirname,'../output/music');fs.mkdirSync(out,{recursive:true});
fs.writeFileSync(path.join(out,'瓷间小憩-古风循环试听.wav'),buffer);
console.log(JSON.stringify({duration,rate,channels:2,peak:.72,bytes:buffer.length,file:path.join(out,'瓷间小憩-古风循环试听.wav')}));
