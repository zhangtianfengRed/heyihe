export const douyinConfig=Object.freeze({appId:'ttd651a0ec4837399007',rewardedVideoAdUnitId:'23gkg8gnki3n4bxtok'});

// Only ordinary localhost previews may bypass the native rewarded-video SDK.
export function createDouyinAds(runtime=globalThis){
 let pending=null;
 const tt=runtime.tt;
 const allowed=()=>runtime.localStorage?.getItem('brain:streamer-enabled')==='1';
 const enabled=()=>!allowed()||runtime.localStorage?.getItem('brain:streamer-ads-enabled')!=='0';
 return {
  config:douyinConfig,
  getAdsEnabled:enabled,
  setAdsEnabled(value){if(!allowed())throw Error('请先开启主播模式');runtime.localStorage.setItem('brain:streamer-ads-enabled',value?'1':'0');},
  watchRewarded(){
   if(pending)return pending;
   if(!enabled())return Promise.resolve({completed:true,preview:false,streamer:true});
   if(!tt){
    const host=runtime.location?.hostname;
    return Promise.resolve({completed:['localhost','127.0.0.1','::1'].includes(host),preview:true});
   }
   if(typeof tt.createRewardedVideoAd!=='function')return Promise.reject(Error('当前环境暂不支持激励视频'));
   pending=new Promise((resolve,reject)=>{
    let ad,settled=false;
    const finish=(error,result)=>{
     if(settled)return;settled=true;
     if(ad){ad.offClose?.(onClose);ad.offError?.(onError);}
     if(error)reject(error);else resolve(result);
    };
    const onClose=result=>finish(null,{completed:result?.isEnded===true,preview:false});
    const onError=error=>finish(Error(error?.errMsg||'视频暂时无法播放，请稍后重试'));
    try{
     ad=tt.createRewardedVideoAd({adUnitId:douyinConfig.rewardedVideoAdUnitId});
     ad.onClose(onClose);ad.onError(onError);
     Promise.resolve().then(()=>ad.show()).catch(async()=>{if(settled)return;await ad.load();if(!settled)await ad.show();}).catch(onError);
    }catch(error){onError(error);}
   }).finally(()=>{pending=null;});
   return pending;
  }
 };
}
