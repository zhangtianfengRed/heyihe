import {retiredArt} from './retired-art-policy.js';
export function installRetiredArtLoader(cc){
 const downloader=cc.assetManager.downloader;
 if(downloader.__workshopRetiredArt)return;
 const image=downloader._downloaders['.png'];
 if(typeof image!=='function')throw Error('PNG downloader unavailable');
 const canvases=new Map();
 const localImages=new WeakSet();
 const parser=cc.assetManager.parser,parseImage=parser._parsers['.png'];
 // Mini-game downloaders normally return a local file path, unlike the web
 // downloader. Its parser calls startsWith() on that path. Our replacement
 // is already a decoded canvas and must bypass only that file-path parser.
 parser.register('.png',(file,options,done)=>{
  if(file&&typeof file==='object'&&localImages.has(file))return done(null,file);
  return parseImage(file,options,done);
 });
 downloader.register('.png',(url,options,done)=>{
  const uuid=String(url).match(/\/([0-9a-f]{8}-[0-9a-f-]{27})(?:\.[^/]*)?\.png(?:\?|$)/i)?.[1];
  const size=retiredArt[uuid];
  if(!size)return image(url,options,done);
  const key=size.join('x');let canvas=canvases.get(key);
  if(!canvas){canvas=document.createElement('canvas');canvas.width=size[0];canvas.height=size[1];canvases.set(key,canvas);if(canvases.size>2)canvases.delete(canvases.keys().next().value);}
  localImages.add(canvas);done(null,canvas);
 });
 downloader.__workshopRetiredArt=true;
}
