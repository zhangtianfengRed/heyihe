// Tiny first-frame copy of the actual current home background. Full-size UI
// remains remote; only this small loading thumbnail is embedded in the code.
const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib');
exports.build=function(root,out){
 const source=require(path.join(root,'analysis/lib/png-rgba.cjs')).readPNG(path.join(root,'recreation/editor/painted-assets-20261028/game-background.png'));
 const width=128,height=Math.round(width*source.height/source.width),rows=Buffer.alloc((width*3+1)*height);
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const from=(Math.min(source.height-1,Math.floor((y+.5)*source.height/height))*source.width+Math.min(source.width-1,Math.floor((x+.5)*source.width/width)))*4,to=y*(width*3+1)+1+x*3;
  for(let c=0;c<3;c++)rows[to+c]=source.data[from+c];
 }
 const table=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0;});
 const chunk=(type,data)=>{const name=Buffer.from(type),content=Buffer.concat([name,data]),buffer=Buffer.alloc(data.length+12);buffer.writeUInt32BE(data.length);content.copy(buffer,4);let crc=0xffffffff;for(const byte of content)crc=table[(crc^byte)&255]^(crc>>>8);buffer.writeUInt32BE((crc^0xffffffff)>>>0,buffer.length-4);return buffer;};
 const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(width);ihdr.writeUInt32BE(height,4);ihdr[8]=8;ihdr[9]=2;
 const png=Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',ihdr),chunk('IDAT',zlib.deflateSync(rows,{level:9})),chunk('IEND',Buffer.alloc(0))]);
 fs.writeFileSync(path.join(out,'startup-background.js'),'module.exports='+JSON.stringify({width,height,data:'data:image/png;base64,'+png.toString('base64')})+';\n');
 return png.length;
};
