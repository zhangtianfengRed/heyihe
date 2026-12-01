import fs from 'node:fs';
import assert from 'node:assert/strict';
const source=fs.readFileSync(new URL('../recreation/editor/douyin-ads.js',import.meta.url),'utf8');
const {createDouyinAds,douyinConfig}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
assert.equal(douyinConfig.appId,'ttd651a0ec4837399007');
assert.equal(douyinConfig.rewardedVideoAdUnitId,'23gkg8gnki3n4bxtok');
for(const complete of [true,false]){
 let close,error,creates=0;
 const service=createDouyinAds({tt:{createRewardedVideoAd(options){creates++;assert.equal(options.adUnitId,douyinConfig.rewardedVideoAdUnitId);return {onClose(fn){close=fn;},onError(fn){error=fn;},offClose(){},offError(){},show:async()=>{},load:async()=>{}};}}});
 const request=service.watchRewarded();assert.equal(request,service.watchRewarded());
 close({isEnded:complete});assert.equal((await request).completed,complete);assert.equal(creates,1);
 const next=service.watchRewarded();error({errMsg:'load failed'});await assert.rejects(next,/load failed/);
}
assert.equal((await createDouyinAds({location:{hostname:'127.0.0.1'}}).watchRewarded()).completed,true);
assert.equal((await createDouyinAds({location:{hostname:'example.com'}}).watchRewarded()).completed,false);
await assert.rejects(createDouyinAds({tt:{}}).watchRewarded(),/不支持/);
const stored=new Map(),storage={getItem:key=>stored.get(key),setItem:(key,value)=>stored.set(key,value)};
const streamer=createDouyinAds({tt:{},localStorage:storage});
assert.equal(streamer.getAdsEnabled(),true);assert.throws(()=>streamer.setAdsEnabled(false),/主播/);
stored.set('brain:streamer-ads-enabled','0');await assert.rejects(streamer.watchRewarded(),/不支持/);
stored.set('brain:streamer-enabled','1');streamer.setAdsEnabled(false);
assert.deepEqual(await streamer.watchRewarded(),{completed:true,preview:false,streamer:true});
assert.equal(createDouyinAds({tt:{},localStorage:storage}).getAdsEnabled(),false);
streamer.setAdsEnabled(true);await assert.rejects(streamer.watchRewarded(),/不支持/);
console.log('PASS: IDs, completed, cancelled, failed, duplicate click, localhost-only preview, unsupported SDK');
console.log('PASS: streamer-only ad switch, disabled returns completion, persisted setting, re-enable restores SDK path, ordinary users cannot bypass');
