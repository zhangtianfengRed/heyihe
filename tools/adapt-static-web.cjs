const fs=require('node:fs'),path=require('node:path');
// Build-output-only adaptation. Mini-game source and Bundle loaders stay intact.
exports.adapt=out=>{
 const version=Date.now().toString(36),suffix='?webBuild='+version;
 const bootstrap=path.join(out,'RestoreBootstrap.js');
 let code=fs.readFileSync(bootstrap,'utf8');
 code=code.replaceAll('../../editor/','./editor/').replace("location.origin + '/'","new URL('./', location.href).href").replace("location.origin+'/'","new URL('./', location.href).href");
 code=code.replace(/script.src\s*=\s*assetOrigin\s*\+\s*file/g,'script.src=assetOrigin+file+'+JSON.stringify(suffix));
 code=code.replace(/editor\/game-adapter\.js(['"])/g,'editor/game-adapter.js'+suffix+'$1');
 code="const fetch=(url,...args)=>globalThis.fetch(typeof url==='string'?url+(url.includes('?')?'&':'?')+'webBuild="+version+"':url,...args);\n"+code;
 fs.writeFileSync(bootstrap,code);
 const loader=path.join(out,'editor/resource-loader.js');
 code=fs.readFileSync(loader,'utf8');
 const resolver="const webBase=new URL('../',import.meta.url);const webURL=url=>{const result=new URL(url==='/api/editor/levels'?'level-data.json':String(url).replace(/^\\//,''),webBase);if(result.protocol==='http:'||result.protocol==='https:')result.searchParams.set('webBuild',"+JSON.stringify(version)+");return result.href;};\n";
 code=resolver+code.replace('async json(url){','async json(url){\n   if(!bundled)url=webURL(url);').replace('async acquireImage(url){','async acquireImage(url){\n   if(!bundled)url=webURL(url);');
 fs.writeFileSync(loader,code);
 // Version all local application imports, including nested dynamic imports.
 for(const file of [bootstrap,...fs.readdirSync(path.join(out,'editor')).filter(n=>n.endsWith('.js')).map(n=>path.join(out,'editor',n))]){
  const text=fs.readFileSync(file,'utf8').replace(/(['"])(\.\.?\/[^'"?]+\.js)\1/g,(_,quote,url)=>quote+url+suffix+quote);
  fs.writeFileSync(file,text);
 }
 const html=path.join(out,'index.html');let page=fs.readFileSync(html,'utf8');
 page=page.replace('<head>','<head><meta http-equiv="Cache-Control" content="no-cache">');
 page=page.replace('./RestoreBootstrap.js','./RestoreBootstrap.js'+suffix).replace(/engine-web\/cc\.js/g,'engine-web/cc.js'+suffix);
 page=page.replace('window.__engine=cc;',`window.__webBuild=${JSON.stringify(version)};window.__engine=cc;cc.assetManager.transformPipeline.append(task=>{task.output=task.input;for(const item of task.output||[]){if(item.ext!=='bundle'&&typeof item.url==='string'&&/^https?:/.test(item.url)){const url=new URL(item.url);url.searchParams.set('webBuild',${JSON.stringify(version)});item.url=url.href;}}});`);
 fs.writeFileSync(html,page);
 fs.writeFileSync(path.join(out,'build-info.json'),JSON.stringify({version,builtAt:new Date().toISOString(),entry:'index.html',source:'current project source and assets'},null,2));
 console.log('Web build version: '+version+'; upload the entire output, including index.html and build-info.json');
};
