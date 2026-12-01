export async function install(h){
 const {cc,get,player,user}=h,params=new URLSearchParams(location.search);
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
 const response=await fetch('/api/editor/levels');if(!response.ok)throw Error('自定义关卡读取失败');
 const levels=await response.json(),custom=new Map(levels.map(l=>[l.level,l])),frames=new Map(),loading=new Map();
 const resolveCustom=(level=user.currentLevel)=>custom.get(level)||((level>105)?custom.get(3+(level-106)%103):null);
 const ensureFrame=async(level=user.currentLevel)=>{const l=resolveCustom(level);if(!l||frames.has(l.level))return;if(loading.has(l.level))return loading.get(l.level);const job=(async()=>{const image=new Image();image.src=l.image;await image.decode();const asset=new cc.ImageAsset(image),texture=new cc.Texture2D();texture.image=asset;const sf=new cc.SpriteFrame();sf.texture=texture;frames.set(l.level,{sf,texture,asset});while(frames.size>8){const key=frames.keys().next().value;if(key===l.level)break;const old=frames.get(key);frames.delete(key);old.sf.destroy();old.texture.destroy();old.asset.destroy();}})();loading.set(l.level,job);try{await job;}finally{loading.delete(l.level);}};
 const originalInfo=player.getLvlInfo.bind(player);
 player.getLvlInfo=(level)=>resolveCustom(level||user.currentLevel)||originalInfo(level);
 const originalPrefab=player.getLvlPrefab.bind(player);
 player.getLvlPrefab=()=>resolveCustom()?'prefab/game/gameLvl3':originalPrefab();
 const partition=cutter.createPiecesByOutline.bind(cutter);
 cutter.createPiecesByOutline=(count,outline,seed,holes,strict)=>partition(count,outline,seed,holes,resolveCustom()?.partitionMode==='standard'?false:strict);
 const start=player.sendStartLevel.bind(player);player.sendStartLevel=async(...args)=>{await ensureFrame();return start(...args);};
 const http=get('httpMsg.ts').httpMsg;
 for(const method of ['sendCompleteLevel','sendSetLevel']){const fn=http[method].bind(http);http[method]=async(...args)=>{const result=await fn(...args);await ensureFrame();return result;};}
 const map=get('gameMap.ts').gameMap.prototype,add=map.addMapByNode;
 for(const [module,field,widthRatio,heightRatio] of [['winPanel.ts','iconSprite',.70,.32],['transitionPanel.ts','lvlIcon',.56,.34]]){
  const Panel=get(module).default,original=Panel.prototype.setIcon;
  Panel.prototype.setIcon=function(){
   const source=this.lvlNode?.getComponent(get('gameLvl.ts').gameLvl)?.icon;
   if(source)this[field].sizeMode=cc.Sprite.SizeMode.CUSTOM;
   const result=original.call(this);
   if(source)fitShowcaseSprite(cc,this[field],source,this.node,widthRatio,heightRatio);
   return result;
  };
 }
 const item=get('gameItem.ts').gameItem.prototype,applySource=item.applySourceSprite;
 item.applySourceSprite=function(source,points){
  if(resolveCustom())syncPieceTextureSpace(cc,source,[this.iconSprite,this.shadowSprite]);
  return applySource.call(this,source,points);
 };
 map.addMapByNode=function(node){const l=resolveCustom();if(l){const lvl=node.getComponent(get('gameLvl.ts').gameLvl),icon=lvl.icon,[w,ht]=dimensions(l),ui=icon.node.getComponent(cc.UITransform);icon.spriteFrame=frames.get(l.level)?.sf;if(!icon.spriteFrame)throw Error('关卡图片尚未准备好：'+l.level);icon.sizeMode=cc.Sprite.SizeMode.CUSTOM;ui.setContentSize(w,ht);ui.setAnchorPoint(.5,.5);icon.node.setScale(1,1,1);icon.node.setPosition(0,0,0);const polygon=icon.node.addComponent(cc.PolygonCollider2D);polygon.points=toPoints(l.outline,w,ht);lvl.circleCollider=null;lvl.polygonCollider=polygon;lvl.holeCircleColliders=[];lvl.holePolygonColliders=l.holes.map(p=>{const c=icon.node.addComponent(cc.PolygonCollider2D);c.points=toPoints(p,w,ht);return c;});}return add.call(this,node);};
 if(params.has('customLevel')){const level=Number(params.get('customLevel'));if(Number.isInteger(level)&&level>0&&level<=10000){user.currentLevel=level;const login=h.platform.login;h.platform.login=async()=>({...await login(),currentLevel:level});}}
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
