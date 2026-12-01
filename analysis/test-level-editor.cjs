const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(__dirname,'..'),records=new Map();
class Vec2{constructor(x=0,y=0){this.x=x;this.y=y;}clone(){return new Vec2(this.x,this.y);}static distance(a,b){return Math.hypot(a.x-b.x,a.y-b.y);}}
const cc={Vec2,cclegacy:{_RF:{push(){},pop(){}}}};
const context=vm.createContext({console,Math,Map,Set,System:{register(id,deps,declare){const out={};const d=declare((k,v)=>typeof k==='string'?out[k]=v:Object.assign(out,k));d.setters?.forEach((setter,i)=>setter(deps[i]==='cc'?cc:records.get('chunks:///_virtual/'+deps[i].slice(2))));d.execute();records.set(id,out);}}});
for(const name of ['rollupPluginModLoBabelHelpers.js','pieceHolePartition.ts','gamePiecePolygon.ts'])vm.runInContext(fs.readFileSync(path.join(__dirname,'modules',name+'.js'),'utf8'),context);
const cutter=records.get('chunks:///_virtual/gamePiecePolygon.ts').gamePiecePolygon;
const points=p=>p.map(([x,y])=>new Vec2(x,y));
const outline=points([[-240,-240],[240,-240],[240,240],[-240,240]]),hole=points([[-50,-50],[-50,50],[50,50],[50,-50]]);
const area=p=>Math.abs(p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a.x*b.y-b.x*a.y;},0)/2);
const results=[];
for(const block of [6,20,60])for(const holes of [[],[hole]]){const a=cutter.createPiecesByOutline(block,outline,635,holes,true),b=cutter.createPiecesByOutline(block,outline,635,holes,true);assert(a.length>0);assert.equal(a.length,block);assert.equal(JSON.stringify(a),JSON.stringify(b));const expected=area(outline)-holes.reduce((s,p)=>s+area(p),0);assert(Math.abs(a.reduce((s,p)=>s+area(p.polygon),0)-expected)<.1,'partition must preserve area including holes');for(const p of a){assert(p.polygon.length<=32);assert(p.neighbors.every(n=>n>=0&&n<a.length));}results.push({block,holes:holes.length,pieces:a.length,area:expected});}
const validate=require('../recreation/editor-api.cjs').validate;
const sample={level:106,name:'测试',block:20,seeds:635,aspect:1,image:'/editor-assets/native/remote/Texture/gameMap/lvl1.png',outline:[{x:0,y:0},{x:1,y:0},{x:1,y:1}],holes:[]};
assert.equal(validate(sample).level,106);for(const change of [{block:61},{level:0},{seeds:-1},{image:'https://evil.example/a.png'},{image:'/editor-assets/../../a.png'},{outline:[]}])assert.throws(()=>validate({...sample,...change}));
fs.writeFileSync(path.join(root,'validation/level-editor-tests.json'),JSON.stringify({passed:true,cases:results,invalidPayloadsRejected:6},null,2));console.log('PASS: deterministic partition, area preservation, holes, 6/20/60 pieces, save validation');
