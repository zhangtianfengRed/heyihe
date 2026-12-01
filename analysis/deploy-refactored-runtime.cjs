const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),target=path.resolve(process.argv[2]||'D:/合一合关卡编辑器'),reportDir=path.join(root,'output/behavior-refactor');
const read=name=>JSON.parse(fs.readFileSync(path.join(reportDir,name),'utf8'));
for(const name of ['node-equivalence.json','interaction-equivalence.json','contracts-equivalence.json'])if(!read(name).passed)throw Error('Required check failed: '+name);
const manifest=read('manifest.json'),hash=file=>crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const keep=['recreation/custom-levels/levels.json','recreation/editor/game-adapter.js'];
const preserved=Object.fromEntries(keep.map(file=>[file,hash(path.join(target,file))]));
const backup=path.join(target,'backups/before-behavior-refactor-default');fs.mkdirSync(backup,{recursive:true});
for(const relative of ['recreation/cocos-3.8.8/assets/RestoreBootstrap.ts','recreation/cocos-3.8.8/build/web/RestoreBootstrap.js']){
 const destination=path.join(target,relative),saved=path.join(backup,path.basename(relative));
 if(fs.existsSync(destination)&&!fs.existsSync(saved))fs.copyFileSync(destination,saved);
 fs.mkdirSync(path.dirname(destination),{recursive:true});fs.copyFileSync(path.join(root,relative),destination);
}
const generated=path.join(root,'recreation/cocos-3.8.8/native/vendor/refactored');
for(const base of ['recreation/cocos-3.8.8/native/vendor/refactored','recreation/cocos-3.8.8/build/web/vendor/refactored']){
 const destination=path.join(target,base);fs.mkdirSync(destination,{recursive:true});
 for(const file of [...manifest.files,'registry.js','manifest.json']){fs.copyFileSync(path.join(generated,file),path.join(destination,file));if(hash(path.join(generated,file))!==hash(path.join(destination,file)))throw Error('Deployment hash mismatch: '+file);}
}
const docs=path.join(target,'refactor-report');fs.mkdirSync(docs,{recursive:true});for(const file of ['README.md','manifest.json','node-equivalence.json','interaction-equivalence.json','contracts-equivalence.json'])fs.copyFileSync(path.join(reportDir,file),path.join(docs,file));
for(const file of keep)if(preserved[file]!==hash(path.join(target,file)))throw Error('Preserved file unexpectedly changed: '+file);
const report={installed:target,defaultRuntime:'refactored',baselineQuery:'runtime=baseline',gameModulesChanged:manifest.modules.filter(m=>m.renamedBindings>0).length,registeredStaticModules:manifest.modules.length,preserved,generatedFiles:[...manifest.files,'registry.js'].map(file=>({file,sha256:hash(path.join(generated,file))})),manualAcceptance:{result:'正常',source:'user feedback after candidate testing'},deployedAt:new Date().toISOString()};
fs.writeFileSync(path.join(reportDir,'deployment.json'),JSON.stringify(report,null,2));fs.writeFileSync(path.join(docs,'deployment.json'),JSON.stringify(report,null,2));console.log(JSON.stringify({installed:target,defaultRuntime:report.defaultRuntime,gameModulesChanged:report.gameModulesChanged,preservedFiles:Object.keys(preserved)}));
