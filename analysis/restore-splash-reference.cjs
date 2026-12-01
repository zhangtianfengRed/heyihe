// Losslessly extract the published splash image from its original indexed PNG
// atlas. No replacement art or inferred pixels are introduced.
const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'../recreation/cocos-3.8.8/native/original');
const source=path.join(root,'start-scene/native/1d/1df57be71.fdea6.png');
const packed=JSON.parse(fs.readFileSync(path.join(root,'start-scene/import/0d/0d96918d8.cf40f.json'),'utf8'));
const frame=packed[5][3][0][0],png=fs.readFileSync(source);
const chunks=[];let palette,alpha,header;
for(let off=8;off<png.length;){const length=png.readUInt32BE(off),type=png.toString('ascii',off+4,off+8),data=png.subarray(off+8,off+8+length);if(type==='IHDR')header=data;if(type==='PLTE')palette=data;if(type==='tRNS')alpha=data;if(type==='IDAT')chunks.push(data);off+=length+12;}
const width=header.readUInt32BE(0),height=header.readUInt32BE(4);
if(header[8]!==8||header[9]!==3||header[12]!==0)throw Error('Expected original 8-bit noninterlaced indexed atlas');
const raw=zlib.inflateSync(Buffer.concat(chunks)),pixels=Buffer.alloc(width*height);
const paeth=(a,b,c)=>{const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);return pa<=pb&&pa<=pc?a:pb<=pc?b:c;};
for(let y=0;y<height;y++){const filter=raw[y*(width+1)];for(let x=0;x<width;x++){const a=x?pixels[y*width+x-1]:0,b=y?pixels[(y-1)*width+x]:0,c=y&&x?pixels[(y-1)*width+x-1]:0;const predictors=[0,a,b,Math.floor((a+b)/2),paeth(a,b,c)];if(filter>4)throw Error('Invalid PNG filter');pixels[y*width+x]=(raw[y*(width+1)+x+1]+predictors[filter])&255;}}
const rect=frame.rect;if(frame.rotated)throw Error('Unexpected rotated splash frame');
const scanlines=Buffer.alloc(rect.height*(rect.width*4+1));
for(let y=0;y<rect.height;y++)for(let x=0;x<rect.width;x++){const index=pixels[(rect.y+y)*width+rect.x+x],off=y*(rect.width*4+1)+1+x*4;scanlines[off]=palette[index*3];scanlines[off+1]=palette[index*3+1];scanlines[off+2]=palette[index*3+2];scanlines[off+3]=alpha?.[index]??255;}
function chunk(type,data){const name=Buffer.from(type),out=Buffer.alloc(data.length+12);out.writeUInt32BE(data.length);name.copy(out,4);data.copy(out,8);out.writeUInt32BE(zlib.crc32(Buffer.concat([name,data])),data.length+8);return out;}
const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(rect.width);ihdr.writeUInt32BE(rect.height,4);ihdr[8]=8;ihdr[9]=6;
const cropped=Buffer.concat([png.subarray(0,8),chunk('IHDR',ihdr),chunk('IDAT',zlib.deflateSync(scanlines)),chunk('IEND',Buffer.alloc(0))]);
const id='3aea4a71-5379-4731-b99b-4d69b7e3b36d';
const image=[1,0,0,['cc.ImageAsset'],0,[{fmt:'0',w:rect.width,h:rect.height},-1],[0],0,[],[],[]];
const texture=[1,0,0,['cc.Texture2D'],0,[{base:'2,2,0,0,0,0',mipmaps:[id]}],[0],0,[],[],[]];
const outputs=[['start-scene/import/3a/'+id+'.json',Buffer.from(JSON.stringify(image))],['start-scene/import/3a/'+id+'@6c48a.json',Buffer.from(JSON.stringify(texture))],['start-scene/native/3a/'+id+'.png',cropped]];
for(const [relative,data] of outputs){const file=path.join(root,relative);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,data);}
const report={source,sourceSHA256:crypto.createHash('sha256').update(png).digest('hex'),spriteFrame:frame,method:'PNG palette/filter decode and exact atlas crop; reconstructed standalone ImageAsset/Texture2D wrapper for dangling published redirects',outputs:outputs.map(([relative,data])=>({relative,bytes:data.length,sha256:crypto.createHash('sha256').update(data).digest('hex')}))};
fs.writeFileSync(path.resolve(__dirname,'../evidence/splash-reference-restoration.json'),JSON.stringify(report,null,2));
fs.cpSync(root,path.resolve(__dirname,'../recreation/cocos-3.8.8/build/web/original'),{recursive:true});
console.log(JSON.stringify(report.outputs));
