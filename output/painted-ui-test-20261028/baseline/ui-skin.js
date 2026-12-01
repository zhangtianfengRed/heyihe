const PREFIX='workshop-skin:';
export async function installWorkshopSkin(h){
 const {cc,get,user,player}=h;
 if(new URLSearchParams(location.search).get('skin')==='off')return;
 const metadata=await(await fetch('/editor/skin-assets/manifest.json')).json(),frames=new Map();
 await Promise.all(Object.entries(metadata.assets).map(async([key,asset])=>{
  const image=new Image();image.src='/editor/skin-assets/'+asset.file;await image.decode();
  const texture=new cc.Texture2D();texture.image=new cc.ImageAsset(image);
  const frame=new cc.SpriteFrame();frame.texture=texture;frame.packable=false;
  const r=asset.rect;frame.rect=new cc.Rect(r.x,r.y,r.width,r.height);frame.originalSize=new cc.Size(r.width,r.height);frame.offset=new cc.Vec2();
  frames.set(key,frame);
 }));
 const color=(hex)=>new cc.Color().fromHEX(hex),blue=color('#28566e'),white=color('#fff9eb'),brown=color('#75432f');
 const find=(node,name)=>node.name===name?node:node.children.map(child=>find(child,name)).find(Boolean);
 const widget=(node,properties)=>{const w=node.getComponent(cc.Widget)||node.addComponent(cc.Widget);Object.assign(w,properties);w.updateAlignment();return w;};
 const full=node=>widget(node,{isAlignTop:true,isAlignBottom:true,isAlignLeft:true,isAlignRight:true,top:0,bottom:0,left:0,right:0});
 function sprite(parent,name,key,width,height,x=0,y=0){
  const node=new cc.Node(PREFIX+name);node.layer=parent.layer;parent.addChild(node);const view=node.addComponent(cc.UITransform);view.setContentSize(width,height);view.setAnchorPoint(.5,.5);node.setPosition(x,y);
  const image=node.addComponent(cc.Sprite);image.sizeMode=cc.Sprite.SizeMode.CUSTOM;image.spriteFrame=frames.get(key);view.setContentSize(width,height);return node;
 }
 function paint(node,key){
  const ui=node.getComponent(cc.UITransform),width=ui.width,height=ui.height;const image=node.getComponent(cc.Sprite)||node.addComponent(cc.Sprite);image.sizeMode=cc.Sprite.SizeMode.CUSTOM;image.type=cc.Sprite.Type.SIMPLE;image.spriteFrame=frames.get(key);image.color=cc.Color.WHITE;ui.setContentSize(width,height);
  const button=node.getComponent(cc.Button);if(button){button.transition=cc.Button.Transition.SCALE;button.zoomScale=1.04;button.duration=.1;}
  if(key==='settings-button'||key==='hint-button'){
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
  update(){if(this.value)this.value.string=String(user.energy??0)+'/'+String(user.basic?.gameConfig?.maxEnergy??5);}
 });
 const FollowLevel=cc._decorator.ccclass('WorkshopSkinLevel')(class extends cc.Component{
  update(){if(this.value&&this.source){this.value.string='第 '+this.source.string+' 关';this.source.node.parent.active=false;}}
 });
 function energy(parent,click){
  const node=sprite(parent,'energy','energy-badge',200,68);widget(node,{isAlignTop:true,isAlignRight:true,top:24,right:16});
  const text=label(node,'energy-value','',118,54,30,0,32,color('#c94641'));node.addComponent(FollowEnergy).value=text;
  if(click){const button=node.addComponent(cc.Button);button.transition=cc.Button.Transition.SCALE;button.zoomScale=1.03;node.on(cc.Node.EventType.TOUCH_END,click);}
  return node;
 }
 const snapshots=[];
 h.uiSkin={version:metadata.version,assets:[...frames.keys()],snapshots,layout(map){const ui=map.mapNode.getComponent(cc.UITransform),name=map.nameLabel.node.getComponent(cc.UITransform),w=map.mapNode.getComponent(cc.Widget);return {map:{width:ui.width,height:ui.height,x:map.mapNode.position.x,y:map.mapNode.position.y,top:w?.top,bottom:w?.bottom},name:{width:name.width,height:name.height,x:map.nameLabel.node.position.x,y:map.nameLabel.node.position.y},pieces:map.currentPieceCount};}};
 function skinMain(main){
  if(main.node.getChildByName(PREFIX+'hero'))return;
  const background=main.node.getChildByName('bg0');if(background){paint(background,'home-background');for(const child of background.children)child.active=false;}
  const logo=main.node.getChildByName('logo');if(logo){paint(logo,'title-logo');logo.getComponent(cc.UITransform).setContentSize(520,174);logo.setPosition(0,500);}
  const hero=sprite(main.node,'hero','work-mat',620,620,0,-100);hero.getComponent(cc.Sprite).spriteFrame=null;
  main.iconNode=hero;
  const previewLevel=player.getLvlInfo(user.currentLevel),preview=new Image();preview.src=previewLevel.image;
  preview.decode().then(()=>{if(!hero.isValid)return;const tex=new cc.Texture2D();tex.image=new cc.ImageAsset(preview);const sf=new cc.SpriteFrame();sf.texture=tex;sf.packable=false;const renderer=hero.getComponent(cc.Sprite),ui=hero.getComponent(cc.UITransform);renderer.sizeMode=cc.Sprite.SizeMode.CUSTOM;renderer.spriteFrame=sf;ui.setContentSize(620,620/(previewLevel.aspect||1));}).catch(console.error);
  const start=main.node.getChildByName('gameBtn');if(start){oldChildren(start);paint(start,'start-button');start.getComponent(cc.UITransform).setContentSize(236,236);start.setPosition(0,-630);label(start,'start-caption','开始修复',190,52,0,-63,33);start.setSiblingIndex(main.node.children.length-1);}
  const setting=find(main.node,'settingBtn');if(setting)paint(setting,'settings-button');
  const safe=main.node.getChildByName('safeArea')||main.node;energy(safe,()=>{if(user.energy<=0)main.curTicket?.onPowerBtnClick();});
  main.__workshopSkin=true;
 }
 const Main=get('mainLayer.ts').mainNode.prototype,mainStart=Main.start,loadTicket=Main.loadFunGameTicket;
 Main.start=function(...args){skinMain(this);return mainStart.apply(this,args);};
 Main.loadFunGameTicket=async function(...args){const result=await loadTicket.apply(this,args);if(this.curTicket?.node?.isValid){const opacity=this.curTicket.node.getComponent(cc.UIOpacity)||this.curTicket.node.addComponent(cc.UIOpacity);opacity.opacity=0;for(const button of this.curTicket.node.getComponentsInChildren(cc.Button))button.interactable=false;}return result;};
 function skinGame(game){
  if(game.__workshopSkin)return;
  const background=game.node.getChildByName('bg');if(background){paint(background,'game-background');for(const child of background.children)child.active=false;}
  const settings=find(game.node,'closebtn');if(settings)paint(settings,'settings-button');
  const button=game.node.getChildByName('tipBtn');if(button){paint(button,'hint-button');oldChildren(button);label(button,'hint-caption','提示',112,68,35,0,37);}
  const safe=game.node.getChildByName('safeArea')||game.node;energy(safe);
  // Keep the original level label as the game logic's source, and display it
  // in the same typeface as the name and buttons, centered above the title.
  game.lvlLabel.node.parent.active=false;
  for(const old of game.lvlLabel.node.parent.children){const text=old.getComponent(cc.Label);if(text)text.enabled=false;const art=old.getComponent(cc.Sprite);if(art)art.enabled=false;}
  const level=label(safe,'level-caption','',240,44,0,0,27,blue);
  widget(level.node,{isAlignTop:true,isAlignHorizontalCenter:true,top:68,horizontalCenter:0});
  const follow=level.node.addComponent(FollowLevel);follow.value=level;follow.source=game.lvlLabel;
  game.__workshopSkin=true;
 }
 const Game=get('game.ts').game.prototype,gameStart=Game.start,updateTip=Game.updateTipBtn;
 Game.start=function(...args){skinGame(this);return gameStart.apply(this,args);};
 // Enter the puzzle directly; do not open the legacy cat transition panel.
 Game.showAnim=async function(){const opacity=this.getComponent(cc.UIOpacity);if(opacity)opacity.opacity=255;};
 Game.showTransition=async function(levelNode,level){
  this.isShowTransition=true;
  // Finish start() first, which initializes and hides the tool buttons.
  await Promise.resolve();
  if(!this.node?.isValid||!this.curMap?.node?.isValid)return;
  const map=this.curMap;map.breakIcon();this.showTip();
  const opacity=this.getComponent(cc.UIOpacity);if(opacity)opacity.opacity=255;
  await map.playShow();
  if(!this.node?.isValid||this.curMap!==map)return;
  if(level===1)map.showGuide();
  this.setHideBtnActive(true);this.tipNode.active=level!==1;this.isShowTransition=false;
 };
 Game.updateTipBtn=function(...args){const result=updateTip.apply(this,args);if(this.__workshopSkin){const button=this.node.getChildByName('tipBtn');if(button)oldChildren(button);}return result;};
 // Settings retain the original panel lifecycle and persistence handlers.
 const Settings=get('settingPanel.ts').default.prototype,settingsStart=Settings.start,settingsInit=Settings.init;
 const SettingsState=cc._decorator.ccclass('WorkshopSettingsState')(class extends cc.Component{
  update(){for(const row of this.rows||[]){const enabled=!!this.panel[row.state];if(row.last===enabled)continue;row.last=enabled;const g=row.graphics;g.clear();g.fillColor=color('#d4cbb8');g.roundRect(-63,-29,126,58,29);g.fill();g.fillColor=color(enabled?'#02b7ce':'#a4b2b8');g.roundRect(-63,-26,126,54,27);g.fill();g.fillColor=color('#eceef0');g.circle(enabled?35:-35,-1,25);g.fill();g.fillColor=cc.Color.WHITE;g.circle(enabled?35:-35,2,24);g.fill();}}
 });
 function skinSettings(panel){
  if(panel.__workshopPanel)return;
  const parent=panel.content;oldChildren(parent);const oldSprite=parent.getComponent(cc.Sprite);if(oldSprite)oldSprite.enabled=false;
  const asset=metadata.assets['settings-panel'].rect,width=600,height=width*asset.height/asset.width;
  const root=sprite(parent,'settings-panel','settings-panel',width,height);panel.__workshopPanel=root;
  const point=(x,y)=>[(x-.5)*width,(.5-y)*height];
  const caption=(key,text,x,y,w,h,size,tint=blue)=>label(root,key,text,w,h,...point(x,y),size,tint);
  caption('settings-title','设置',.48,.079,220,66,43,white);
  function hit(key,x,y,w,h,action){const node=new cc.Node(PREFIX+key);node.layer=root.layer;root.addChild(node);node.addComponent(cc.UITransform).setContentSize(w,h);node.setPosition(...point(x,y));node.addComponent(cc.Button);node.on(cc.Node.EventType.TOUCH_END,event=>{event.propagationStopped=true;action();});return node;}
  hit('settings-close',.922,.092,88,88,()=>panel.hideThis());
  const controller=root.addComponent(SettingsState);controller.panel=panel;controller.rows=[];
  for(const [key,text,state,method,y] of [['music','音乐','m_bMusicOn','onMusicBtnTap',.272],['audio','音效','m_bAudioOn','onAudioBtnTap',.463],['vibrate','震动','m_bVibrateOn','onVibrateBtnTap',.651]]){
   caption('settings-'+key,text,.47,y,160,64,34);
   const node=hit('settings-'+key+'-toggle',.77,y,145,86,()=>panel[method]());
   controller.rows.push({state,graphics:node.addComponent(cc.Graphics),last:null});
  }
  panel.__workshopHomeCaption=caption('settings-home',panel.isMain?'关闭设置':'返回主页',.575,.825,295,68,35,white);
  hit('settings-home-hit',.5,.825,435,112,()=>panel.isMain?panel.hideThis():panel.mainCall());
  caption('settings-version',panel.varsionLabel.string,.5,.925,220,30,17,color('#aba99e'));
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
  label(root,'hint-title','提示',220,64,...at(.49,.079),43,white);
  label(root,'hint-description','提示两张能拼一起的碎片。',510,64,...at(.5,.675),27,blue);
  label(root,'hint-get','获取',200,64,...at(.61,.83),37,white);
  for(const [key,x,y,w,h,action] of [['hint-close',.928,.097,90,90,()=>panel.hideThis()],['hint-get-hit',.5,.83,430,110,()=>panel.onNext()]]){
   const node=new cc.Node(PREFIX+key);node.layer=root.layer;root.addChild(node);node.addComponent(cc.UITransform).setContentSize(w,h);node.setPosition(...at(x,y));node.addComponent(cc.Button);node.on(cc.Node.EventType.TOUCH_END,event=>{event.propagationStopped=true;action();});
  }
 }
 Prop.start=function(...args){const result=propStart.apply(this,args);skinHint(this);return result;};
 Prop.init=function(...args){const result=propInit.apply(this,args);if(this.__workshopHint)skinHint(this);return result;};
 const Win=get('winPanel.ts').default.prototype,winStart=Win.start,winSetIcon=Win.setIcon,winLoadTicket=Win.loadFunGameTicket;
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
  root.addComponent(cc.BlockInputEvents);
  const at=(x,y)=>[(x-.5)*width,(.5-y)*height];
  label(root,'success-title','修复成功',width*.58,110,...at(.5,.19),65,white);
  const artifact=sprite(root,'success-artifact','work-mat',460,460,...at(.5,.465));panel.iconNode=artifact;
  label(root,'success-name',panel.nameLabel.string,width*.64,70,...at(.5,.718),30,blue);
  label(root,'success-next','下一关',width*.34,86,...at(.47,.825),47,white);
  label(root,'success-footer','游戏效果切勿当真，请爱护文物。',width*.86,45,...at(.5,.96),19,color('#fff1d1'));
  energy(root,()=>{if(user.energy<=0)panel.curTicket?.onPowerBtnClick();});
  for(const [key,x,y,w,h,action] of [['success-back',.09,.043,90,90,()=>panel.hideThis()],['success-next-hit',.5,.825,width*.62,height*.085,()=>panel.onNext()]]){
   const node=new cc.Node(PREFIX+key);node.layer=root.layer;root.addChild(node);node.addComponent(cc.UITransform).setContentSize(w,h);node.setPosition(...at(x,y));node.addComponent(cc.Button);node.on(cc.Node.EventType.TOUCH_END,event=>{event.propagationStopped=true;action();});
  }
  updateWinArtifact(panel);
 }
 Win.setIcon=function(...args){const result=winSetIcon.apply(this,args);updateWinArtifact(this);return result;};
 Win.start=function(...args){const result=winStart.apply(this,args);skinWin(this);return result;};
 Win.loadFunGameTicket=async function(...args){const result=await winLoadTicket.apply(this,args);if(this.curTicket?.node?.isValid){const opacity=this.curTicket.node.getComponent(cc.UIOpacity)||this.curTicket.node.addComponent(cc.UIOpacity);opacity.opacity=0;for(const button of this.curTicket.node.getComponentsInChildren(cc.Button))button.interactable=false;}return result;};
 const mapPrototype=get('gameMap.ts').gameMap.prototype,addMap=mapPrototype.addMapByNode;
 mapPrototype.addMapByNode=function(...args){const result=addMap.apply(this,args);const before=h.uiSkin.layout(this);
  const area=this.mapNode.getChildByName('movearea');if(area)paint(area,'work-mat');else{const mat=sprite(this.mapNode,'mat','work-mat',700,1200);full(mat);mat.setSiblingIndex(0);}
  const info=this.nameLabel.node.parent,plateParent=info.parent;
  const infoLayout=info.getComponent(cc.Layout);if(infoLayout)infoLayout.enabled=false;
  const center=info.getComponent(cc.UITransform).convertToNodeSpaceAR(this.mapNode.worldPosition);
  this.nameLabel.node.setPosition(center.x,this.nameLabel.node.position.y,this.nameLabel.node.position.z);
  if(!plateParent.getChildByName(PREFIX+'nameplate')){info.setPosition(info.position.x,info.position.y+24,info.position.z);const point=plateParent.getComponent(cc.UITransform).convertToNodeSpaceAR(this.nameLabel.node.worldPosition);const plate=sprite(plateParent,'nameplate','nameplate',560,560*255/2039,point.x,point.y);plate.setSiblingIndex(info.getSiblingIndex());}
  this.nameLabel.horizontalAlign=cc.Label.HorizontalAlign.CENTER;this.nameLabel.verticalAlign=cc.Label.VerticalAlign.CENTER;
  this.nameLabel.color=blue;this.nameLabel.isBold=true;this.nameLabel.useSystemFont=true;this.nameLabel.fontFamily='Microsoft YaHei';this.nameLabel.fontSize=27;this.nameLabel.lineHeight=34;this.nameLabel.overflow=cc.Label.Overflow.SHRINK;this.nameLabel.enableWrapText=false;this.nameLabel.enableOutline=false;
  snapshots.push({level:user.currentLevel,before,after:h.uiSkin.layout(this)});return result;
 };
}
