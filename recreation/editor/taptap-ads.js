export function createTapTapAds({tap,adUnitId}){
 let ad;
 let pending;
 return {
  getAdsEnabled:()=>true,
  watchRewarded(){
   if(pending)return Promise.reject(Error('激励视频正在播放'));
   if(!adUnitId||typeof tap?.createRewardedVideoAd!=='function'){
    return Promise.reject(Error('当前环境暂不支持激励视频'));
   }
   pending=new Promise((resolve,reject)=>{
    let settled=false;
    const finish=(error,result)=>{
     if(settled)return;
     settled=true;
     ad?.offClose(onClose);
     ad?.offError(onError);
     if(error)reject(error);
     else resolve(result);
    };
    const onClose=result=>finish(null,{completed:result?.isEnded===true,preview:false});
    const onError=error=>finish(Error(error?.errMsg||error?.message||'视频暂时无法播放'));
    try{
     ad??=tap.createRewardedVideoAd({adUnitId});
     ad.onClose(onClose);
     ad.onError(onError);
     Promise.resolve().then(()=>ad.show()).catch(async()=>{
      if(settled)return;
      await ad.load();
      if(!settled)await ad.show();
     }).catch(onError);
    }catch(error){onError(error);}
   }).finally(()=>{pending=null;});
   return pending;
  }
 };
}
