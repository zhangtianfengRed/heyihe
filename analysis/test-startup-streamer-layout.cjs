const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const skin=fs.readFileSync('recreation/editor/ui-skin.js','utf8'),bootstrap=fs.readFileSync('recreation/cocos-3.8.8/assets/RestoreBootstrap.ts','utf8');
(async()=>{
 const callback=skin.match(/hit\('streamer-unlock',[^\n]+async\(\)=>\{([\s\S]*?)\n  \}\);/)[1];
 let time=100000,tools=0,numberUpdates=0,caption='设置';const values=new Map(),localData={};
 // Exercise the real original methods, rather than inventing an API on a mock.
 const state=fs.readFileSync('recreation/cocos-3.8.8/native/vendor/refactored/state.js','utf8');
 const moduleSource=state.slice(state.indexOf('System.register("chunks:///_virtual/player-info.ts"'),state.indexOf('// chunks:///_virtual/prefab.ts'));
 const setter=moduleSource.match(/function _setGmTabImplementation_\([^)]*\) \{[\s\S]*?\n          \}/)[0],getter=moduleSource.match(/function _getGmTabImplementation_\([^)]*\) \{[\s\S]*?\n          \}/)[0];
 assert(moduleSource.includes('_local_38.setGmTab = _setGmTabImplementation_'));
 const player=vm.runInNewContext('(()=>{'+setter+getter+';return {setGmTab:_setGmTabImplementation_,getGmTab:_getGmTabImplementation_,isGame:true};})()', {_local_47:{setLocalData:data=>Object.assign(localData,data),getLocalData:()=>localData}});
 const context={secretTaps:0,lastSecretTap:0,Date:{now:()=>time},performance:{now:()=>time*1000},localStorage:{setItem:(k,v)=>values.set(k,v)},streamerKey:'brain:streamer-enabled',user:{basic:{prop:{}}},player,PREFIX:'workshop-skin:',cc:{Label:class{}},root:{getChildByName:()=>({getComponent:()=>({set string(v){caption=v;}})})},get:name=>name==='game.ts'?{game:{ins:{curMap:{updateLabelActive(){numberUpdates++;}}}}}:{default:{ins:{async addToolNode(){tools++;},setToolGm(){}}}}};
 vm.createContext(context);const tap=vm.runInContext('(async()=>{'+callback+'})',context);
 for(let i=0;i<9;i++){await tap();time+=350;}assert.equal(player.getGmTab(),false);
 await tap();assert.equal(player.getGmTab(),true);assert.equal(tools,1);assert.equal(numberUpdates,1);assert.equal(values.get('brain:streamer-enabled'),'1');assert.equal(caption,'主播模式已开启');
 assert(!skin.includes('gameInfo.setGmTab'));assert(skin.includes("if(localStorage.getItem(streamerKey)==='1')player.setGmTab(true)"));
 context.secretTaps=4;time+=2100;await tap();assert.equal(context.secretTaps,1);
 assert(bootstrap.indexOf('beginStartup?.(originalScene.scene)')<bootstrap.indexOf('director.runSceneImmediate(originalScene.scene)'));
 assert(skin.includes("startupCover=new cc.Node(PREFIX+'startup-cover')"));assert(skin.includes('EVENT_BEFORE_DRAW,startupFollow'));assert(skin.includes('h.finishStartup();'));
 assert(skin.includes('Math.min(inset,GAMEPLAY_LIFT)'));assert(skin.includes('bottom:this.__workshopMapBottom+game.__workshopHeaderLift'));assert(skin.includes('anchor.bottom+=lift'));
 console.log('PASS: ten taps with microsecond platform clock, permission persistence, immediate piece numbers, gap reset, Cocos cover before scene activation, coordinated header/board/control lift');
})().catch(error=>{console.error(error);process.exitCode=1;});
