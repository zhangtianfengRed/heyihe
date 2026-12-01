const fs=require('node:fs'),path=require('node:path');
exports.stage=(root,out)=>{
 const editor=path.join(root,'recreation/editor');
 fs.mkdirSync(path.join(out,'editor'),{recursive:true});
 for(const name of fs.readdirSync(editor).filter(n=>n.endsWith('.js')||n==='painted-assets-20261028'))fs.cpSync(path.join(editor,name),path.join(out,'editor',name),{recursive:true});
 const levels=JSON.parse(fs.readFileSync(path.join(root,'recreation/custom-levels/levels.json'),'utf8'));
 fs.mkdirSync(path.join(out,'api/editor'),{recursive:true});
 fs.writeFileSync(path.join(out,'api/editor/levels'),JSON.stringify(levels));
 fs.writeFileSync(path.join(out,'level-data.json'),JSON.stringify(levels));
 for(const image of new Set(levels.map(l=>l.image))){
  if(image.startsWith('data:'))continue;
  const source=image.startsWith('/editor-assets/')?path.join(root,'restored-assets',image.slice(15)):path.join(root,'recreation',image);
  const target=path.join(out,image);fs.mkdirSync(path.dirname(target),{recursive:true});fs.copyFileSync(source,target);
 }
};
