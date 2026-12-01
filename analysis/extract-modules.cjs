const fs = require('node:fs');
const path = require('node:path');
const parser = require('D:/rev/.npm-cache/_npx/a1722018f28f9df2/node_modules/@babel/parser');
const generate = require('C:/ProgramData/Cocos/editors/Creator/3.8.8/resources/tools/huawei-rpk-tools/node_modules/babel-generator').default;
const project = path.resolve(__dirname, '..');
const extracted = path.join(project, 'extracted/wechat-wx47f02a2991c4baf9-v1');
const out = path.join(project, 'analysis/modules');
fs.mkdirSync(out, {recursive:true});
const modules=[];
for(const filename of ['__APP__/game.js','_subpackages_Script_bundle_/subpackages/Script_bundle/game.js']) {
 const source=fs.readFileSync(path.join(extracted,filename),'utf8');
 const ast=parser.parse(source,{sourceType:'script'});
 function walk(n) {
  if(!n||typeof n!=='object')return;
  if(n.type==='CallExpression'&&n.callee?.type==='MemberExpression'&&n.callee.object.name==='System'&&n.callee.property.name==='register'&&n.arguments[0]?.type==='StringLiteral') {
   const name=n.arguments[0].value;
   modules.push({name,dependencies:n.arguments[1]?.elements?.map(x=>x.value),source:filename,start:n.start,end:n.end});
   if(name.includes('_virtual/')||name.includes('babelHelpers')) {
    const basename=name.split('/').pop().replace(/[^a-zA-Z0-9_.-]/g,'_');
    const formatted=generate(n,{compact:false,comments:true}).code+';\n';
    fs.writeFileSync(path.join(out,basename+'.js'),formatted);
   }
  }
  for(const [k,v]of Object.entries(n)) {if(k==='loc')continue;if(Array.isArray(v))v.forEach(walk);else if(v&&typeof v==='object')walk(v);}
 }
 walk(ast);
}
fs.writeFileSync(path.join(project,'evidence/system-modules.json'),JSON.stringify(modules,null,2));
console.log(JSON.stringify({modules:modules.length,formatted:fs.readdirSync(out).length}));
