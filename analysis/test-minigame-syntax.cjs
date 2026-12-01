const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const engine=path.join(process.env.COCOS_CREATOR_HOME||path.join(process.env.ProgramData,'Cocos/editors/Creator/3.8.8'),'resources/resources/3d/engine'),ts=require(path.join(engine,'node_modules/typescript'));
const syntax=require('../tools/minigame-syntax.cjs');
for(const code of ['try{}catch{}','const x=a?.b;','const x=a??1;','let x={...a};'])assert.throws(()=>syntax.check(ts,code,'test.js'),/上传不支持/);
const output=syntax.transpile(ts,'try{const x=a?.b??1;const y={...a};}catch{}','test.js');assert.doesNotThrow(()=>syntax.check(ts,output,'test.js'));
for(const name of ['host','engine-namespace','bundle-factory','graphics-init']){const source=fs.readFileSync(path.join('recreation/minigame',name+'.cjs'),'utf8');syntax.check(ts,syntax.transpile(ts,source,name+'.js'),name+'.js');}
const root=path.resolve('.build-cache/energy-ui-review/game');let count=0;
function walk(dir){for(const item of fs.readdirSync(dir,{withFileTypes:true})){const file=path.join(dir,item.name);if(item.isDirectory())walk(file);else if(item.name.endsWith('.js')){syntax.check(ts,fs.readFileSync(file,'utf8'),file);count++;}}}walk(root);
console.log('PASS: upload syntax rejects optional catch/optional chaining/nullish/object spread; transformed helpers and '+count+' isolated package JS files pass');
