const fs=require('node:fs'),path=require('node:path');
exports.prepare=function({root,out,resourceURL,typescript:ts,resourceBundles,taptap}){
 const project=path.join(root,'recreation/cocos-3.8.8');
 const target=path.join(out,'runtime');fs.mkdirSync(target,{recursive:true});
 const syntax=require('./minigame-syntax.cjs');
 const compile=(source,dest)=>{
  let text=fs.readFileSync(source,'utf8');
  // Every application module is local require(), never an HTTP script/import.
  text=text.replace(/await import\(\/\* @vite-ignore \*\/ assetOrigin\+'editor\/game-adapter.js'\)/g,"require('./game-adapter.js')");
  text=text.replace(/const loadRuntimeScript=\(file\)=>new Promise\([^;]+;[^\n]+/g,'const loadRuntimeScript=async(file)=>host.loadScript(file);');
  text=text.replace(/const manifest=await \(await fetch\(assetOrigin\+'vendor\/refactored\/manifest.json'\)\).json\(\);/,"const manifest=require('./runtime-manifest.js');");
  if(source.endsWith('RestoreBootstrap.ts')){
   text=text.replace(/const useRefactored=[^;]+;\s*if\(useRefactored\)\{[\s\S]*?\}else await loadRuntimeScript\('vendor\/original-definitions.js'\);/,"const useRefactored=true;require('./original-runtime.js');");
   if(!text.includes("require('./original-runtime.js')"))throw Error('Cannot replace packaged runtime loading block');
  }
  text=text.replace(/image\.src=assetRoot\+asset.file/g,'image.src=host.resourceURL(assetRoot+asset.file)').replace(/image\.src=l.image/g,'image.src=host.resourceURL(l.image)').replace(/preview\.src=previewLevel.image/g,'preview.src=host.resourceURL(previewLevel.image)');
  text=text.replace(/'\/editor-assets\/'/g,"host.resourceURL('/editor-assets/')");
  text=text.replace(/createDouyinAds\(\)/g,'createDouyinAds(host)').replace(/createDouyinEntry\(\)/g,'createDouyinEntry(host)');
  if(taptap&&source.endsWith('ui-skin.js')){
   text=text.replace("'./douyin-ads.js'","'./taptap-ads.js'").replaceAll('createDouyinAds','createTapTapAds');
   text=text.replace('const taptapHomeTitle=null;',`const taptapHomeTitle=${JSON.stringify(taptap.gameName)};`);
  }
  text=text.replace('createResourceLoader(cc)',"createResourceLoader(cc,{manifest:require('./resource-bundles.js'),resourceOrigin:host.resourceURL(''),bundleOrigin:host.resourceURL('bundles/')})");
  const result=syntax.transpile(ts,text,source).replace(/require\("cc"\)/g,"require('../engine/cc.js')").replace(/require\("\.\.\/\.\.\/editor\/([\w-]+\.js)"\)/g,"require('./$1')");
  const shim="const host=require('./host-state.js');const {document,Image,fetch,localStorage,location,URL,URLSearchParams,confirm,performance}=host;const window=globalThis;\n";
  fs.writeFileSync(dest,shim+result);
 };
 const runtimeManifest=JSON.parse(fs.readFileSync(path.join(project,'native/vendor/refactored/manifest.json'),'utf8'));
 const hostPlatform=taptap?'tap':'tt';
 fs.writeFileSync(path.join(target,'host-state.js'),`module.exports=require('./host.js').createHost(${hostPlatform},${JSON.stringify(resourceURL)},()=>{throw Error('Runtime scripts are statically packaged');});\n`+(taptap?`module.exports.tap=tap;delete module.exports.tt;module.exports.adUnitId=${JSON.stringify(taptap.rewardedVideoAdUnitId)};\n`:''));
 fs.writeFileSync(path.join(target,'runtime-manifest.js'),'module.exports='+JSON.stringify({files:runtimeManifest.files})+';\n');
 require('./build-startup-background.cjs').build(root,out);
 for(const name of ['host','engine-namespace','bundle-factory','graphics-init','early-loading']){
  const source=path.join(root,'recreation/minigame',name+'.cjs'),destination=path.join(name==='host'?target:out,name+'.js');
  fs.writeFileSync(destination,syntax.transpile(ts,fs.readFileSync(source,'utf8'),name+'.js'));
 }
 fs.writeFileSync(path.join(target,'resource-bundles.json'),JSON.stringify(resourceBundles.manifest));
 fs.writeFileSync(path.join(target,'resource-bundles.js'),'module.exports='+JSON.stringify(resourceBundles.manifest)+';\n');
 for(const name of new Set(Object.values(resourceBundles.manifest).map(entry=>entry.bundle))){
  const dir=path.join(out,'src/bundle-scripts',name);fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.js'),'// Asset-only remote bundle.\n');
 }
 for(const file of ['game-adapter.js','ui-skin.js',taptap?'taptap-ads.js':'douyin-ads.js','douyin-entry.js','resource-loader.js','resource-cache.js','local-energy.js','energy-reward.js','startup-loading.js','loading-motion.js','home-fragments.js','retired-art-loader.js','retired-art-policy.js'])compile(path.join(root,'recreation/editor',file),path.join(target,file));
 compile(path.join(project,'assets/RestoreBootstrap.ts'),path.join(target,'bootstrap.js'));
 const sourceFiles=[...runtimeManifest.files,'registry.js'];
 const code='var window=globalThis;\n'+sourceFiles.map(file=>fs.readFileSync(path.join(project,'native/vendor/refactored',file),'utf8')).join('\n;\n');
 fs.writeFileSync(path.join(target,'original-runtime.js'),code);
 const settings=JSON.parse(fs.readFileSync(path.join(project,'build/web/settings.json'),'utf8'));
 settings.engine.platform=taptap?'wechatgame':'bytedance-mini-game';settings.assets.server=resourceURL;settings.assets.subpackages=[];settings.assets.remoteBundles=[];
 // Official adapter requires local bundle entry scripts even for remote assets.
 for(const [name,version] of Object.entries(settings.assets.bundleVers||{})){
  if(name==='gm')continue;
  const dir=path.join(out,'src/bundle-scripts',name);fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(path.join(dir,'index.'+(version?version+'.':'')+'js'),'// Classes are registered by the packaged recovered runtime.\n');
 }
 fs.writeFileSync(path.join(out,'settings.json'),JSON.stringify(settings));
 fs.writeFileSync(path.join(out,'game.json'),JSON.stringify({deviceOrientation:'portrait',showStatusBar:false},null,2));
 fs.writeFileSync(path.join(out,'project.config.json'),JSON.stringify({appid:taptap?.appId??JSON.parse(fs.readFileSync(path.join(root,'recreation/douyin-config.json'),'utf8')).appId,projectname:taptap?.gameName??'脑子跟不上',compileType:'game',setting:{es6:true}},null,2));
};
