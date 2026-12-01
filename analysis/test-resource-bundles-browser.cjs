const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),output=path.join(root,'dist/douyin');
const latest=fs.readdirSync(output).filter(name=>/^v\d+$/.test(name)&&fs.existsSync(path.join(output,name,'release.json'))).sort().at(-1);
const release=path.resolve(process.argv.slice(2).find(arg=>!arg.startsWith('--'))||path.join(output,latest));
const playwright=require(process.env.PLAYWRIGHT_MODULE||path.join(process.env.LOCALAPPDATA,'ms-playwright-go/1.50.1/package'));
const web=path.join(root,'recreation/cocos-3.8.8/build/web'),native=path.join(root,'recreation/cocos-3.8.8/native');
const manifest=JSON.parse(fs.readFileSync(path.join(release,'game/runtime/resource-bundles.json')));
const server=http.createServer((req,res)=>{
 const url=decodeURIComponent(req.url.split('?')[0]);if(url.includes('..')){res.writeHead(400);return res.end();}
 if(url==='/'){res.setHeader('Content-Type','text/html');return res.end('<style>html,body{margin:0;width:100%;height:100%;overflow:hidden}#GameDiv{position:absolute;inset:0}#Cocos3dGameContainer,#GameCanvas{width:100%;height:100%}canvas{display:block}</style><div id="GameDiv"><div id="Cocos3dGameContainer"><canvas id="GameCanvas"></canvas></div></div>');}
 if(url==='/engine-namespace.js'){res.setHeader('Content-Type','text/javascript');return res.end(fs.readFileSync(path.join(release,'game/engine-namespace.js')));}
 if(url==='/bundle-factory.js'){res.setHeader('Content-Type','text/javascript');return res.end(fs.readFileSync(path.join(release,'game/bundle-factory.js')));}
 if(url==='/graphics-init.js'){res.setHeader('Content-Type','text/javascript');return res.end(fs.readFileSync(path.join(release,'game/graphics-init.js')));}
 if(url==='/early-loading.js'||url==='/startup-background.js'){res.setHeader('Content-Type','text/javascript');return res.end(fs.readFileSync(path.join(release,'game',url.slice(1))));}
 if(url==='/editor/game-adapter.js'){
  res.setHeader('Content-Type','text/javascript');return res.end(fs.readFileSync(path.join(root,'recreation/editor/game-adapter.js'),'utf8').replace('createResourceLoader(cc)',`createResourceLoader(cc,{manifest:${JSON.stringify(manifest)},bundleOrigin:location.origin+'/bundles/'})`));
 }
 let f=url==='/game.html'?path.join(web,'index.html'):url.startsWith('/bundles/')?path.join(release,'resources',url):url.startsWith('/vendor/refactored/')?path.join(release,'game/runtime',url):url.startsWith('/original/')||url.startsWith('/vendor/')?path.join(native,url):url.startsWith('/editor/')?path.join(root,'recreation',url):path.join(web,url);
 try{res.setHeader('Content-Type',f.endsWith('.html')?'text/html':f.endsWith('.js')?'text/javascript':f.endsWith('.json')?'application/json':f.endsWith('.png')?'image/png':'application/octet-stream');const data=fs.readFileSync(f);if(process.argv.includes('--loading')&&url.includes('/original/main/config.'))setTimeout(()=>res.end(data),3800);else res.end(data);}catch{res.writeHead(404);res.end('missing '+url);}
});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const origin='http://127.0.0.1:'+server.address().port;
 const browser=await playwright.chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{
 const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(origin);
 if(process.argv.includes('--early-background')){
  const early=await page.evaluate(async()=>{
   const load=async url=>{const m={exports:{}};new Function('exports','module',await fetch(url).then(r=>r.text()))(m.exports,m);return m.exports;};
   const background=await load('/startup-background.js'),module=await load('/early-loading.js'),scope={canvas:document.getElementById('GameCanvas')};
   await module.show({getSystemInfoSync:()=>({windowWidth:390,windowHeight:844,pixelRatio:1}),createImage:()=>new Image()},scope,background);
   if(!scope.__workshopStartupImage)throw Error('Early home background was not rendered');
   globalThis.__workshopStartupImage=scope.__workshopStartupImage;return {width:background.width,height:background.height};
  });
  await page.screenshot({path:path.join(root,'validation/early-loading-background.png')});console.log('PASS native first-frame background before Cocos initialization: '+JSON.stringify(early));
 }
 const result=await page.evaluate(async({manifest,origin})=>{
  const cc=await import('/engine-web/cc.js');
  if(await fetch('/engine-namespace.js').then(r=>r.ok)){
   const code=await fetch('/engine-namespace.js').then(r=>r.text()),module={exports:{}};
   new Function('exports',code)(module.exports);
   const descriptor=Object.getOwnPropertyDescriptor(cc.cclegacy,'AssetLibrary'),internal=cc.cclegacy.internal,scope={};
   module.exports.install(cc,scope,{});
   if(scope.cc!==cc.cclegacy||cc.cclegacy.internal!==internal||Object.getOwnPropertyDescriptor(cc.cclegacy,'AssetLibrary')?.get!==descriptor?.get)throw Error('Cocos namespace was overwritten');
  }
  const load=cc.assetManager.loadBundle.bind(cc.assetManager);cc.assetManager.loadBundle=(name,opts,done)=>{if(typeof opts==='function'){done=opts;opts={};}return load(name==='internal'?origin+'/original/internal':name,opts||{},done);};
  const factoryModule={exports:{}};new Function('exports',await fetch('/bundle-factory.js').then(r=>r.text()))(factoryModule.exports);factoryModule.exports.install(cc);
  const graphicsModule={exports:{}};new Function('exports',await fetch('/graphics-init.js').then(r=>r.text()))(graphicsModule.exports);
  await graphicsModule.exports.init(cc,{debugMode:0,settingsPath:'/settings.json',overrideSettings:{profiling:{showFPS:false}}});await cc.game.run();
  if(cc.director.root.device.gfxAPI!==cc.gfx.API.WEBGL)throw Error('GLSL1 effects require WebGL1');
  const {createResourceLoader}=await import('/editor/resource-loader.js');
  const resources=createResourceLoader(cc,{manifest,bundleOrigin:origin+'/bundles/'});
  const levels=await resources.json('/api/editor/levels'),ui=await resources.json('/editor/painted-assets-20261028/manifest.json');
  if(levels.length!==105||!ui.assets['home-background'])throw Error('JsonAsset mismatch');
  if(levels[0].outline)throw Error('catalog contains full level data');
  const firstConfig=await resources.json('/level-config/level-001.json');if(!firstConfig.outline)throw Error('Missing per-level config');
  const firstImage=await resources.acquireImage(levels[0].image);firstImage.release();
  const firstBundles=performance.getEntriesByType('resource').filter(e=>e.name.includes('/bundles/')&&e.name.endsWith('/config.json')).map(e=>e.name.split('/').at(-2));
  if(firstBundles.some(name=>name.startsWith('level-')&&!['level-catalog','level-001'].includes(name)))throw Error('Unneeded level downloaded at startup');
  const imageURLs=Object.keys(manifest).filter(k=>manifest[k].type==='image');
  let checked=0;
  for(const url of imageURLs){const lease=await resources.acquireImage(url);if(!lease.asset.width||!lease.asset.height||!lease.image)throw Error('ImageAsset decode failed '+url);lease.release();checked++;}
  // Repeated level/home acquisitions must return to zero live image owners.
  const samples=[];
  for(let i=0;i<30;i++){const lease=await resources.acquireImage(levels[i%5].image),texture=new cc.Texture2D();texture.image=lease.asset;texture.destroy();lease.release();await new Promise(r=>setTimeout(r,15));if(i%10===9)samples.push(cc.assetManager.assets.count);}
  return {checked,levels:levels.length,firstBundles,stats:resources.stats(),assetSamples:samples};
 },{manifest,origin});
 assert.equal(result.stats.imageEntries,0);assert.equal(result.stats.imageUsers,0);assert(result.stats.mountedBundles<=6);assert(result.assetSamples[2]<=result.assetSamples[0]+2,'asset cache keeps increasing');assert.deepEqual(errors,[]);
 fs.mkdirSync(path.join(root,'validation'),{recursive:true});fs.writeFileSync(path.join(root,'validation/resource-bundles.json'),JSON.stringify(result,null,2));console.log('PASS actual Cocos AssetManager: '+JSON.stringify(result));
 if(process.argv.includes('--packaged')){
  const sources={};const runtime=path.join(release,'game/runtime');
  const scan=dir=>{for(const e of fs.readdirSync(dir,{withFileTypes:true})){const file=path.join(dir,e.name);if(e.isDirectory())scan(file);else if(e.name.endsWith('.js'))sources[path.relative(runtime,file).replace(/\\/g,'/')]=fs.readFileSync(file,'utf8');}};scan(runtime);
  const bootTask=page.evaluate(async({sources,origin,withoutDecoder})=>{
   const cc=await import('/engine-web/cc.js'),cache=new Map(),storage=new Map();
   const platform={getStorageSync:k=>storage.get(k)||'',setStorageSync:(k,v)=>storage.set(k,v),removeStorageSync:k=>storage.delete(k),createImage:()=>new Image(),createCanvas:()=>document.createElement('canvas'),onHide(){},onShow(){},getSystemInfoSync:()=>({platform:'devtools',windowWidth:390,windowHeight:844,pixelRatio:1,safeArea:{top:47}}),getMenuButtonBoundingClientRect:()=>({top:51,bottom:83,left:281,right:377}),getLaunchOptionsSync:()=>({}),request:o=>fetch(o.url).then(async r=>o.success({statusCode:r.status,data:o.responseType==='arraybuffer'?await r.arrayBuffer():await r.text()})).catch(o.fail)};
   globalThis.tt=platform;
   platform.createRewardedVideoAd=()=>{let close;return {onClose:fn=>close=fn,offClose(){},onError(){},offError(){},async show(){queueMicrotask(()=>close?.({isEnded:true}));},async load(){}};};
   function load(id,from=''){
    if(id.endsWith('/engine/cc.js'))return cc;
    if(!id.endsWith('.js'))throw Error('Mini-game only accepts JS modules: '+id);
    const pieces=(from.slice(0,from.lastIndexOf('/')+1)+id).split('/'),normalized=[];for(const p of pieces){if(p==='..')normalized.pop();else if(p!=='.'&&p)normalized.push(p);}const key=normalized.join('/');
    if(cache.has(key))return cache.get(key).exports;if(!sources[key])throw Error('Packaged module missing '+key);
    const module={exports:{}};cache.set(key,module);
    let code=sources[key];if(key==='host-state.js')code=code.replace(/https:\/\/gamecasual\.redtianfeng\.xyz\/v\d+\//g,origin+'/');
    new Function('require','module','exports','tt',code)(id=>load(id,key),module,module.exports,platform);return module.exports;
   }
   if(withoutDecoder){globalThis.TextDecoder=undefined;globalThis.TextEncoder=undefined;}
   await new (load('./bootstrap.js').RestoreBootstrap)().start();
   if(window.__restoreError)throw Error(window.__restoreError);
   if(!window.__heyihe?.uiSkin)throw Error('Packaged skin did not initialize');
   return {loadedModules:cache.size,skin:window.__heyihe.uiSkin.version,resources:window.__heyihe.resourceStats(),textDecoder:typeof globalThis.TextDecoder};
  },{sources,origin,withoutDecoder:process.argv.includes('--native-encoding')});
  if(process.argv.includes('--loading')){
   await page.waitForFunction(()=>window.__workshopLoading?.state.progress>.1&&!window.__workshopLoading.state.finished);await page.waitForTimeout(2900);
   const display=await page.evaluate(()=>window.__workshopLoading.state.display);assert.equal(display,.99);
   await page.screenshot({path:path.join(root,'validation/loading-progress-mobile.png')});console.log('PASS cosmetic progress holds at 99% while real resources are delayed');
  }
  const boot=await bootTask;
  console.log('PASS packaged CommonJS bootstrap with JS-only module resolution: '+JSON.stringify(boot));
  await page.waitForFunction(()=>window.__workshopLoading?.state.finished);assert.equal(await page.evaluate(()=>window.__workshopLoading.state.display),1);
  if(process.argv.includes('--home-fragments')){
   const preview=await page.evaluate(()=>{const h=window.__heyihe,main=h.cc.director.getScene().getComponentInChildren(h.get('mainLayer.ts').mainNode),hero=main.node.getChildByName('workshop-skin:hero');return {pieces:hero.__fragmentCount,expected:h.player.getLvlInfo(h.user.currentLevel).block,width:hero.getComponent(h.cc.UITransform).width};});
   assert.equal(preview.pieces,preview.expected);assert.equal(preview.width,500);await page.screenshot({path:path.join(root,'validation/home-fragments-mobile.png')});console.log('PASS actual home preview uses current level cuts: '+JSON.stringify(preview));
  }
  await page.waitForFunction(()=>{const h=window.__heyihe;return h?.cc.director.getScene()?.getComponentInChildren(h.get('mainLayer.ts').mainNode)?.isValid;});
  await page.evaluate(async()=>{const h=window.__heyihe;h.user.currentLevel=2;await h.player.sendStartLevel();await h.cc.director.getScene().getComponentInChildren(h.get('mainLayer.ts').mainNode).toGame();});
  await page.waitForFunction(()=>window.__heyihe.get('game.ts').game.ins?.curMap?.isValid);await page.waitForTimeout(1400);
  const layout=await page.evaluate(()=>{const h=window.__heyihe,g=h.get('game.ts').game.ins;if(g.__photoOverlay)g.__photoOverlay.active=false;const header=g.__workshopHeader;return Object.fromEntries(['level-caption','nameplate','local-timer','photo-button','energy'].map(key=>{const box=header.getChildByName('workshop-skin:'+key).getComponent(h.cc.UITransform).getBoundingBoxToWorld();return [key,{x:box.x,y:box.y,width:box.width,height:box.height}];}));});
  const top=layout['level-caption'],title=layout.nameplate,timer=layout['local-timer'];
  assert(title.y+title.height<top.y,'nameplate overlaps top row');assert(timer.y+timer.height<title.y,'timer overlaps nameplate');
  await page.screenshot({path:path.join(root,'validation/header-mobile.png')});console.log('PASS mobile safe-area header rows: '+JSON.stringify(layout));
  if(process.argv.includes('--streamer')){
   await page.evaluate(()=>window.__heyihe.get('game.ts').game.ins.onSetBtnClick());
   await page.waitForFunction(()=>{const h=window.__heyihe;return h.cc.director.getScene().getComponentInChildren(h.get('settingPanel.ts').default)?.__workshopPanel?.isValid;});
   await page.evaluate(()=>{const h=window.__heyihe,p=h.cc.director.getScene().getComponentInChildren(h.get('settingPanel.ts').default),hit=p.__workshopPanel.getChildByName('workshop-skin:streamer-unlock');for(let i=0;i<10;i++)hit.emit(h.cc.Node.EventType.TOUCH_END,{});});
   await page.waitForFunction(()=>window.__heyihe.get('main.ts').default.ins.toolNode?.getComponent(window.__heyihe.get('toolGmNode.ts').toolGmNode)?.btnParent?.getChildByName('workshop-skin:streamer-ads'));
   const result=await page.evaluate(async()=>{const h=window.__heyihe,tool=h.get('main.ts').default.ins.toolNode.getComponent(h.get('toolGmNode.ts').toolGmNode);const hit=tool.btnParent.getChildByName('workshop-skin:streamer-ads');hit.emit(h.cc.Node.EventType.TOUCH_END,{});const reward=await h.douyinAds.watchRewarded();if(!reward.streamer)throw Error('Streamer bypass was not used');hit.emit(h.cc.Node.EventType.TOUCH_END,{});return {numbering:h.player.getGmTab(),adReenabled:h.douyinAds.getAdsEnabled(),completed:reward.completed};});
   assert.equal(result.numbering,true);assert.equal(result.adReenabled,true);assert.equal(result.completed,true);console.log('PASS settings ten-tap unlock and actual streamer-tool ad switch: '+JSON.stringify(result));
  }
  if(process.argv.includes('--energy')){
   await page.evaluate(()=>window.__heyihe.get('game.ts').game.ins.hideThis());
   await page.waitForFunction(()=>{const h=window.__heyihe;return h.cc.director.getScene().getComponentInChildren(h.get('mainLayer.ts').mainNode)?.curTicket?.isValid;});
   await page.evaluate(()=>{const h=window.__heyihe;h.user.energy=0;h.cc.director.getScene().getComponentInChildren(h.get('mainLayer.ts').mainNode).curTicket.onPowerBtnClick();});
   await page.waitForFunction(()=>{const h=window.__heyihe;return h.cc.director.getScene().getComponentInChildren(h.get('getEnergyPanel.ts').default)?.__workshopEnergy?.isValid;});
   await page.waitForTimeout(500);await page.screenshot({path:path.join(root,'validation/energy-dialog-mobile.png')});
   const reward=await page.evaluate(async()=>{const h=window.__heyihe,panel=h.cc.director.getScene().getComponentInChildren(h.get('getEnergyPanel.ts').default);if(h.user.energy!==0)throw Error('Opening home reset energy');await panel.onNext();return {energy:h.user.energy,remaining:h.energy.remainingSeconds()};});
   assert.equal(reward.energy,5);assert.equal(reward.remaining,0);console.log('PASS actual packaged energy dialog and simulated completed-ad grant: '+JSON.stringify(reward));
  }
 }
 if(process.argv.includes('--gameplay')){
  await page.goto(origin+'/game.html');
  await page.waitForFunction(()=>window.__heyihe?.uiSkin||window.__restoreError,{},{timeout:60000});
  const samples=[];
  for(let i=0;i<8;i++){
   await page.waitForFunction(()=>{const h=window.__heyihe;return h?.cc.director.getScene()?.getComponentInChildren(h.get('mainLayer.ts').mainNode)?.isValid;},{},{timeout:30000});
   await page.evaluate(async(level)=>{const h=window.__heyihe;if(window.__restoreError)throw Error(window.__restoreError);h.user.currentLevel=level;const main=h.cc.director.getScene().getComponentInChildren(h.get('mainLayer.ts').mainNode);await main.toGame();},i+1);
   await page.waitForFunction(()=>window.__heyihe?.get('game.ts').game.ins?.curMap?.isValid,{},{timeout:30000});
   await page.waitForTimeout(1200);
   await page.evaluate(()=>window.__heyihe.get('game.ts').game.ins.hideThis());
   await page.waitForTimeout(900);
   samples.push(await page.evaluate(()=>{const h=window.__heyihe;return {...h.resourceStats(),gpuTextureBytes:h.cc.director.root.device.memoryStatus.textureSize};}));
  }
  assert(samples.every(s=>s.levels.entries<=s.levels.limit+s.levels.pinned));
  assert(samples.at(-1).gpuTextureBytes<=samples[3].gpuTextureBytes+8*1024*1024,'GPU texture memory keeps growing');
  fs.writeFileSync(path.join(root,'validation/resource-gameplay.json'),JSON.stringify(samples,null,2));console.log('PASS gameplay home/level switches: '+JSON.stringify(samples));
 }
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;}).finally(()=>server.close());
