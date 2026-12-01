const fs=require('node:fs'),path=require('node:path');
const ts=require('C:/ProgramData/Cocos/editors/Creator/3.8.8/resources/resources/3d/engine/node_modules/typescript');
const project=path.resolve(__dirname,'../recreation/cocos-3.8.8');
let source=ts.transpileModule(fs.readFileSync(path.join(project,'assets/RestoreBootstrap.ts'),'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2020,module:ts.ModuleKind.System,experimentalDecorators:true}}).outputText.replace(/\r/g,'');
source=source.replace('execute: function () {','execute: function () {\ncc.cclegacy._RF.push({},"eedc92Ckn9CGbinsgnuA3Iw","RestoreBootstrap",undefined);');
const tail=source.lastIndexOf('\n        }\n    };');if(tail<0)throw Error('Unexpected TypeScript System output');source=source.slice(0,tail)+'\ncc.cclegacy._RF.pop();'+source.slice(tail);
fs.writeFileSync(path.join(project,'temp/programming/packer-driver/targets/preview/chunks/d9/d90d182163b275223a772631556a5923b69234d0.js'),source);
console.log('Preview bootstrap updated from project TypeScript');
