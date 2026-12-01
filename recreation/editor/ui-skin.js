import {createEnergyReward} from './energy-reward.js';
import {createLoadingIndicator} from './startup-loading.js';
import {renderHomeFragments} from './home-fragments.js';
const PREFIX='workshop-skin:';
const GAMEPLAY_LIFT=32;
const taptapHomeTitle=null;
export async function installWorkshopSkin(h){
 const {cc,get,user,player}=h;
 // Home is recreated after every level; keep the persistent music source alive.
 const audioPrototype=get('AudioMgr.ts').AudioMgr.prototype;
 const originalPlayBgm=audioPrototype.playBgm;
 audioPrototype.playBgm=function(clip,volume=1){
  if(user.getSetting().bgmSound===false)return;
  const source=this._audioMuisc;
  if(source?.clip===clip){source.volume=volume;source.loop=true;if(!source.playing)source.play();return;}
  return originalPlayBgm.call(this,clip,volume);
 };
 const music=get('sound.ts').sound;
 let musicLoading=null;
 music.onBGMSwitchChange=function(){
  const manager=get('AudioMgr.ts').AudioMgr.inst;
  if(user.getSetting().bgmSound===false){manager.pauseBgm();return;}
  if(this.isHiding||this.isSharing)return;
  if(manager._audioMuisc?.clip){manager.resumeBgm();this.bgmID=1;return;}
  if(!musicLoading)musicLoading=Promise.resolve(this.playBGM()).catch(error=>console.error('[BGM]',error)).finally(()=>{musicLoading=null;});
 };
 const {createDouyinAds}=await import('./douyin-ads.js');
 const ads=createDouyinAds();h.douyinAds=ads;
 h.platform.doWatchAD=async()=>{const reward=await ads.watchRewarded();if(!reward.completed)throw Error('完整观看视频后即可领取');return true;};
 const energyReward=createEnergyReward({ads,energy:h.energy});
 let entry;
 if(!taptapHomeTitle){
  const {createDouyinEntry}=await import('./douyin-entry.js');
  entry=createDouyinEntry();h.douyinEntry=entry;
 }
 const streamerKey='brain:streamer-enabled';
 const originalGetProp=user.getPropByKey.bind(user);
 user.getPropByKey=function(key){if(key==='zhubo'&&localStorage.getItem(streamerKey)==='1')return 1;return originalGetProp(key);};
 if(localStorage.getItem(streamerKey)==='1')player.setGmTab(true);
 const assetRoot='/editor/painted-assets-20261028/';
 const metadata=await h.resources.json(assetRoot+'manifest.json'),frames=new Map(),sharedTextures=new Map();
 await Promise.all(Object.entries(metadata.assets).map(async([key,asset])=>{
  if(key==='home-title-taptap'&&!taptapHomeTitle)return;
  if(taptapHomeTitle&&['home-title-brain','desktop-icon','sidebar-icon','sidebar-guide'].includes(key))return;
  const lease=await h.resources.acquireImage(assetRoot+asset.file),image=lease.image;
  let source=image,r=asset.rect;
  if(key==='desktop-icon'||key==='sidebar-icon'){
   // Prefilter large painted icons before minification to small HUD controls.
   let width=r.width,height=r.height;
   let current=document.createElement('canvas');current.width=width;current.height=height;
   current.getContext('2d').drawImage(image,r.x,r.y,width,height,0,0,width,height);
   while(Math.max(width,height)>192){
    const next=document.createElement('canvas'),factor=Math.max(192/Math.max(width,height),.5);
    next.width=Math.round(width*factor);next.height=Math.round(height*factor);
    const context=next.getContext('2d');context.imageSmoothingEnabled=true;context.imageSmoothingQuality='high';context.drawImage(current,0,0,next.width,next.height);
    current=next;width=next.width;height=next.height;
   }
   source=current;r={x:0,y:0,width,height};
  }
  let texture=source===image?sharedTextures.get(asset.file):null;
  if(texture)lease.release();
  else{texture=new cc.Texture2D();texture.image=source===image?lease.asset:new cc.ImageAsset(source);
   texture.setFilters(cc.Texture2D.Filter.LINEAR,cc.Texture2D.Filter.LINEAR);
   if(source===image)sharedTextures.set(asset.file,texture);
  }
  const frame=new cc.SpriteFrame();frame.texture=texture;frame.packable=false;
  frame.rect=new cc.Rect(r.x,r.y,r.width,r.height);frame.originalSize=new cc.Size(r.width,r.height);frame.offset=new cc.Vec2();
  frames.set(key,frame);
  // Shared UI textures are bounded by the manifest and live for this session.
  // Downsampled icons no longer need the large source image.
  if(source!==image)lease.release();
 }));
 const color=(hex)=>new cc.Color().fromHEX(hex),blue=color('#59391f'),white=color('#fff0ce'),brown=color('#75432f');
 const find=(node,name)=>node.name===name?node:node.children.map(child=>find(child,name)).find(Boolean);
 function localLevelSeconds(timer){
  if(timer.__localDuration)return timer.__localDuration;
  const game=get('game.ts').game.ins;
  const count=game?.curMap?.curTime===timer?game.curMap.currentPieceCount:0;
  // Lock the initial count, never the decreasing number of remaining groups.
  if(count>0){timer.__localDuration=Math.max(180,Math.ceil((90+count*18)/30)*30);return timer.__localDuration;}
  const configured=Number(player.getLvlInfo(user.currentLevel)?.block)||6;
  return Math.max(180,Math.ceil((90+configured*18)/30)*30);
 }
 const Timer=get('gameTime.ts').gameTime.prototype;
 const gameInfo=get('gameInfo.ts').gameInfo;
 Timer.updateTime=function(){
  if(this.timeLabel){this.timeLabel.enabled=false;this.timeLabel.node.active=true;}
  return Math.max(0,localLevelSeconds(this)+(this.bonusTime||0)-(player.curTime||0));
 };
 Timer.update=function(dt){
  if(!this.isRunning||this.isStopped||gameInfo.isEnd||document.hidden)return;
  const game=get('game.ts').game.ins;
  if(!game?.curMap||game.curMap.curTime!==this||game.__photoOverlay?.active)return;
  this.curTime=(this.curTime||0)+Math.min(dt,.25);
  if(this.curTime>=1){const elapsed=Math.floor(this.curTime);this.curTime-=elapsed;player.curTime=(player.curTime||0)+elapsed;}
  if(this.updateTime()<=0){this.pauseTime();showLocalTimeout(game,this);}
 };
 function showLocalTimeout(game,timer){
  if(game.__localTimeout?.isValid)return;
  const map=game.curMap;map.setInputBlocked(true);
  const overlay=new cc.Node(PREFIX+'timeout');overlay.layer=game.node.layer;game.node.addChild(overlay);game.__localTimeout=overlay;
  overlay.addComponent(cc.UITransform).setContentSize(720,1560);overlay.addComponent(cc.BlockInputEvents);
  const shade=overlay.addComponent(cc.Graphics);shade.fillColor=new cc.Color(35,23,14,155);shade.rect(-360,-780,720,1560);shade.fill();
  const width=600,r=metadata.assets['hint-panel'].rect,height=width*r.height/r.width;
  const card=sprite(overlay,'timeout-card','dialog-panel',width,height);
  const at=(x,y)=>[(x-.5)*width,(.5-y)*height];
  label(card,'timeout-title','修复未完成',width*.65,65,...at(.5,.063),37,white);
  sprite(card,'timeout-diagram','timeout-diagram',350,240,...at(.5,.36));
  label(card,'timeout-heading','时间到啦',width*.72,62,...at(.5,.56),41,blue);
  label(card,'timeout-copy','还差一点，再给自己一点时间吧！',width*.86,48,...at(.5,.63),24,blue);
  const retry=sprite(card,'timeout-retry-art','dialog-retry',246,100,...at(.27,.77));
  sprite(retry,'retry-icon','dialog-retry-icon',55,55,-77,0);
  label(retry,'retry-text','再试一次',164,46,26,12,28,white);
  label(retry,'retry-cost','−1 ♥',130,24,26,-24,17,white);
  const more=sprite(card,'timeout-more-art','dialog-reward',246,100,...at(.73,.77));
  sprite(more,'video-icon','dialog-video',58,41,-78,0);
  label(card,'timeout-continue','继续修复',164,46,...at(.73,.77).map((v,i)=>v+(i===0?26:12)),28,white);
  label(more,'more-time','+60秒',130,24,26,-24,17,white);
  label(card,'timeout-home','返回首页',width*.44,48,...at(.5,.91),28,blue);
  sprite(card,'timeout-close-art','dialog-close',88,88,...at(.928,.097));
  animateDialog(overlay,card);
  let busy=false;
  const dismiss=()=>new Promise(resolve=>animateDialog(overlay,card,true,()=>{overlay.destroy();game.__localTimeout=null;resolve();}));
  const hit=(name,x,y,w,h,action)=>{const node=new cc.Node(PREFIX+name);node.layer=card.layer;card.addChild(node);node.addComponent(cc.UITransform).setContentSize(width*w,height*h);node.setPosition(...at(x,y));node.addComponent(cc.Button);node.on(cc.Node.EventType.TOUCH_END,async event=>{event.propagationStopped=true;if(busy)return;busy=true;try{await action();}finally{busy=false;}});};
  hit('continue',.73,.77,.41,.15,async()=>{
   const caption=card.getChildByName(PREFIX+'timeout-continue').getComponent(cc.Label);
   const message=card.getChildByName(PREFIX+'timeout-copy').getComponent(cc.Label);
   caption.string='正在加载';
   try{const result=await ads.watchRewarded();if(!overlay.isValid)return;
    if(result.completed){await dismiss();map.setInputBlocked(false);timer.addTime(60);}
    else message.string='完整观看视频后即可继续修复';
   }catch(error){if(overlay.isValid)message.string=error.message||'视频暂时无法播放，请稍后重试';}
   finally{if(overlay.isValid)caption.string='继续修复';}
  });
  hit('retry',.27,.77,.41,.15,async()=>{
   if(user.energy<=0){card.getChildByName(PREFIX+'timeout-copy').getComponent(cc.Label).string='体力不足，可以继续修复或返回首页';return;}
   user.energy--;await player.sendStartLevel();await dismiss();map.setInputBlocked(false);await game.resetLevel();
  });
  const home=async()=>{await dismiss();game.hideThis();};
  hit('home',.5,.91,.5,.065,home);
  hit('close',.928,.097,.15,.13,home);
 }
 const TimerBar=cc._decorator.ccclass('WorkshopLocalTimerBar')(class extends cc.Component{
  update(){
   const timer=this.game.curMap?.curTime;if(!timer)return;
   const remaining=timer.updateTime(),fraction=Math.min(1,remaining/(localLevelSeconds(timer)+(timer.bonusTime||0)));
   this.caption.string=String(Math.floor(remaining/60)).padStart(2,'0')+':'+String(Math.floor(remaining%60)).padStart(2,'0');
   const second=Math.ceil(remaining);if(this.last===second&&this.lastTimer===timer)return;this.last=second;this.lastTimer=timer;
   const g=this.graphics;g.clear();g.fillColor=color('#805332');g.roundRect(-270,-20,540,40,12);g.fill();
   g.fillColor=color('#eee0be');g.roundRect(-265,-15,530,30,9);g.fill();
   if(fraction>0){g.fillColor=color(remaining<=30?'#c97445':'#8b9d68');g.roundRect(-261,-11,Math.max(4,522*fraction),22,Math.min(7,522*fraction/2));g.fill();}
  }
 });
 const widget=(node,properties)=>{const w=node.getComponent(cc.Widget)||node.addComponent(cc.Widget);Object.assign(w,properties);w.updateAlignment();return w;};
 const full=node=>widget(node,{isAlignTop:true,isAlignBottom:true,isAlignLeft:true,isAlignRight:true,top:0,bottom:0,left:0,right:0});
 function sprite(parent,name,key,width,height,x=0,y=0){
  const node=new cc.Node(PREFIX+name);node.layer=parent.layer;parent.addChild(node);const view=node.addComponent(cc.UITransform);view.setContentSize(width,height);view.setAnchorPoint(.5,.5);node.setPosition(x,y);
  const image=node.addComponent(cc.Sprite);image.sizeMode=cc.Sprite.SizeMode.CUSTOM;image.spriteFrame=frames.get(key);view.setContentSize(width,height);return node;
 }
 function paint(node,key){
  const ui=node.getComponent(cc.UITransform),width=ui.width,height=ui.height;const image=node.getComponent(cc.Sprite)||node.addComponent(cc.Sprite);image.sizeMode=cc.Sprite.SizeMode.CUSTOM;image.type=cc.Sprite.Type.SIMPLE;image.spriteFrame=frames.get(key);image.color=cc.Color.WHITE;ui.setContentSize(width,height);
  const button=node.getComponent(cc.Button);if(button){button.transition=cc.Button.Transition.SCALE;button.zoomScale=1.04;button.duration=.1;}
  if(key==='settings-button'||key==='hint-button'||key==='reference-button'){
   // Keep the prefab's touch rectangle; fit only the visible artwork.
   image.enabled=false;
   const rect=metadata.assets[key].rect,scale=Math.min(width/rect.width,height/rect.height);
   const visual=node.getChildByName(PREFIX+'button-art')||sprite(node,'button-art',key,rect.width*scale,rect.height*scale);
   visual.getComponent(cc.UITransform).setContentSize(rect.width*scale,rect.height*scale);
  }
  return image;
 }
 function label(parent,name,text,width,height,x,y,size=28,tint=white){
  const node=new cc.Node(PREFIX+name);node.layer=parent.layer;parent.addChild(node);const ui=node.addComponent(cc.UITransform);ui.setContentSize(width,height);node.setPosition(x,y);const value=node.addComponent(cc.Label);value.useSystemFont=true;value.fontFamily='Microsoft YaHei';value.fontSize=size;value.lineHeight=size*1.25;value.isBold=true;value.color=tint;value.horizontalAlign=cc.Label.HorizontalAlign.CENTER;value.verticalAlign=cc.Label.VerticalAlign.CENTER;value.overflow=cc.Label.Overflow.SHRINK;value.enableWrapText=false;value.string=text;return value;
 }
 function conceal(node){if(!node)return;node.active=false;}
 function oldChildren(node){for(const child of node.children)if(!child.name.startsWith(PREFIX))child.active=false;}
 const FollowEnergy=cc._decorator.ccclass('WorkshopSkinEnergy')(class extends cc.Component{
  update(){if(this.value)this.value.string=String(user.energy??0)+'/'+String(user.basic?.gameConfig?.maxEnergy??15);if(this.recovery){const seconds=h.energy?.remainingSeconds()||0;this.recovery.string=seconds?'恢复 '+String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0'):'';}}
 });
 const FollowLevel=cc._decorator.ccclass('WorkshopSkinLevel')(class extends cc.Component{
  update(){if(this.value&&this.source){this.value.string='第 '+this.source.string+' 关';this.source.node.parent.active=false;}}
 });
 const FollowTitle=cc._decorator.ccclass('WorkshopArtifactTitle')(class extends cc.Component{
  update(){if(this.source?.isValid&&this.value)this.value.string=this.source.string;}
 });
 const FollowHintCount=cc._decorator.ccclass('WorkshopHintCount')(class extends cc.Component{
  update(){
   const count=Math.max(0,Math.floor(Number(gameInfo.getTipNum())||0));
   if(this.last===count)return;this.last=count;
   this.badge.active=count>0;
   this.value.string=count>99?'99+':String(count);
  }
 });
 function energy(parent,click){
  const node=sprite(parent,'energy','energy-badge',200,68);widget(node,{isAlignTop:true,isAlignRight:true,top:24,right:16});
  const text=label(node,'energy-value','',118,54,30,0,32,white),follow=node.addComponent(FollowEnergy);follow.value=text;follow.recovery=label(node,'energy-recovery','',220,28,0,-49,18,blue);
  if(click){const button=node.addComponent(cc.Button);button.transition=cc.Button.Transition.SCALE;button.zoomScale=1.03;node.on(cc.Node.EventType.TOUCH_END,click);}
  return node;
 }
 const snapshots=[];
 const Guide=get('gameGuide.ts').gameGuide.prototype,beginGuide=Guide.startHandGuide,oldTipOffset=Guide.getHandTipOffset;
 Guide.startHandGuide=function(...args){
  const hand=this.handNode?.children[0];
  if(hand&&!hand.__restorerGlove){
   const r=metadata.assets['tutorial-hand'].rect;
   paint(hand,'tutorial-hand');hand.getComponent(cc.UITransform).setContentSize(170,170*r.height/r.width);hand.angle=0;hand.__restorerGlove=true;
   this.tipLabel.useSystemFont=true;this.tipLabel.fontFamily='Microsoft YaHei';this.tipLabel.isBold=true;this.tipLabel.color=blue;
  }
  return beginGuide.apply(this,args);
 };
 Guide.getHandTipOffset=function(){
  const hand=this.handNode?.children[0];if(!hand?.__restorerGlove)return oldTipOffset.call(this);
  const ui=hand.getComponent(cc.UITransform);
  return new cc.Vec3(hand.position.x+ui.width*(.035-ui.anchorPoint.x)*hand.scale.x,hand.position.y+ui.height*(.975-ui.anchorPoint.y)*hand.scale.y,0);
 };
 // Fine warm edges and a short, texture-independent contact shadow.
 const canvas=document.createElement('canvas');canvas.width=canvas.height=2;
 const brush=canvas.getContext('2d');brush.fillStyle='#fff';brush.fillRect(0,0,2,2);
 const shadowTexture=new cc.Texture2D();shadowTexture.image=new cc.ImageAsset(canvas);
 const shadowFrame=new cc.SpriteFrame();shadowFrame.texture=shadowTexture;shadowFrame.packable=false;
 const Item=get('gameItem.ts').gameItem.prototype,applyPiece=Item.applySourceSprite;
 Item.applySourceSprite=function(...args){
  this.innerStrokeDir=2;this.innerStrokeColor=new cc.Color(151,121,85,185);this.shadowColor=new cc.Color(112,88,59,95);this.shadowOff=new cc.Vec2(2,-3);
  const result=applyPiece.apply(this,args);
  if(result){this.shadowSprite.spriteFrame=shadowFrame;this.shadowSprite.setInnerStroke(0,cc.Color.TRANSPARENT);}
  return result;
 };
 h.uiSkin={version:metadata.version,assets:[...frames.keys()],snapshots,layout(map){const ui=map.mapNode.getComponent(cc.UITransform),name=map.nameLabel.node.getComponent(cc.UITransform),w=map.mapNode.getComponent(cc.Widget);return {map:{width:ui.width,height:ui.height,x:map.mapNode.position.x,y:map.mapNode.position.y,top:w?.top,bottom:w?.bottom},name:{width:name.width,height:name.height,x:map.nameLabel.node.position.x,y:map.nameLabel.node.position.y},pieces:map.currentPieceCount};}};
 function skinMain(main){
  if(main.node.getChildByName(PREFIX+'hero'))return;
  const background=main.node.getChildByName('bg0');if(background){paint(background,'game-background');for(const child of background.children)child.active=false;}
  const homeMat=sprite(main.node,'home-display-mat','home-repair-board',710,710,0,-15);
  homeMat.setSiblingIndex(background?background.getSiblingIndex()+1:0);
  const decorations=[[-23,359,155,140,-13],[87,427,120,78,18],[595,1134,142,142,16],[12,1188,125,118,-18],[-30,1101,109,95,22],[645,453,89,95,-16],[617,1251,71,76,32],[85,1170,56,52,-21],[609,368,96,94,14],[554,418,111,104,-28],[4,476,100,114,-32],[57,486,87,87,23]];
  decorations.forEach(([x,y,w,h,angle],i)=>{if([5,8,9].includes(i))return;const prop=sprite(main.node,'decoration-'+i,'home-prop-'+i,w,h,x+w/2-360,780-y-h/2);prop.angle=-angle;prop.setSiblingIndex(homeMat.getSiblingIndex()+1);});
  const logo=main.node.getChildByName('logo');
  if(logo){
   const ui=logo.getComponent(cc.UITransform);
   paint(logo,taptapHomeTitle?'home-title-taptap':'home-title-brain');
   ui.setContentSize(584,217);logo.setPosition(0,499.5);
  }
  const hero=sprite(main.node,'hero','work-mat',620,620,0,-25);hero.getComponent(cc.Sprite).spriteFrame=null;
  const heroButton=hero.addComponent(cc.Button);heroButton.transition=cc.Button.Transition.SCALE;heroButton.zoomScale=1.03;
  hero.on(cc.Node.EventType.TOUCH_END,event=>{event.propagationStopped=true;if(cc.isValid(main.node,true)&&hero.getComponent(cc.Sprite).spriteFrame)main.goGame();});
  main.iconNode=hero;
  const previewLevel=player.getLvlInfo(user.currentLevel);
  main.__workshopHeroReady=Promise.resolve(h.ensureLevelAssets(user.currentLevel)).then(()=>h.resources.acquireImage(previewLevel.image)).then(lease=>{
   if(!hero.isValid){lease.release();return;}
   const preview=lease.image;
   try{
   const outlined=document.createElement('canvas'),pieces=h.editor.preview(previewLevel);
   renderHomeFragments(outlined,preview,previewLevel,pieces);
   hero.__fragmentCount=pieces.length;
   const tex=new cc.Texture2D(),imageAsset=new cc.ImageAsset(outlined);tex.image=imageAsset;const sf=new cc.SpriteFrame();sf.texture=tex;sf.packable=false;
   hero.once(cc.Node.EventType.NODE_DESTROYED,()=>{sf.destroy();tex.destroy();imageAsset.destroy();outlined.width=outlined.height=0;});
   const renderer=hero.getComponent(cc.Sprite),ui=hero.getComponent(cc.UITransform);renderer.sizeMode=cc.Sprite.SizeMode.CUSTOM;renderer.spriteFrame=sf;
   ui.setContentSize(500,500);
   }finally{lease.release();}
  }).catch(error=>{console.error(error);h.loading?.fail('器物加载失败，请检查网络后重试');});
  const start=main.node.getChildByName('gameBtn');if(start){oldChildren(start);paint(start,'start-button');const r=metadata.assets['start-button'].rect;start.getComponent(cc.UITransform).setContentSize(500,500*r.height/r.width);start.setPosition(0,-630);label(start,'start-caption','开始修复',330,68,52,0,42);start.setSiblingIndex(main.node.children.length-1);}
  const setting=find(main.node,'settingBtn');if(setting)paint(setting,'settings-button');
  const safe=main.node.getChildByName('safeArea')||main.node;energy(safe,()=>{if(user.energy<=0)main.curTicket?.onPowerBtnClick();});
  main.__workshopSkin=true;
  if(!entry){
   conceal(main.sidebarBtn);
   return;
  }
  const entryButton=(name,text,key,y,action)=>{
   const node=sprite(main.node,name,key,92,92,297,y);
   const caption=label(node,name+'-label',text,124,34,0,-58,22,white);
   const outline=caption.node.addComponent(cc.LabelOutline);outline.color=blue;outline.width=2;
   node.addComponent(cc.Button);
   let busy=false;node.on(cc.Node.EventType.TOUCH_END,async event=>{event.propagationStopped=true;if(busy)return;busy=true;try{await action();}catch(error){get('toast.ts').showToast(error.message);}finally{busy=false;}});return node;
  };
  const desktop=entryButton('desktop-entry','添加桌面','desktop-icon',410,()=>entry.addDesktop());
  const sidebar=entryButton('sidebar-entry','侧边栏','sidebar-icon',265,()=>showSidebarGuide(main));
  const homeNode=main.node;
  let unsubscribe=()=>{};
  unsubscribe=entry.subscribe(state=>{if(!cc.isValid(homeNode,true)){unsubscribe();return;}if(desktop.isValid)desktop.active=state.desktopSupported&&!state.desktopAdded;if(sidebar.isValid)sidebar.active=state.sidebarSupported&&!state.sidebarDone;});
  homeNode.once(cc.Node.EventType.NODE_DESTROYED,()=>unsubscribe());
  entry.refresh();
 }
 function showSidebarGuide(main){
  if(main.__sidebarGuide?.isValid)return;
  const root=new cc.Node(PREFIX+'sidebar-overlay');root.layer=main.node.layer;main.node.addChild(root);main.__sidebarGuide=root;
  root.addComponent(cc.UITransform).setContentSize(720,1560);root.addComponent(cc.BlockInputEvents);
  const shade=root.addComponent(cc.Graphics);shade.fillColor=new cc.Color(30,20,10,165);shade.rect(-360,-780,720,1560);shade.fill();
  const r=metadata.assets['sidebar-guide'].rect,w=640,height=w*r.height/r.width;
  const card=sprite(root,'sidebar-guide','sidebar-guide',w,height);
  const message=label(card,'sidebar-error','',570,48,0,-height*.46,22,blue);
  const close=()=>{root.destroy();main.__sidebarGuide=null;};
  const hit=(name,x,y,width,h,action)=>{const n=new cc.Node(PREFIX+name);n.layer=root.layer;card.addChild(n);n.addComponent(cc.UITransform).setContentSize(width,h);n.setPosition((x-.5)*w,(.5-y)*height);n.addComponent(cc.Button);n.on(cc.Node.EventType.TOUCH_END,action);};
  hit('sidebar-close',.92,.085,85,85,close);
  let busy=false;hit('sidebar-go',.5,.82,w*.55,height*.12,async()=>{if(busy)return;busy=true;try{await entry.goSidebar();close();}catch(error){message.string=error.message;}finally{busy=false;}});
 }
 const Main=get('mainLayer.ts').mainNode.prototype,mainStart=Main.start,loadTicket=Main.loadFunGameTicket;
 const Tools=get('toolGmNode.ts').toolGmNode.prototype,toolsInit=Tools.init,toolsUpdate=Tools.updatePosLabel;
 function streamerAdSwitch(tool){
  if(typeof ads.setAdsEnabled!=='function')return;
  if(localStorage.getItem(streamerKey)!=='1')return;
  let node=tool.btnParent.getChildByName(PREFIX+'streamer-ads');
  if(!node){
   node=new cc.Node(PREFIX+'streamer-ads');node.layer=tool.btnParent.layer;tool.btnParent.addChild(node);node.addComponent(cc.UITransform).setContentSize(150,54);
   const g=node.addComponent(cc.Graphics);g.fillColor=color('#ebd4aa');g.roundRect(-75,-27,150,54,8);g.fill();
   label(node,'streamer-ads-caption','',144,48,0,0,23,blue);node.addComponent(cc.Button);
   if(!tool.btnParent.getComponent(cc.Layout)){const others=tool.btnParent.children.filter(n=>n!==node);node.setPosition(others[0]?.position.x||0,Math.min(0,...others.map(n=>n.position.y))-62);}
   node.on(cc.Node.EventType.TOUCH_END,event=>{event.propagationStopped=true;ads.setAdsEnabled(!ads.getAdsEnabled());streamerAdSwitch(tool);});
  }
  node.getChildByName(PREFIX+'streamer-ads-caption').getComponent(cc.Label).string=ads.getAdsEnabled()?'广告：开启':'广告：关闭';
 }
 Tools.init=function(...args){const result=toolsInit.apply(this,args);streamerAdSwitch(this);return result;};
 Tools.updatePosLabel=function(...args){const result=toolsUpdate.apply(this,args);streamerAdSwitch(this);return result;};
 // A Cocos cover also works in mini-games, where the DOM cover is a no-op.
 let startupCover=null,startupFollow=null;
 h.beginStartup=scene=>{
  const canvas=scene.getComponentInChildren(cc.Canvas)?.node;if(!canvas)return;
  startupCover=new cc.Node(PREFIX+'startup-cover');startupCover.layer=canvas.layer;canvas.addChild(startupCover);
  startupCover.addComponent(cc.UITransform);startupCover.addComponent(cc.BlockInputEvents);
  const art=startupCover.addComponent(cc.Sprite);art.spriteFrame=frames.get('game-background');art.sizeMode=cc.Sprite.SizeMode.CUSTOM;
  if(h.loading)createLoadingIndicator(cc,startupCover,h.loading);
  startupFollow=()=>{if(!startupCover?.isValid)return;const ui=canvas.getComponent(cc.UITransform),view=startupCover.getComponent(cc.UITransform);const r=metadata.assets['game-background'].rect,scale=Math.max(ui.width/r.width,ui.height/r.height);view.setContentSize(r.width*scale,r.height*scale);startupCover.setPosition(0,0);startupCover.setSiblingIndex(canvas.children.length-1);};
  startupFollow();cc.director.on(cc.Director.EVENT_BEFORE_DRAW,startupFollow);
 };
 h.finishStartup=async()=>{if(h.loading){h.loading.setProgress(1,'准备完成');await h.loading.waitForComplete();}if(startupFollow)cc.director.off(cc.Director.EVENT_BEFORE_DRAW,startupFollow);startupCover?.destroy();startupCover=null;startupFollow=null;};
 Main.checkSidebar=function(){};
 Main.sidebar=function(){if(entry)showSidebarGuide(this);};
 Main.start=function(...args){player.setLvl(0);skinMain(this);const result=mainStart.apply(this,args);h.loading?.setProgress(.94,'正在准备器物');Promise.resolve(this.__workshopHeroReady).then(()=>{if(h.loading?.state.failed)return;cc.director.once(cc.Director.EVENT_AFTER_DRAW,()=>cc.director.once(cc.Director.EVENT_AFTER_DRAW,async()=>{await h.finishStartup();document.getElementById('startup-cover')?.remove();}));});return result;};
 Main.loadFunGameTicket=async function(...args){const result=await loadTicket.apply(this,args);if(this.curTicket?.node?.isValid){const opacity=this.curTicket.node.getComponent(cc.UIOpacity)||this.curTicket.node.addComponent(cc.UIOpacity);opacity.opacity=0;for(const button of this.curTicket.node.getComponentsInChildren(cc.Button))button.interactable=false;}return result;};
 function animateDialog(overlay,card,closing=false,done){
  const opacity=overlay.getComponent(cc.UIOpacity)||overlay.addComponent(cc.UIOpacity);
  cc.Tween.stopAllByTarget(card);cc.Tween.stopAllByTarget(opacity);
  if(closing){
   cc.tween(opacity).to(.14,{opacity:0},{easing:'quadIn'}).start();
   cc.tween(card).to(.14,{scale:new cc.Vec3(.90,.90,1)},{easing:'quadIn'}).call(()=>{if(done)done();}).start();
  }else{
   opacity.opacity=0;card.setScale(.86,.86,1);
   cc.tween(opacity).to(.16,{opacity:255},{easing:'quadOut'}).start();
   cc.tween(card).to(.24,{scale:new cc.Vec3(1,1,1)},{easing:'backOut'}).start();
  }
 }
 function showArtifactPhoto(game,afterClose){
  const map=game.curMap;if(!map?.node?.isValid||!map.iconSprite?.spriteFrame)return;
  if(game.__photoOverlay?.isValid){if(game.__photoOverlay.active)return;game.__photoOverlay.destroy();}
  const wasBlocked=map.isInputBlocked,wasGuiding=map.guide?.isGuideActive&&!map.guide?.hasMerged;
  map.setInputBlocked(true);if(wasGuiding)map.guide.stopHandGuide();
  const overlay=new cc.Node(PREFIX+'photo-overlay');overlay.layer=game.node.layer;game.node.addChild(overlay);overlay.addComponent(cc.UITransform);full(overlay);
  game.__photoOverlay=overlay;
  const ui=overlay.getComponent(cc.UITransform),shade=overlay.addComponent(cc.Graphics);
  shade.fillColor=new cc.Color(27,20,12,155);shade.rect(-ui.width/2,-ui.height/2,ui.width,ui.height);shade.fill();
  overlay.addComponent(cc.BlockInputEvents);
  const rect=metadata.assets['photo-panel'].rect,width=Math.min(600,ui.width*.84),height=width*rect.height/rect.width;
  const card=sprite(overlay,'photo-card','photo-panel',width,height);
  label(card,'photo-title','完整器物',width*.64,64,0,height*.436,39,white);
  const image=sprite(card,'photo-artifact','work-mat',1,1,0,height*.015),renderer=image.getComponent(cc.Sprite);
  renderer.spriteFrame=map.iconSprite.spriteFrame;renderer.sizeMode=cc.Sprite.SizeMode.CUSTOM;
  const source=map.iconSprite.node.getComponent(cc.UITransform),ratio=source.width/source.height;
  const imageHeight=Math.min(height*.58,width*.70/ratio);image.getComponent(cc.UITransform).setContentSize(imageHeight*ratio,imageHeight);
  label(card,'photo-name',map.nameLabel.string,width*.70,48,0,-height*.373,25,blue);
  animateDialog(overlay,card);
  let closed=false;
  overlay.on(cc.Node.EventType.TOUCH_START,event=>{event.propagationStopped=true;});
  overlay.on(cc.Node.EventType.TOUCH_END,event=>{
   event.propagationStopped=true;if(closed)return;closed=true;
   // Restore interaction on the next frame, preventing the closing tap from dragging a shard.
   animateDialog(overlay,card,true,()=>{overlay.active=false;game.scheduleOnce(()=>{if(!map.node?.isValid||game.curMap!==map)return;map.setInputBlocked(wasBlocked);if(afterClose)afterClose();else if(wasGuiding)map.guide.startHandGuide();},0);});
  });
 }
 function skinGame(game){
  if(game.__workshopSkin)return;
  const background=game.node.getChildByName('bg');if(background){paint(background,'game-background');for(const child of background.children)child.active=false;}
  // All header rows share the game canvas coordinate system. The painted
  // nameplate is a separate Sprite, never part of the wood background.
  const safe=new cc.Node(PREFIX+'game-header');safe.layer=game.node.layer;game.node.addChild(safe);safe.addComponent(cc.UITransform);full(safe);game.__workshopHeader=safe;
  let inset=0;
  const platform=globalThis.tt;
  if(platform?.getSystemInfoSync){const system=platform.getSystemInfoSync(),menu=platform.getMenuButtonBoundingClientRect?.();const pixels=Math.max(system.safeArea?.top||0,menu?.bottom||0);inset=(pixels+(pixels?8:0))*cc.view.getVisibleSize().height/(system.windowHeight||cc.view.getVisibleSize().height);}
  // Move the header and board together by 32 design units, stopping below
  // the capsule rather than accumulating another large safe-area gap.
  const lift=Math.min(inset,GAMEPLAY_LIFT);inset-=lift;game.__workshopHeaderInset=inset;game.__workshopHeaderLift=lift;
  const settings=find(game.node,'closebtn');if(settings)paint(settings,'settings-button');
  if(settings){settings.setParent(safe);settings.setScale(1,1,1);settings.getComponent(cc.UITransform).setContentSize(78,78);widget(settings,{isAlignBottom:false,isAlignRight:false,isAlignHorizontalCenter:false,isAlignVerticalCenter:false,isAlignLeft:true,isAlignTop:true,left:28,top:inset+24});}
  const button=game.node.getChildByName('tipBtn');if(button){
   const anchor=button.getComponent(cc.Widget);if(anchor?.isAlignBottom){anchor.bottom+=lift;anchor.updateAlignment();}else button.setPosition(button.position.x,button.position.y+lift,button.position.z);
   paint(button,'hint-button');oldChildren(button);label(button,'hint-caption','提示',112,68,35,0,37);
   const size=button.getComponent(cc.UITransform),badge=new cc.Node(PREFIX+'hint-count');badge.layer=button.layer;button.addChild(badge);
   badge.addComponent(cc.UITransform).setContentSize(62,48);badge.setPosition(size.width*.43,size.height*.36);
   const art=badge.addComponent(cc.Graphics);art.fillColor=color('#fff0ce');art.roundRect(-31,-24,62,48,24);art.fill();art.fillColor=color('#d8553e');art.roundRect(-27,-20,54,40,20);art.fill();
   const value=label(badge,'hint-count-value','',54,40,0,1,26,white);
   const follow=button.addComponent(FollowHintCount);follow.badge=badge;follow.value=value;follow.update();
  }
  const badge=energy(safe);widget(badge,{isAlignTop:true,isAlignRight:true,top:inset+29,right:20});
  const photo=new cc.Node(PREFIX+'photo-button');photo.layer=safe.layer;safe.addChild(photo);photo.addComponent(cc.UITransform).setContentSize(78,78);
  widget(photo,{isAlignLeft:true,isAlignTop:true,left:124,top:inset+24});
  paint(photo,'photo-button');
  photo.addComponent(cc.Button);photo.on(cc.Node.EventType.TOUCH_END,event=>{event.propagationStopped=true;showArtifactPhoto(game);});
  // Keep the original level label as the game logic's source, and display it
  // in the same typeface as the name and buttons, centered above the title.
  game.lvlLabel.node.parent.active=false;
  for(const old of game.lvlLabel.node.parent.children){const text=old.getComponent(cc.Label);if(text)text.enabled=false;const art=old.getComponent(cc.Sprite);if(art)art.enabled=false;}
  const level=label(safe,'level-caption','',240,44,0,0,27,blue);
  level.node.getComponent(cc.UITransform).setContentSize(200,44);
  widget(level.node,{isAlignTop:true,isAlignHorizontalCenter:true,top:inset+41,horizontalCenter:0});
  const follow=level.node.addComponent(FollowLevel);follow.value=level;follow.source=game.lvlLabel;
  const timerNode=new cc.Node(PREFIX+'local-timer');timerNode.layer=safe.layer;safe.addChild(timerNode);timerNode.addComponent(cc.UITransform).setContentSize(540,40);
  widget(timerNode,{isAlignTop:true,isAlignHorizontalCenter:true,top:inset+222,horizontalCenter:0});
  const timerBar=timerNode.addComponent(TimerBar);timerBar.game=game;timerBar.graphics=timerNode.addComponent(cc.Graphics);
  timerBar.caption=label(timerNode,'time-left','',150,38,0,0,24,blue);
  const reference=new cc.Node(PREFIX+'reference-toggle');reference.layer=safe.layer;safe.addChild(reference);reference.addComponent(cc.UITransform).setContentSize(240,108);
  reference.active=false;game.__referenceButton=reference;
  widget(reference,{isAlignBottom:true,isAlignLeft:true,bottom:42,left:80});paint(reference,'reference-button');
  if(button){button.setParent(safe);button.setScale(1,1,1);button.getComponent(cc.UITransform).setContentSize(240,108);paint(button,'hint-button');widget(button,{isAlignHorizontalCenter:false,isAlignLeft:false,isAlignTop:false,isAlignBottom:true,isAlignRight:true,bottom:42,right:80});const count=button.getChildByName(PREFIX+'hint-count');if(count)count.setPosition(103,39);}
  const referenceCaption=label(reference,'reference-caption','底图',112,68,35,0,37,white);
  const referenceBadge=new cc.Node(PREFIX+'reference-count');referenceBadge.layer=reference.layer;reference.addChild(referenceBadge);referenceBadge.addComponent(cc.UITransform).setContentSize(62,48);referenceBadge.setPosition(103,39);
  const badgeArt=referenceBadge.addComponent(cc.Graphics);badgeArt.fillColor=color('#fff0ce');badgeArt.roundRect(-31,-24,62,48,24);badgeArt.fill();badgeArt.fillColor=color('#d8553e');badgeArt.roundRect(-27,-20,54,40,20);badgeArt.fill();
  const referenceCount=label(referenceBadge,'reference-count-value','',54,40,0,1,26,white);
  const paintCountBadge=node=>{
   if(!node)return;node.getComponent(cc.UITransform).setContentSize(48,48);const art=node.getComponent(cc.Graphics);art.clear();
   const ring=(radius,hex)=>{art.fillColor=color(hex);for(let i=0;i<16;i++){const angle=i*Math.PI/8,r=radius*(i%3===0?.96:1),x=Math.cos(angle)*r,y=Math.sin(angle)*r;if(i===0)art.moveTo(x,y);else art.lineTo(x,y);}art.close();art.fill();};
   ring(26,'#854326');ring(24,'#fff0ce');ring(20,'#cf5136');
  };
  paintCountBadge(referenceBadge);if(button)paintCountBadge(button.getChildByName(PREFIX+'hint-count'));
  const freeReferences=()=>Math.max(0,Math.floor(Number(localStorage.getItem('brain:reference-free-count')??3)||0));
  const refreshReference=()=>{const unlocked=!!game.curMap?.__referenceUnlocked;referenceCaption.string=unlocked?'已开启':'底图';referenceBadge.active=!unlocked&&freeReferences()>0;referenceCount.string=String(freeReferences());};
  game.__refreshReference=refreshReference;refreshReference();reference.addComponent(cc.Button);
  reference.on(cc.Node.EventType.TOUCH_END,async()=>{
   const map=game.curMap,guide=map?.__referenceImage;
   if(!guide?.isValid||map.__referenceUnlocked||map.__referencePending||map.isCompleted)return;
   map.__referencePending=true;referenceCaption.string='加载中';
   try{
    const free=freeReferences();
    if(free<=0&&!await showReferenceOffer(game))return;
    if(!cc.isValid(game.node,true)||game.curMap!==map||!cc.isValid(guide,true)||map.isCompleted)return;
    if(free>0)localStorage.setItem('brain:reference-free-count',String(freeReferences()-1));
    map.__referenceUnlocked=true;guide.active=true;
   }catch(error){console.error('[ReferenceReward]',error);}
   finally{map.__referencePending=false;if(cc.isValid(reference,true))refreshReference();}
  });
  game.__workshopSkin=true;
 }
 function showReferenceOffer(game){
  return new Promise(resolve=>{
   const overlay=new cc.Node(PREFIX+'reference-offer');overlay.layer=game.node.layer;game.node.addChild(overlay);
   const visible=cc.view.getVisibleSize();overlay.addComponent(cc.UITransform).setContentSize(visible.width,visible.height);overlay.addComponent(cc.BlockInputEvents);
   const shade=overlay.addComponent(cc.Graphics);shade.fillColor=new cc.Color(25,19,14,170);shade.rect(-visible.width/2,-visible.height/2,visible.width,visible.height);shade.fill();
   let canvas=game.node;while(canvas.parent&&!canvas.getComponent(cc.Canvas))canvas=canvas.parent;
   const canvasUI=canvas.getComponent(cc.UITransform);if(canvasUI)overlay.setWorldPosition(canvasUI.convertToWorldSpaceAR(new cc.Vec3(visible.width*(.5-canvasUI.anchorPoint.x),visible.height*(.5-canvasUI.anchorPoint.y),0)));
   const width=600,rect=metadata.assets['hint-panel'].rect,height=width*rect.height/rect.width;
   const at=(x,y)=>[(x-.5)*width,(.5-y)*height];
   const card=sprite(overlay,'reference-dialog','dialog-panel',width,height);
   label(card,'reference-title','底图',360,64,...at(.5,.063),43,white);
   sprite(card,'reference-diagram','reference-dialog-diagram',390,367,...at(.5,.43));
   const description=label(card,'reference-description','显示底图辅助对齐，仅本关生效。',520,44,...at(.5,.715),26,blue);
   const reward=sprite(card,'reference-reward','dialog-reward',300,99,...at(.5,.83));
   sprite(reward,'reward-video','dialog-video',70,49,-70,0);
   const caption=label(reward,'reference-open','开启',150,60,52,8,37,white);
   animateDialog(overlay,card);
   let pending=false,settled=false;
   const finish=value=>{if(settled)return;settled=true;animateDialog(overlay,card,true,()=>{resolve(value);if(cc.isValid(overlay,true))overlay.destroy();});};
   overlay.once(cc.Node.EventType.NODE_DESTROYED,()=>{settled=true;resolve(false);});
   const close=sprite(card,'reference-close','dialog-close',88,88,...at(.928,.097));close.addComponent(cc.Button);close.on(cc.Node.EventType.TOUCH_END,()=>finish(false));
   reward.addComponent(cc.Button);reward.on(cc.Node.EventType.TOUCH_END,async()=>{
    if(pending||settled)return;pending=true;caption.string='加载中';
    try{const result=await ads.watchRewarded();if(settled||!cc.isValid(overlay,true))return;if(result.completed)finish(true);else description.string='完整观看视频后即可开启底图';}
    catch(error){if(cc.isValid(overlay,true))description.string='视频暂时无法播放，请稍后重试';}
    finally{pending=false;if(cc.isValid(caption.node,true))caption.string='开启';}
   });
  });
 }
 const Game=get('game.ts').game.prototype,gameStart=Game.start,updateTip=Game.updateTipBtn;
 const originalShowPath=Game.showTip;
 Game.showTip=function(...args){
  const result=originalShowPath.apply(this,args),road=this.roadTipNode,header=this.__workshopHeader;
  if(road?.isValid&&header?.isValid){
   road.setParent(header);road.setScale(1,1,1);road.getComponent(cc.UITransform)?.setContentSize(660,56);
   widget(road,{isAlignBottom:false,isAlignLeft:false,isAlignRight:false,isAlignVerticalCenter:false,isAlignTop:true,isAlignHorizontalCenter:true,top:this.__workshopHeaderInset+266,horizontalCenter:0});
   for(const text of road.getComponentsInChildren(cc.Label)){text.fontSize=30;text.lineHeight=38;text.overflow=cc.Label.Overflow.SHRINK;text.node.getComponent(cc.UITransform)?.setContentSize(660,56);}
   const board=this.curMap?.mapNode?.getComponent(cc.Widget);if(board){board.top=this.__workshopHeaderInset+(road.active?340:284);board.updateAlignment();}
  }
  return result;
 };
 Game.start=function(...args){skinGame(this);return gameStart.apply(this,args);};
 // Enter the puzzle directly; do not open the legacy cat transition panel.
 Game.showAnim=async function(){const opacity=this.getComponent(cc.UIOpacity);if(opacity)opacity.opacity=255;};
 Game.showTransition=async function(levelNode,level){
  this.isShowTransition=true;
  // Finish start() first, which initializes and hides the tool buttons.
  await Promise.resolve();
  if(!this.node?.isValid||!this.curMap?.node?.isValid)return;
  const map=this.curMap;map.breakIcon();this.__refreshReference?.();this.showTip();
  const opacity=this.getComponent(cc.UIOpacity);if(opacity)opacity.opacity=255;
  await map.playShow();
  if(!this.node?.isValid||this.curMap!==map)return;
  this.setHideBtnActive(true);this.tipNode.active=level!==1;if(this.__referenceButton?.isValid)this.__referenceButton.active=level!==1;this.isShowTransition=false;
  showArtifactPhoto(this,()=>{if(level===1)map.showGuide();});
 };
 Game.updateTipBtn=function(...args){const result=updateTip.apply(this,args);if(this.__workshopSkin){const button=this.node.getChildByName('tipBtn');if(button)oldChildren(button);}return result;};
 // Settings retain the original panel lifecycle and persistence handlers.
 const Settings=get('settingPanel.ts').default.prototype,settingsStart=Settings.start,settingsInit=Settings.init;
 const SettingsState=cc._decorator.ccclass('WorkshopSettingsState')(class extends cc.Component{
  update(){for(const row of this.rows||[]){const enabled=!!this.panel[row.state];if(row.last===enabled)continue;row.last=enabled;const g=row.graphics;g.clear();g.fillColor=color('#d4cbb8');g.roundRect(-63,-29,126,58,29);g.fill();g.fillColor=color(enabled?'#7f9960':'#aaa28f');g.roundRect(-63,-26,126,54,27);g.fill();g.fillColor=color('#e8d5af');g.circle(enabled?35:-35,-1,25);g.fill();g.fillColor=white;g.circle(enabled?35:-35,2,24);g.fill();}}
 });
 function skinSettings(panel){
  if(panel.__workshopPanel)return;
  const parent=panel.content;oldChildren(parent);const oldSprite=parent.getComponent(cc.Sprite);if(oldSprite)oldSprite.enabled=false;
  const asset=metadata.assets['settings-panel'].rect,width=600,height=width*asset.height/asset.width;
  const root=sprite(parent,'settings-panel','settings-panel',width,height);panel.__workshopPanel=root;
  const point=(x,y)=>[(x-.5)*width,(.5-y)*height];
  const caption=(key,text,x,y,w,h,size,tint=blue)=>label(root,key,text,w,h,...point(x,y),size,tint);
  caption('settings-title','设置',.48,.079,220,66,43,white);
  let secretTaps=0,lastSecretTap=0;
  hit('streamer-unlock',.48,.079,270,85,async()=>{
   // Platform performance clocks can use microseconds; wall-clock ms keeps
   // the tap interval consistent in both browsers and Douyin.
   const now=Date.now();secretTaps=now-lastSecretTap>2000?1:secretTaps+1;lastSecretTap=now;
   if(secretTaps<10)return;secretTaps=0;
   localStorage.setItem(streamerKey,'1');
   user.basic.prop=user.basic.prop||{};user.basic.prop.zhubo=1;
   player.setGmTab(true);
   get('game.ts').game.ins?.curMap?.updateLabelActive();
   const main=get('main.ts').default.ins;await main.addToolNode();main.setToolGm(true,player.isGame?[0,1,3,4,5,6,7]:[1]);
   root.getChildByName(PREFIX+'settings-title').getComponent(cc.Label).string='主播模式已开启';
  });
  function hit(key,x,y,w,h,action){const node=new cc.Node(PREFIX+key);node.layer=root.layer;root.addChild(node);node.addComponent(cc.UITransform).setContentSize(w,h);node.setPosition(...point(x,y));node.addComponent(cc.Button);node.on(cc.Node.EventType.TOUCH_END,async event=>{event.propagationStopped=true;try{await action();}catch(error){console.error('[Settings]',error);get('toast.ts').showToast(error.message);}});return node;}
  hit('settings-close',.922,.092,88,88,()=>panel.hideThis());
  const controller=root.addComponent(SettingsState);controller.panel=panel;controller.rows=[];
  for(const [key,text,state,method,y] of [['music','音乐','m_bMusicOn','onMusicBtnTap',.25],['audio','音效','m_bAudioOn','onAudioBtnTap',.44],['vibrate','震动','m_bVibrateOn','onVibrateBtnTap',.61]]){
   caption('settings-'+key,text,.47,y,160,64,34);
   const node=hit('settings-'+key+'-toggle',.77,y,145,86,()=>panel[method]());
   controller.rows.push({state,graphics:node.addComponent(cc.Graphics),last:null});
  }
  panel.__workshopHomeCaption=caption('settings-home',panel.isMain?'关闭设置':'返回主页',.575,.785,295,68,35,white);
  hit('settings-home-hit',.5,.785,435,112,()=>panel.isMain?panel.hideThis():panel.mainCall());
  caption('settings-version',panel.varsionLabel.string,.5,.90,220,30,17,color('#aba99e'));
 }
 Settings.start=function(...args){const result=settingsStart.apply(this,args);skinSettings(this);return result;};
 Settings.init=function(...args){const result=settingsInit.apply(this,args);if(this.__workshopPanel){oldChildren(this.content);this.__workshopHomeCaption.string=this.isMain?'关闭设置':'返回主页';}return result;};
 const Prop=get('getPropPanel.ts').default.prototype,propStart=Prop.start,propInit=Prop.init;
 function skinHint(panel){
  const isHint=panel.nType===get('player-info.ts').getPropType.tip;
  if(!isHint){if(panel.__workshopHint){panel.__workshopHint.active=false;for(const [node,active] of panel.__hintOriginalChildren)node.active=active;const image=panel.content.getComponent(cc.Sprite);if(image)image.enabled=panel.__hintOriginalSprite;}return;}
  if(panel.__workshopHint){oldChildren(panel.content);panel.__workshopHint.active=true;const image=panel.content.getComponent(cc.Sprite);if(image)image.enabled=false;return;}
  const parent=panel.content;panel.__hintOriginalChildren=parent.children.map(node=>[node,node.active]);oldChildren(parent);
  const original=parent.getComponent(cc.Sprite);panel.__hintOriginalSprite=original?.enabled;if(original)original.enabled=false;
  const rect=metadata.assets['hint-panel'].rect,width=600,height=width*rect.height/rect.width;
  const root=sprite(parent,'hint-panel','hint-panel',width,height);panel.__workshopHint=root;
  const at=(x,y)=>[(x-.5)*width,(.5-y)*height];
  label(root,'hint-title','提示',220,64,...at(.49,.063),43,white);
  label(root,'hint-description','提示两张能拼一起的碎片。',510,64,...at(.5,.715),27,blue);
  label(root,'hint-get','获取',200,64,...at(.61,.818),37,white);
  for(const [key,x,y,w,h,action] of [['hint-close',.928,.097,90,90,()=>panel.hideThis()],['hint-get-hit',.5,.83,430,110,()=>panel.onNext()]]){
   const node=new cc.Node(PREFIX+key);node.layer=root.layer;root.addChild(node);node.addComponent(cc.UITransform).setContentSize(w,h);node.setPosition(...at(x,y));node.addComponent(cc.Button);node.on(cc.Node.EventType.TOUCH_END,event=>{event.propagationStopped=true;action();});
  }
 }
 Prop.start=function(...args){const result=propStart.apply(this,args);skinHint(this);return result;};
 const grantProp=Prop.onNext;
 Prop.onNext=async function(...args){
  if(this.__rewardPending)return;
  this.__rewardPending=true;
  const session=this.__rewardSession;
  const root=this.__workshopHint;
  const caption=root?.getChildByName(PREFIX+'hint-get')?.getComponent(cc.Label);
  const description=root?.getChildByName(PREFIX+'hint-description')?.getComponent(cc.Label);
  if(caption)caption.string='加载中';
  try{
   const reward=await ads.watchRewarded();
   if(!this.node?.isValid||!this.node.activeInHierarchy||session!==this.__rewardSession)return;
   if(!reward.completed){if(description)description.string='完整观看视频后即可获取';return;}
   return await grantProp.apply(this,args);
  }catch(error){if(this.node?.isValid&&session===this.__rewardSession&&description)description.string=error.message||'视频暂时无法播放，请稍后重试';}
  finally{this.__rewardPending=false;if(this.node?.isValid&&caption)caption.string='获取';}
 };
 Prop.init=function(...args){this.__rewardSession=(this.__rewardSession||0)+1;const result=propInit.apply(this,args);if(this.__workshopHint){skinHint(this);const description=this.__workshopHint.getChildByName(PREFIX+'hint-description')?.getComponent(cc.Label);if(description)description.string='提示两张能拼一起的碎片。';}return result;};
 const Energy=get('getEnergyPanel.ts').default.prototype,energyStart=Energy.start,energyInit=Energy.init,energyOriginalNext=Energy.onNext;
 const EnergyCountdown=cc._decorator.ccclass('WorkshopEnergyCountdown')(class extends cc.Component{
  update(){const seconds=h.energy.remainingSeconds();this.value.string=seconds?'下点体力恢复 '+String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0'):'体力已恢复满';}
 });
 function skinEnergy(panel){
  if(panel.nType!==get('player-info.ts').getPropType.ticket)return;
  if(panel.__workshopEnergy){oldChildren(panel.content);panel.__workshopEnergy.active=true;return;}
  const parent=panel.content;oldChildren(parent);const original=parent.getComponent(cc.Sprite);if(original)original.enabled=false;
  const r=metadata.assets['energy-panel'].rect,width=600,height=width*r.height/r.width;
  const root=sprite(parent,'energy-panel','energy-panel',width,height);panel.__workshopEnergy=root;
  const at=(x,y)=>[(x-.5)*width,(.5-y)*height];
  label(root,'energy-title','体力不足',width*.56,65,...at(.5,.09),38,white);
  label(root,'energy-heading','补充体力，继续修复',width*.84,55,...at(.5,.49),30,blue);
  label(root,'energy-description','每2分钟恢复1点体力',width*.80,48,...at(.5,.56),26,blue);
  const countdown=label(root,'energy-countdown','',width*.62,42,...at(.5,.668),23,blue);countdown.node.addComponent(EnergyCountdown).value=countdown;
  label(root,'energy-claim','领取体力',width*.27,52,...at(.50,.785),30,white);
  label(root,'energy-later','稍后再来',width*.44,45,...at(.5,.875),26,blue);
  for(const [key,x,y,w,h,action] of [['energy-close',.91,.11,85,85,()=>panel.hideThis()],['energy-claim-hit',.5,.785,width*.62,height*.10,()=>panel.onNext()],['energy-later-hit',.5,.875,width*.46,60,()=>panel.hideThis()]]){
   const node=new cc.Node(PREFIX+key);node.layer=root.layer;root.addChild(node);node.addComponent(cc.UITransform).setContentSize(w,h);node.setPosition(...at(x,y));node.addComponent(cc.Button);node.on(cc.Node.EventType.TOUCH_END,async event=>{event.propagationStopped=true;try{await action();}catch(error){console.error('[EnergyPanel]',error);}});
  }
 }
 Energy.start=function(...args){const result=energyStart.apply(this,args);skinEnergy(this);return result;};
 Energy.init=function(...args){this.__energySession=(this.__energySession||0)+1;const result=energyInit.apply(this,args);if(this.__workshopEnergy)skinEnergy(this);return result;};
 Energy.onNext=async function(...args){
  if(this.nType!==get('player-info.ts').getPropType.ticket)return energyOriginalNext.apply(this,args);
  if(this.__energyPending)return;this.__energyPending=true;
  const session=this.__energySession,root=this.__workshopEnergy;
  const caption=root?.getChildByName(PREFIX+'energy-claim')?.getComponent(cc.Label),description=root?.getChildByName(PREFIX+'energy-description')?.getComponent(cc.Label);
  if(caption)caption.string='加载中';
  const active=()=>cc.isValid(this.node,true)&&this.node.activeInHierarchy&&session===this.__energySession;
  try{
   const result=await energyReward.claim(active);if(!active())return;
   if(result.status!=='granted'){if(description)description.string=result.status==='full'?'体力已满，快去修复吧':result.status==='cancelled'?'完整观看视频后即可领取体力':'视频正在加载，请稍候';return;}
   const ui=root.getComponent(cc.UITransform),position=ui.convertToWorldSpaceAR(new cc.Vec3(0,ui.height*.17,0));
   this.setReturnValue({wPos:position,suc:true,count:result.count});this.hide();
  }catch(error){if(active()&&description)description.string=error.message||'视频暂时无法播放，请稍后重试';}
  finally{this.__energyPending=false;if(cc.isValid(caption,true))caption.string='领取体力';}
 };
 const Win=get('winPanel.ts').default.prototype,winStart=Win.start,winSetIcon=Win.setIcon,winLoadTicket=Win.loadFunGameTicket;
 const SuccessCenter=cc._decorator.ccclass('WorkshopSuccessCenter')(class extends cc.Component{
  lateUpdate(){
   let ancestor=this.node,canvas;
   while(ancestor&&!canvas){canvas=ancestor.getComponent(cc.Canvas);ancestor=ancestor.parent;}
   const ui=canvas?.node.getComponent(cc.UITransform);
   if(ui)this.node.setWorldPosition(ui.convertToWorldSpaceAR(new cc.Vec3(ui.width*(.5-ui.anchorPoint.x),ui.height*(.5-ui.anchorPoint.y),0)));
  }
 });
 function updateWinArtifact(panel){
  if(!panel.__workshopWin)return;
  const root=panel.__workshopWin,ui=root.getComponent(cc.UITransform),source=panel.lvlNode?.getComponent(get('gameLvl.ts').gameLvl)?.icon;
  const target=root.getChildByName(PREFIX+'success-artifact'),image=target.getComponent(cc.Sprite);
  image.spriteFrame=panel.iconSprite.spriteFrame;image.sizeMode=cc.Sprite.SizeMode.CUSTOM;
  const sourceUI=source?.node.getComponent(cc.UITransform),ratio=sourceUI?sourceUI.width/sourceUI.height:(image.spriteFrame?.rect.width||1)/(image.spriteFrame?.rect.height||1);
  const height=Math.min(ui.height*.29,ui.width*.64/ratio);target.getComponent(cc.UITransform).setContentSize(height*ratio,height);
  root.getChildByName(PREFIX+'success-name').getComponent(cc.Label).string=panel.nameLabel.string;
 }
 function skinWin(panel){
  if(panel.__workshopWin){updateWinArtifact(panel);return;}
  panel.bgAnim?.stop();panel.btnAnim?.stop();if(panel.bgAnim)panel.bgAnim.enabled=false;if(panel.btnAnim)panel.btnAnim.enabled=false;
  oldChildren(panel.node);
  const bounds=panel.node.getComponent(cc.UITransform),width=bounds.width||720,height=bounds.height||1560;
  const root=sprite(panel.node,'success-screen','success-background',width,height);panel.__workshopWin=root;
  root.addComponent(SuccessCenter).lateUpdate();
  root.addComponent(cc.BlockInputEvents);
  const at=(x,y)=>[(x-.5)*width,(.5-y)*height];
  label(root,'success-title','修复成功',width*.58,110,...at(.5,.225),65,white);
  const artifact=sprite(root,'success-artifact','work-mat',460,460,...at(.5,.49));panel.iconNode=artifact;
  label(root,'success-name',panel.nameLabel.string,width*.64,70,...at(.5,.695),30,blue);
  label(root,'success-next','下一关',width*.34,86,...at(.47,.825),47,white);
  label(root,'success-footer','游戏效果切勿当真，请爱护文物。',width*.86,45,...at(.5,.96),19,blue);
  energy(root,()=>{if(user.energy<=0)panel.curTicket?.onPowerBtnClick();});
  for(const [key,x,y,w,h,action] of [['success-back',.12,.084,90,90,()=>panel.hideThis()],['success-next-hit',.5,.825,width*.62,height*.085,()=>panel.onNext()]]){
   const node=new cc.Node(PREFIX+key);node.layer=root.layer;root.addChild(node);node.addComponent(cc.UITransform).setContentSize(w,h);node.setPosition(...at(x,y));node.addComponent(cc.Button);node.on(cc.Node.EventType.TOUCH_END,event=>{event.propagationStopped=true;action();});
  }
  updateWinArtifact(panel);
 }
 Win.setIcon=function(...args){const result=winSetIcon.apply(this,args);updateWinArtifact(this);return result;};
 Win.start=function(...args){const result=winStart.apply(this,args);skinWin(this);return result;};
 const winOnShow=Win.onShow;
 Win.onShow=function(...args){const result=winOnShow?.apply(this,args);if(this.curTicket?.node?.isValid)this.curTicket.node.active=false;return result;};
 Win.loadFunGameTicket=async function(...args){const result=await winLoadTicket.apply(this,args);if(this.curTicket?.node?.isValid){this.curTicket.node.active=false;const opacity=this.curTicket.node.getComponent(cc.UIOpacity)||this.curTicket.node.addComponent(cc.UIOpacity);opacity.opacity=0;for(const button of this.curTicket.node.getComponentsInChildren(cc.Button))button.interactable=false;}return result;};
 const mapPrototype=get('gameMap.ts').gameMap.prototype,addMap=mapPrototype.addMapByNode;
 mapPrototype.addMapByNode=function(...args){const result=addMap.apply(this,args);const before=h.uiSkin.layout(this);
  const area=this.mapNode.getChildByName('movearea');let matImage;
  if(area)matImage=paint(area,'game-work-mat');else{const mat=sprite(this.mapNode,'mat','game-work-mat',700,1200);full(mat);mat.setSiblingIndex(0);matImage=mat.getComponent(cc.Sprite);}
  matImage.color=cc.Color.WHITE;
  const game=get('game.ts').game.ins;
  if(game?.node?.isValid){
   skinGame(game);
   const header=game.__workshopHeader,inset=game.__workshopHeaderInset;
   let plate=header.getChildByName(PREFIX+'nameplate');
   if(!plate){plate=sprite(header,'nameplate','nameplate',560,70);widget(plate,{isAlignTop:true,isAlignHorizontalCenter:true,top:inset+126,horizontalCenter:0});label(plate,'artifact-name','',500,54,0,0,27,blue);plate.addComponent(FollowTitle);}
   const title=plate.getComponent(FollowTitle);title.value=plate.getChildByName(PREFIX+'artifact-name').getComponent(cc.Label);title.source=this.nameLabel;title.update();
   this.nameLabel.node.parent.active=false;
   if(this.__workshopMapBottom===undefined)this.__workshopMapBottom=this.mapNode.getComponent(cc.Widget)?.bottom||0;
   widget(this.mapNode,{target:game.node,isAlignTop:true,isAlignBottom:true,isAbsoluteTop:true,isAbsoluteBottom:true,top:inset+284,bottom:this.__workshopMapBottom+game.__workshopHeaderLift});
  }
  this.nameLabel.horizontalAlign=cc.Label.HorizontalAlign.CENTER;this.nameLabel.verticalAlign=cc.Label.VerticalAlign.CENTER;
  this.nameLabel.color=blue;this.nameLabel.isBold=true;this.nameLabel.useSystemFont=true;this.nameLabel.fontFamily='Microsoft YaHei';this.nameLabel.fontSize=27;this.nameLabel.lineHeight=34;this.nameLabel.overflow=cc.Label.Overflow.SHRINK;this.nameLabel.enableWrapText=false;this.nameLabel.enableOutline=false;
  snapshots.push({level:user.currentLevel,before,after:h.uiSkin.layout(this)});return result;
 };
}

