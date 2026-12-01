const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{load}=require('./lib/runtime-fixture.cjs');
const baseline=load(),changed=load(true),root=path.resolve(__dirname,'..');
const plain=v=>JSON.parse(JSON.stringify(v));assert.deepEqual(plain(changed.order),plain(baseline.order),'module registration order, IDs and dependency edges');
const a=baseline.load('gamePiecePolygon.ts').gamePiecePolygon,b=changed.load('gamePiecePolygon.ts').gamePiecePolygon;
assert.deepEqual(Object.getOwnPropertyNames(Object.getPrototypeOf(a)),Object.getOwnPropertyNames(Object.getPrototypeOf(b)),'polygon public API');
let checked=0;
const levels=JSON.parse(fs.readFileSync(path.join(root,'recreation/custom-levels/levels.json')));
for(const l of levels){const [w,h]=l.aspect>=1?[480,480/l.aspect]:[480*l.aspect,480],points=p=>p.map(v=>({x:(v.x-.5)*w,y:(.5-v.y)*h}));for(const offset of [0,1,104729])for(const strict of [false,true]){const args=[l.block,points(l.outline),l.seeds+offset,l.holes.map(points),strict],left=a.createPiecesByOutline(...plain(args)),right=b.createPiecesByOutline(...plain(args));assert.deepEqual(plain(right),plain(left),'exact piece vertices and neighbor order, level '+l.level+' seed '+(l.seeds+offset)+' strict '+strict);checked++;}}
const square=[{x:-240,y:-240},{x:240,y:-240},{x:240,y:240},{x:-240,y:240}],hole=[{x:-40,y:-40},{x:-40,y:40},{x:40,y:40},{x:40,y:-40}];
for(const count of [0,6,7,20,30,45,60,61,NaN])for(const seed of [0,1,635,2147483647])for(const holes of [[],[hole]]){for(const method of ['createPiecesByOutline']){const args=[count,square,seed,holes,false];assert.deepEqual(plain(b[method](...args)),plain(a[method](...args)));checked++;}}
const aa=baseline.load('PolygonSpriteAssembler.ts'),bb=changed.load('PolygonSpriteAssembler.ts');
for(const l of levels){const polygon=l.outline.map(v=>({x:v.x*480,y:v.y*480}));assert.deepEqual(plain(bb.triangulatePolygon(polygon)),plain(aa.triangulatePolygon(polygon)));checked++;}
const report={passed:true,moduleRegistrations:baseline.order.length,exactComparisons:checked,includes:'all 105 current outlines, 3 seeds, strict/non-strict, boundaries, holes, triangulation',refactoredManifest:JSON.parse(fs.readFileSync(path.join(root,'output/behavior-refactor/manifest.json'))).totals};
fs.writeFileSync(path.join(root,'output/behavior-refactor/node-equivalence.json'),JSON.stringify(report,null,2));console.log(JSON.stringify(report));
