// @ts-nocheck
import * as cc from 'cc';
import {createLocalEnergy,ENERGY_MAX} from '../../editor/local-energy.js';
import {showStartupLoading} from '../../editor/startup-loading.js';
import {installRetiredArtLoader} from '../../editor/retired-art-loader.js';
const { _decorator, Component, assetManager, director } = cc;
const { ccclass } = _decorator;

/** Browser adapter for behavior-preserving refactored modules and serialized scenes. */
@ccclass('RestoreBootstrap')
export class RestoreBootstrap extends Component {
  async start() {
    const loading=showStartupLoading(cc);window.__workshopLoading=loading;
    const status = document.createElement('div');
    status.id='restore-status';
    status.style.cssText='position:fixed;inset:0;z-index:1000;display:grid;place-content:center;background:#fcf9ed;color:#365878;font:18px sans-serif;white-space:pre-wrap;text-align:center';
    status.textContent='正在准备…';document.body.appendChild(status);
    try {
      const assetOrigin=location.origin+'/';
      installRetiredArtLoader(cc);
      // WeChat publishes CCON as a JSON document plus binary chunks. The web
      // downloader lacks that adapter; preserve the original data and wrap it.
      assetManager.downloader.register('.ccon',(url,options,done)=>{
        (async()=>{
          const jsonURL=url.replace(/\.ccon(?=\?|$)/,'.json');
          const response=await fetch(jsonURL);if(!response.ok)throw Error(response.status+' '+jsonURL);
          const data=await response.json();
          const chunks=await Promise.all(data.chunks.map(async(ext)=>{
            const chunkURL=jsonURL.replace(/\.json(?=\?|$)/,ext);
            const result=await fetch(chunkURL);if(!result.ok)throw Error(result.status+' '+chunkURL);
            return new Uint8Array(await result.arrayBuffer());
          }));
          return new cc.cclegacy.internal.CCON(data.document,chunks);
        })().then(value=>done(null,value),done);
      });
      const loadRuntimeScript=(file)=>new Promise((resolve,reject)=>{const script=document.createElement('script');script.src=assetOrigin+file;script.onload=resolve;script.onerror=()=>reject(Error('运行模块加载失败: '+script.src));document.head.appendChild(script);});
      const useRefactored=new URLSearchParams(location.search).get('runtime')!=='baseline';
      if(useRefactored){
        const manifest=await (await fetch(assetOrigin+'vendor/refactored/manifest.json')).json();
        await Promise.all(manifest.files.map(file=>loadRuntimeScript('vendor/refactored/'+file)));
        await loadRuntimeScript('vendor/refactored/registry.js');
      }else await loadRuntimeScript('vendor/original-definitions.js');
      const factories=new Map(),commonCache=new Map(),records=new Map();
      const resolve=(id,from='')=>id.startsWith('.')?new URL(id,from).href:id;
      const nativeRequire=(id,from='')=>{
        let key=id;
        if(id.startsWith('.')) {const parts=(from.slice(0,from.lastIndexOf('/')+1)+id).split('/'),norm=[];for(const p of parts)if(p==='..')norm.pop();else if(p!=='.')norm.push(p);key=norm.join('/');}
        if(!factories.has(key)&&factories.has(key+'.js'))key+='.js';
        if(commonCache.has(key))return commonCache.get(key).exports;
        if(!factories.has(key))throw Error('Original CommonJS dependency missing: '+key);
        const module={exports:{}};commonCache.set(key,module);factories.get(key)((p)=>nativeRequire(p,key),module,module.exports);return module.exports;
      };
      records.set('cc',{exports:cc,state:3,watchers:[]});
      const System={register:(id,deps,declare)=>{if(typeof id!=='string'){if(id.length)throw Error('Unexpected anonymous dependencies');deps(()=>{}, {meta:{url:'original-bundle'}}).execute();return;}records.set(id,{id,deps,declare,exports:{},state:0,watchers:[]});},import:async(id)=>load(id)};
      const instantiate=(id)=>{
        const rec=records.get(id);if(!rec)throw Error('Original System dependency missing: '+id);
        if(rec.state)return rec;
        rec.state=1;
        rec.declaration=rec.declare((key,value)=>{if(typeof key==='string')rec.exports[key]=value;else Object.assign(rec.exports,key);for(const fn of rec.watchers)fn(rec.exports);return value;},{id,meta:{url:id},import:(dep)=>System.import(resolve(dep,id))});
        rec.children=rec.deps.map((dep,index)=>{const child=instantiate(resolve(dep,id));const setter=rec.declaration.setters?.[index];if(setter){child.watchers.push(setter);setter(child.exports);}return child;});
        return rec;
      };
      const execute=(rec)=>{if(rec.state>=2)return rec.exports;rec.state=2;for(const child of rec.children||[])execute(child);rec.declaration?.execute();rec.state=3;return rec.exports;};
      const load=(id)=>execute(instantiate(id));
      const installDefinitions=useRefactored?window.installRefactoredDefinitions:window.installOriginalDefinitions;
      installDefinitions((id,factory)=>factories.set(id,factory),nativeRequire,System);
      for(const id of factories.keys())if(!id.startsWith('@swc/'))nativeRequire(id);
      // Native Douyin runtimes may not provide TextDecoder. The recovered
      // UTF-8 module is now registered. Run it before traversing protobuf's
      // dependency graph, rather than waiting for its incidental load order.
      const utf8Compat='chunks:///_virtual/utf8.ts';
      if(records.has(utf8Compat))load(utf8Compat);
      if(typeof globalThis.TextDecoder!=='function')throw Error('UTF-8 compatibility initialization failed');
      loading.setProgress(.12,'正在准备游戏');
      // Registration and class UUIDs are untouched. Only platform/server services are adapted.
      for(const id of [...records.keys()])if(id!=='cc')instantiate(id);
      for(const id of [...records.keys()])if(id!=='cc')load(id);
      const get=(file)=>load('chunks:///_virtual/'+file);
      const platform=get('platform.ts').platform;
      const user=get('user-data.ts').userData;
      const player=get('player-info.ts').playerInfo;
      const env=get('env.ts').env;
      const events=get('events.ts');
      const editorPlaytest=new URLSearchParams(location.search).has('customLevel')||new URLSearchParams(location.search).has('editorBridge');
      const persist=()=>{if(!editorPlaytest)localStorage.setItem('heyihe:preview-state',JSON.stringify({currentLevel:user.currentLevel,energy:user.energy,energyUpdateAt:user.energyUpdateAt,prop:user.basic.prop}));};
      const saved=editorPlaytest?null:JSON.parse(localStorage.getItem('heyihe:preview-state')||'null');
      const energy=createLocalEnergy({storage:editorPlaytest?{getItem:()=>null,setItem(){}}:localStorage,initial:{energy:saved?.energy??ENERGY_MAX,updatedAt:Number(saved?.energyUpdateAt)*1000}});
      energy.bindUser(user);
      const localSession={...(saved||{}),uid:0,userId:'local-preview',openId:'local-preview',currentLevel:saved?.currentLevel||1,energy:energy.value,energyUpdateAt:energy.updatedAt/1000,prop:saved?.prop||{},recordFlag:{guide:0},gameConfig:{maxEnergy:ENERGY_MAX,levelTime:null,levelTimeAd:null,energyRecoverTime:120},serverTime:Date.now()/1000};
      Object.assign(platform,{
        initSDK(){},isSwitchedInitd:()=>true,initTga(){},initWechatListener(){},initCommonSetting(){},
        login:async()=>({...localSession,energy:energy.value,energyUpdateAt:energy.updatedAt/1000,serverTime:Date.now()/1000}),
        getStorage:(key)=>JSON.parse(localStorage.getItem('heyihe:'+key)||'null'),
        setStorage:(key,value)=>localStorage.setItem('heyihe:'+key,JSON.stringify(value)),
        removeStorage:(key)=>localStorage.removeItem('heyihe:'+key),clearCache:async()=>{},
        getSystemData:()=>({...get('platform-const.ts').DefaultSystemInfo,windowWidth:720,windowHeight:1560,screenWidth:720,screenHeight:1560}),
        getSwitches:()=>get('platform-const.ts').DefaultSDKSwitch,canUse:()=>false,getMenuBounding:()=>new cc.Rect(0,0,0,0),
        preloadVideo:()=>false,preloadInterstitialAD(){},showInterstitialAD(){},showBanner(){},hideBanner(){},canShowBanner:()=>false,
        showLoading(){},hideLoading(){},trackEvent(){},trackUserSet(){},trackUserSetOnce(){},uploadAdEvent(){},uploadAdEvent_Addict(){},tdLogin(){},vibrate(){},PostMessage(){},SetUserCloudStorage(){},
        showModal:async(options)=>({confirm:confirm((options?.title||'')+'\n'+(options?.content||'')),cancel:false}),
        doWatchAD:async()=>{throw Error('本地预览未接入广告服务');},doShare:async()=>{throw Error('本地预览未接入分享服务');},
      });
      player.isReadLocal=true;
      player.sendStartLevel=async()=>{player.setLvl(user.currentLevel);player.setLvlData(player.getLvlInfo(user.currentLevel));persist();return true;};
      const http=get('httpMsg.ts').httpMsg;
      http.sendCompleteLevel=async(win)=>{if(win)user.currentLevel++;player.setLvl(0);player.setLvlData(player.getLvlInfo(user.currentLevel));persist();return true;};
      http.sendSetLevel=async(level)=>{user.currentLevel=level;player.setLvlData(player.getLvlInfo(level));persist();return true;};
      const timer=get('gameTime.ts').gameTime;
      if(timer){timer.prototype.update=function(){};timer.prototype.updateTime=function(){if(this.timeLabel)this.timeLabel.node.active=false;return Infinity;};}
      const ticket=get('gameTicket.ts').gameTicket;
      if(ticket){ticket.prototype.getTicketRestoreTime=()=>energy.remainingSeconds();const update=ticket.prototype.updateView;ticket.prototype.updateView=function(){update.call(this);if(this.powerTipLabel)this.powerTipLabel.string='';};}
      const loader=get('loadLayer.ts').loadLayer;
      if(loader){const onLoad=loader.prototype.onLoad;loader.prototype.onLoad=function(){const log=console.log;try{return onLoad.call(this);}finally{console.log=log;}};}
      // Keep all asset requests on the local asset server; never call game/account APIs.
      env.network.resourceURL='';
      const originalLoad=assetManager.loadBundle.bind(assetManager);
      assetManager.factory.register('bundle',(id,data,options,done)=>{
        try{let bundle=assetManager.getBundle(data.name);if(!bundle){bundle=data.name==='resources'?cc.resources:new cc.AssetManager.Bundle();data.base=data.base||id+'/';bundle.init(data);}done(null,bundle);}catch(error){done(error);}
      });
      const bundleNames=new Set(['resources','main','config','Script_bundle','start-scene','remote']);
      assetManager.loadBundle=(name,options,callback)=>{
        if(typeof options==='function'){callback=options;options={};}
        return originalLoad(bundleNames.has(name)?assetOrigin+'original/'+name:name,options||{},callback);
      };
      for(const name of ['resources','main','config','Script_bundle','remote','start-scene']) {
        status.textContent='正在准备 '+name+'…';
        const existing=assetManager.getBundle(name);if(existing)assetManager.removeBundle(existing);
        await new Promise((resolve,reject)=>assetManager.loadBundle(name,(err,bundle)=>err?reject(err):resolve(bundle)));
        loading.setProgress(.12+.45*(['resources','main','config','Script_bundle','remote','start-scene'].indexOf(name)+1)/6,'正在准备素材');
      }
      window.__heyihe={cc,get,records,platform,user,player,energy,loading,source:useRefactored?'behavior-refactored-modules':'original-published-modules',engine:'3.8.8'};
      loading.setProgress(.62,'正在准备界面');
      const editorAdapter=await import(/* @vite-ignore */ assetOrigin+'editor/game-adapter.js');
      if(await editorAdapter.install(window.__heyihe)){status.remove();return;}
      loading.setProgress(.84,'正在打开首页');
      if(new URLSearchParams(location.search).has('audit')){await this.auditBundles(status);return;}
      events.userEvent.on(()=>persist());
      const sceneBundle=assetManager.getBundle('start-scene');
      const originalScene=await new Promise((resolve,reject)=>sceneBundle.loadScene('main',(err,scene)=>err?reject(err):resolve(scene)));
      window.__heyihe.beginStartup?.(originalScene.scene);
      director.runSceneImmediate(originalScene.scene);
      status.remove();
      const note=document.createElement('div');note.id='preview-note';note.textContent='本地预览 · 原版脚本与素材 · 未接入登录/广告 · 服务端计时参数缺失，暂不计时';note.style.cssText='position:fixed;bottom:0;left:0;right:0;text-align:center;pointer-events:none;font:10px sans-serif;color:#526b81;background:#fcf9edcc;z-index:100';// Preview footer disabled.
    } catch(error) {loading.fail('加载失败，请检查网络后重试');console.error('[RestoreBootstrap]',error);status.textContent='原版资源载入失败\n'+(error?.stack||error);window.__restoreError=String(error?.stack||error);}
  }
  async auditBundles(status) {
    const tasks=[];
    for(const name of ['internal','resources','main','config','Script_bundle','start-scene','remote']){
      const bundle=assetManager.getBundle(name);if(!bundle)continue;
      bundle.config.assetInfos.forEach(info=>{if(!info.packedUuids)tasks.push({bundle:name,uuid:info.uuid,path:info.path||null,redirect:info.redirect||null});});
    }
    const results=[];
    for(const task of tasks){
      status.textContent='Bundle 全量解析验证\n'+(results.length+1)+' / '+tasks.length+'\n'+task.bundle+' / '+(task.path||task.uuid);
      try{
        const asset=await new Promise((resolve,reject)=>assetManager.loadAny({uuid:task.uuid,bundle:task.bundle},(err,value)=>err?reject(err):resolve(value)));
        const result={...task,ok:true,type:cc.js.getClassName(asset),name:asset?.name};
        if(asset instanceof cc.ImageAsset){result.width=asset.width;result.height=asset.height;if(!asset.width||!asset.height)throw Error('Decoded image has zero dimensions');}
        if(asset instanceof cc.Prefab){const node=cc.instantiate(asset);let nodes=0,components=0;const walk=n=>{nodes++;components+=n.components.length;for(const c of n.children)walk(c);};walk(node);result.nodes=nodes;result.components=components;node.destroy();}
        if(asset instanceof cc.AnimationClip){result.duration=asset.duration;result.tracks=asset.tracks.length;}
        results.push(result);
      }catch(error){results.push({...task,ok:false,error:String(error?.stack||error)});}
    }
    const report={date:new Date().toISOString(),engine:'3.8.8',mode:'Load all UUIDs; instantiate every prefab without activating gameplay; decode images and CCON animation data',total:results.length,passed:results.filter(a=>a.ok).length,failed:results.filter(a=>!a.ok).length,assets:results};
    const response=await fetch('/validation/results',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(report)});if(!response.ok)throw Error('Audit report save failed: '+response.status);
    status.textContent='Bundle 全量解析验证完成\n总计 '+report.total+'\n通过 '+report.passed+'\n失败 '+report.failed+'\n结果已保存到 validation/bundle-runtime-audit.json';
  }
}



