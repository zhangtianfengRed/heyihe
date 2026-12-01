import {createResourceLoader} from './resource-loader.js';
import {createLoadingMotion} from './loading-motion.js';
let IndicatorClass;
export function createLoadingIndicator(cc,parent,loading){
 if(!IndicatorClass)IndicatorClass=cc._decorator.ccclass('WorkshopLoadingIndicator')(class extends cc.Component{
  update(dt){
   const s=this.loading.state;this.time=(this.time||0)+dt;
   if(!s.failed)s.display=s.motion.tick(dt,s.progress===1);
   const g=this.graphics,left=-250,width=500;g.clear();
   g.fillColor=new cc.Color(107,60,30,255);g.roundRect(-270,-24,540,48,18);g.fill();
   g.fillColor=new cc.Color(244,224,183,255);g.roundRect(-265,-19,530,38,14);g.fill();
   g.fillColor=new cc.Color(205,178,131,255);g.roundRect(left,-12,width,24,9);g.fill();
   const filled=width*Math.max(.02,s.display);g.fillColor=s.failed?new cc.Color(193,104,67,255):new cc.Color(139,157,104,255);g.roundRect(left,-11,filled,22,Math.min(8,filled/2));g.fill();
   if(!s.failed&&s.display<1){g.fillColor=new cc.Color(239,226,170,155);g.circle(left+6+(Math.max(0,filled-12))*((this.time*.6)%1),0,5);g.fill();}
   this.caption.string=s.message+(s.failed?'':' '+Math.floor(s.display*100)+'%');
   if(s.display===1&&!s.finished){s.finished=true;cc.director.once(cc.Director.EVENT_AFTER_DRAW,()=>{for(const done of s.waiters.splice(0))done();});}
  }
 });
 const node=new cc.Node('WorkshopLoadingProgress');node.layer=parent.layer;parent.addChild(node);node.addComponent(cc.UITransform).setContentSize(580,140);
 node.setPosition(0,-cc.view.getVisibleSize().height*.18);
 const captionNode=new cc.Node('LoadingStage');captionNode.layer=parent.layer;node.addChild(captionNode);captionNode.addComponent(cc.UITransform).setContentSize(580,65);captionNode.setPosition(0,65);
 const caption=captionNode.addComponent(cc.Label);caption.useSystemFont=true;caption.fontSize=27;caption.lineHeight=36;caption.isBold=true;caption.color=new cc.Color(255,240,206,255);caption.horizontalAlign=cc.Label.HorizontalAlign.CENTER;caption.verticalAlign=cc.Label.VerticalAlign.CENTER;caption.enableWrapText=false;
 const controller=node.addComponent(IndicatorClass);controller.loading=loading;controller.graphics=node.addComponent(cc.Graphics);controller.caption=caption;controller.update(0);
 return node;
}
export function showStartupLoading(cc){
 const state={progress:.04,display:.03,motion:createLoadingMotion(),message:'正在准备',failed:false,finished:false,waiters:[]};
 const loading={state,setProgress(value,message){if(state.failed)return;state.progress=Math.max(state.progress,Math.min(1,value));if(message)state.message=message;},fail(message){state.failed=true;state.message=message;},waitForComplete(){return state.finished?Promise.resolve():new Promise(resolve=>state.waiters.push(resolve));}};
 const scene=new cc.Scene('WorkshopLoading'),canvasNode=new cc.Node('LoadingCanvas');canvasNode.layer=cc.Layers.Enum.UI_2D;scene.addChild(canvasNode);
 const view=canvasNode.addComponent(cc.UITransform),size=cc.view.getVisibleSize();view.setContentSize(size.width,size.height);
 const cameraNode=new cc.Node('LoadingCamera');canvasNode.addChild(cameraNode);cameraNode.setPosition(0,0,1000);
 const camera=cameraNode.addComponent(cc.Camera);camera.projection=cc.Camera.ProjectionType.ORTHO;camera.orthoHeight=size.height/2;camera.visibility=cc.Layers.Enum.UI_2D;camera.clearFlags=cc.Camera.ClearFlag.SOLID_COLOR;camera.clearColor=new cc.Color(176,94,43,255);
 canvasNode.addComponent(cc.Canvas).cameraComponent=camera;
 const background=new cc.Node('CurrentHomeBackground');background.layer=canvasNode.layer;canvasNode.addChild(background);const ui=background.addComponent(cc.UITransform);ui.setContentSize(size.width,size.height);const sprite=background.addComponent(cc.Sprite);sprite.sizeMode=cc.Sprite.SizeMode.CUSTOM;
 let frame=null,texture=null,imageAsset=null,lease=null;
 const initial=globalThis.__workshopStartupImage;
 function apply(asset,owned){if(frame)frame.destroy();if(texture)texture.destroy();if(imageAsset)imageAsset.destroy();imageAsset=owned?asset:null;texture=new cc.Texture2D();texture.image=asset;frame=new cc.SpriteFrame();frame.texture=texture;frame.packable=false;sprite.spriteFrame=frame;const scale=Math.max(size.width/asset.width,size.height/asset.height);ui.setContentSize(asset.width*scale,asset.height*scale);}
 if(initial)apply(new cc.ImageAsset(initial),true);
 createLoadingIndicator(cc,canvasNode,loading);
 cc.director.runSceneImmediate(scene);
 const resources=createResourceLoader(cc);
 const ready=resources.acquireImage('/editor/painted-assets-20261028/game-background.png').then(value=>{if(!cc.isValid(background,true)){value.release();return;}lease=value;apply(value.asset,false);}).catch(error=>console.warn('[StartupBackground]',error));
 background.once(cc.Node.EventType.NODE_DESTROYED,()=>{if(frame)frame.destroy();if(texture)texture.destroy();if(imageAsset)imageAsset.destroy();lease?.release();if(globalThis.__workshopStartupImage===initial)delete globalThis.__workshopStartupImage;});
 return Object.assign(loading,{ready});
}
