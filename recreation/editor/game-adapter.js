import {createResourceLoader} from './resource-loader.js';
import {ResourceCache} from './resource-cache.js';
export async function install(h){
 const {cc,get,player,user}=h,params=new URLSearchParams(location.search);
 const resources=h.resources||(h.resources=createResourceLoader(cc));
 const cutter=get('gamePiecePolygon.ts').gamePiecePolygon;
 const toPoints=(points,w,ht)=>points.map(p=>new cc.Vec2((p.x-.5)*w,(.5-p.y)*ht));
 const dimensions=l=>l.aspect>=1?[480,480/l.aspect]:[480*l.aspect,480];
 h.editor={
  preview(l){const [w,ht]=dimensions(l);return cutter.createPiecesByOutline(l.block,toPoints(l.outline,w,ht),l.seeds,l.holes.map(p=>toPoints(p,w,ht)),l.partitionMode!=='standard').map(p=>({polygon:p.polygon.map(v=>({x:v.x/w+.5,y:.5-v.y/ht})),neighbors:p.neighbors}));},
  async extract(l){
   const bundle=cc.assetManager.getBundle('remote');
   const prefab=await new Promise((yes,no)=>bundle.load('prefab/game/'+l.prefab,cc.Prefab,(err,v)=>err?no(err):yes(v)));
   const node=cc.instantiate(prefab);
   try{const lvl=node.getComponent(get('gameLvl.ts').gameLvl),ui=lvl.icon.node.getComponent(cc.UITransform),w=ui.width,ht=ui.height;
    const norm=p=>p.map(v=>({x:Math.max(0,Math.min(1,v.x/w+ui.anchorPoint.x)),y:Math.max(0,Math.min(1,1-ui.anchorPoint.y-v.y/ht))}));
    return {...l,seeds:typeof l.seeds==='number'?l.seeds:Number(String(l.seeds).split('|')[0]),image:'/editor-assets/'+l.images[0].png,aspect:w/ht,outline:norm(cutter.createBreakOutline(lvl,ui)),holes:cutter.createBreakHoles(lvl,ui).map(norm)};
   }finally{node.destroy();}
  }
 };
 if(params.has('editorBridge'))return true;
 const levels=await resources.json('/api/editor/levels'),custom=new Map(levels.map(l=>[l.level,l])),loading=new Map();
 const frames=new ResourceCache(3,old=>{old.sf.decRef(false);old.sf.destroy();old.texture.destroy();old.lease.release();if(old.level.__remoteConfig){delete old.level.outline;delete old.level.holes;}});
 const pin=(node,key)=>{frames.pin(node,key);if(!node.__resourceCacheOwner){node.__resourceCacheOwner=true;node.once(cc.Node.EventType.NODE_DESTROYED,()=>frames.unpin(node));}};
 h.resourceStats=()=>({levels:frames.stats(),images:resources.stats()});
 const resolveCustom=(level=user.currentLevel)=>custom.get(level)||((level>105)?custom.get(3+(level-106)%103):null);
 const ensureFrame=async(level=user.currentLevel)=>{const l=resolveCustom(level);if(!l||frames.get(l.level))return;if(loading.has(l.level))return loading.get(l.level);const job=(async()=>{if(!l.outline){Object.assign(l,await resources.json('/level-config/level-'+String(l.level).padStart(3,'0')+'.json'));l.__remoteConfig=true;}const lease=await resources.acquireImage(l.image),texture=new cc.Texture2D();texture.image=lease.asset;const sf=new cc.SpriteFrame();sf.texture=texture;sf.addRef();frames.set(l.level,{sf,texture,lease,level:l});})();loading.set(l.level,job);try{await job;}finally{loading.delete(l.level);}};
 h.ensureLevelAssets=ensureFrame;
 const originalInfo=player.getLvlInfo.bind(player);
 player.getLvlInfo=(level)=>resolveCustom(level||user.currentLevel)||originalInfo(level);
 const originalPrefab=player.getLvlPrefab.bind(player);
 player.getLvlPrefab=()=>resolveCustom()?'prefab/game/gameLvl3':originalPrefab();
 const partition=cutter.createPiecesByOutline.bind(cutter);
 cutter.createPiecesByOutline=(count,outline,seed,holes,strict)=>partition(count,outline,seed,holes,resolveCustom()?.partitionMode==='standard'?false:strict);
 const start=player.sendStartLevel.bind(player);player.sendStartLevel=async(...args)=>{await ensureFrame();return start(...args);};
 // Login can restore a different level after the adapter's initial preload.
 const mainPrototype=get('mainLayer.ts').mainNode.prototype;
 const enterGame=mainPrototype.toGame;
 mainPrototype.toGame=async function(...args){await ensureFrame(user.currentLevel);if(this.isValid)return enterGame.apply(this,args);};
 const http=get('httpMsg.ts').httpMsg;
 for(const method of ['sendCompleteLevel','sendSetLevel']){const fn=http[method].bind(http);http[method]=async(...args)=>{const result=await fn(...args);await ensureFrame();return result;};}
 const map=get('gameMap.ts').gameMap.prototype,add=map.addMapByNode;
 for(const [module,field,widthRatio,heightRatio] of [['winPanel.ts','iconSprite',.70,.32],['transitionPanel.ts','lvlIcon',.56,.34]]){
  const Panel=get(module).default,original=Panel.prototype.setIcon;
  Panel.prototype.setIcon=function(){
   const source=this.lvlNode?.getComponent(get('gameLvl.ts').gameLvl)?.icon;
   if(source)this[field].sizeMode=cc.Sprite.SizeMode.CUSTOM;
   const result=original.call(this);
   if(source){fitShowcaseSprite(cc,this[field],source,this.node,widthRatio,heightRatio);const l=resolveCustom();if(l)pin(this.node,l.level);}
   return result;
  };
 }
 const item=get('gameItem.ts').gameItem.prototype,applySource=item.applySourceSprite;
 item.applySourceSprite=function(source,points){
  if(resolveCustom())syncPieceTextureSpace(cc,source,[this.iconSprite,this.shadowSprite]);
  return applySource.call(this,source,points);
 };
 map.addMapByNode=function(node){const l=resolveCustom();if(l){pin(this.node,l.level);const lvl=node.getComponent(get('gameLvl.ts').gameLvl),icon=lvl.icon,[w,ht]=dimensions(l),ui=icon.node.getComponent(cc.UITransform);icon.enabled=true;icon.spriteFrame=frames.get(l.level)?.sf;if(!icon.spriteFrame)throw Error('关卡图片尚未准备好：'+l.level);icon.sizeMode=cc.Sprite.SizeMode.CUSTOM;ui.setContentSize(w,ht);ui.setAnchorPoint(.5,.5);icon.node.setScale(1,1,1);icon.node.setPosition(0,0,0);const polygon=icon.node.addComponent(cc.PolygonCollider2D);polygon.points=toPoints(l.outline,w,ht);lvl.circleCollider=null;lvl.polygonCollider=polygon;lvl.holeCircleColliders=[];lvl.holePolygonColliders=l.holes.map(p=>{const c=icon.node.addComponent(cc.PolygonCollider2D);c.points=toPoints(p,w,ht);return c;});}return add.call(this,node);};
 if(params.has('customLevel')){const level=Number(params.get('customLevel'));if(Number.isInteger(level)&&level>0&&level<=10000){user.currentLevel=level;const login=h.platform.login;h.platform.login=async()=>({...await login(),currentLevel:level});}}
 const ReferenceAlignment=cc._decorator.ccclass('WorkshopReferenceAlignment')(class extends cc.Component{
  lateUpdate(){
   if(!this.source?.isValid)return;
   const board=this.board?.getComponent(cc.UITransform);
   // showWin moves the assembled group to iconSprite's world-space center.
   // Follow that same source transform even while its renderer is hidden.
   this.node.setWorldPosition(board?board.convertToWorldSpaceAR(new cc.Vec3(board.width*(.5-board.anchorPoint.x),board.height*(.5-board.anchorPoint.y),0)):this.source.worldPosition);
   this.node.setWorldRotation(this.source.worldRotation);
   this.node.setWorldScale(this.source.worldScale);
  }
 });
 // Enable the preview again once for existing installs; thereafter keep the
 // player's switch preference across visits.
 const referenceFreeKey='brain:reference-free-count';
 if(localStorage.getItem(referenceFreeKey)===null)localStorage.setItem(referenceFreeKey,'3');
 const finishTouch=map.finishActiveTouch;
 map.finishActiveTouch=function(...args){
  if(this.__referenceImage?.activeInHierarchy&&!this.isInputBlocked&&!this.isMergeAnimating&&!this.isCompleted&&this.activeGroupId>=0){
   const items=this.getGroupItems(this.activeGroupId),piece=items[0];
   if(piece){
    const target=this.mapNode.getComponent(cc.UITransform).convertToNodeSpaceAR(this.__referenceImage.worldPosition);
    const dx=target.x-piece.node.position.x,dy=target.y-piece.node.position.y;
    if(Math.hypot(dx,dy)<=32)this.moveGroup(items,new cc.Vec2(dx,dy));
   }
  }
  return finishTouch.apply(this,args);
 };
 const addWithCustom=map.addMapByNode;
 const contentCenter=map.getNodeContentCenterWorld,showWin=map.showWin;
 map.getNodeContentCenterWorld=function(node){
  if(node===this.iconSprite?.node&&this.__referenceImage?.isValid)return this.__referenceImage.worldPosition.clone();
  return contentCenter.call(this,node);
 };
 map.showWin=function(...args){
  if(this.__referenceImage?.isValid){
   // Keep the finished image hidden until the assembled group has arrived.
   // Revealing it before showWin's move creates two offset complete images.
   this.iconSprite.enabled=false;
   const guide=this.__referenceImage,opacity=guide.getComponent(cc.UIOpacity);
   guide.active=true;opacity.opacity=0;
   this.scheduleOnce(()=>{
    if(!cc.isValid(guide,true)||!this.node?.activeInHierarchy)return;
    const items=this.pieceItems||[],group=this.pieceGroupMap.get(items[0]?.groupId)?.node||items[0]?.node;
    for(const piece of items)if(piece.numLabel?.node?.isValid)piece.numLabel.node.active=false;
    const duration=Math.max(.12,this.winShowTime||.2);
    if(group?.isValid){const fade=group.getComponent(cc.UIOpacity)||group.addComponent(cc.UIOpacity);cc.tween(fade).to(duration,{opacity:0}).start();}
    cc.tween(opacity).to(duration,{opacity:255}).start();
   },Math.max(0,this.winMoveTime||0)+.03);
  }
  return showWin.apply(this,args);
 };
 map.addMapByNode=function(node){
  const result=addWithCustom.call(this,node),l=resolveCustom();
  if(l){
   if(this.__referenceImage?.isValid)this.__referenceImage.destroy();
   const [w,ht]=dimensions(l),guide=new cc.Node('workshop-skin:reference-image');guide.layer=this.mapNode.layer;
   // The source level/pieceNode hierarchy is hidden after cutting. Render in
   // the visible board instead, before the interactive shard children.
   // Existing board children include an opaque work mat. Append above that
   // mat; breakIcon subsequently appends the shards above this reference.
   this.mapNode.addChild(guide);guide.setPosition(0,0,0);
   guide.addComponent(cc.UITransform).setContentSize(w,ht);const art=guide.addComponent(cc.Sprite);art.spriteFrame=frames.get(l.level).sf;art.sizeMode=cc.Sprite.SizeMode.CUSTOM;guide.getComponent(cc.UITransform).setContentSize(w,ht);
   const alignment=guide.addComponent(ReferenceAlignment);alignment.source=this.iconSprite.node;alignment.board=this.mapNode;alignment.lateUpdate();
   guide.addComponent(cc.UIOpacity).opacity=64;guide.active=false;this.__referenceImage=guide;this.__referenceUnlocked=false;
  }
  return result;
 };
 await ensureFrame();
 const {installWorkshopSkin}=await import('./ui-skin.js');
 await installWorkshopSkin(h);
 return false;
}
export function syncPieceTextureSpace(cc,source,targets){
 const sourceUI=source.node.getComponent(cc.UITransform);
 for(const sprite of targets){
  sprite.sizeMode=cc.Sprite.SizeMode.CUSTOM;
  const ui=sprite.node.getComponent(cc.UITransform);
  ui.setContentSize(sourceUI.width,sourceUI.height);
  ui.setAnchorPoint(sourceUI.anchorPoint.x,sourceUI.anchorPoint.y);
 }
}
export function fitShowcaseSprite(cc,sprite,source,panel,widthRatio,heightRatio){
 const view=panel.getComponent(cc.UITransform),sourceUI=source.node.getComponent(cc.UITransform),ui=sprite.node.getComponent(cc.UITransform);
 const panelScale=panel.worldScale,spriteScale=sprite.node.worldScale;
 const sx=Math.abs(spriteScale.x/(panelScale.x||1))||1,sy=Math.abs(spriteScale.y/(panelScale.y||1))||1;
 const width=(view?.width||750)*widthRatio/sx,height=(view?.height||1334)*heightRatio/sy;
 const scale=Math.min(width/sourceUI.width,height/sourceUI.height);
 sprite.sizeMode=cc.Sprite.SizeMode.CUSTOM;
 ui.setContentSize(sourceUI.width*scale,sourceUI.height*scale);
 ui.setAnchorPoint(.5,.5);
}
