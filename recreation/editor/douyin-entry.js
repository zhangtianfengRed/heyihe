export function createDouyinEntry(runtime=globalThis){
 const tt=runtime.tt,store=runtime.localStorage;
 const preview=!tt&&['127.0.0.1','localhost','::1'].includes(runtime.location?.hostname);
 const pendingKey='brain:sidebar-pending',doneKey='brain:sidebar-returned';
 const desktopKey='brain:desktop-added';
 const state={desktopAdded:store.getItem(desktopKey)==='1',desktopSupported:false,sidebarSupported:false,sidebarDone:store.getItem(doneKey)==='1'};
 const listeners=new Set();const emit=()=>listeners.forEach(fn=>fn(state));
 const call=(name,options={})=>new Promise((resolve,reject)=>{
  if(typeof tt?.[name]!=='function'){reject(Error('请在支持此功能的抖音客户端中使用'));return;}
  tt[name]({...options,success:resolve,fail:error=>reject(Error(error?.errMsg||'操作未完成，请重试'))});
 });
 const checkDesktop=async()=>{if(!state.desktopSupported)return;try{const res=await call('checkShortcut');if(res?.status?.exist===true){state.desktopAdded=true;store.setItem(desktopKey,'1');}emit();}catch{}};
 const onShow=options=>{
  if(store.getItem(pendingKey)==='1'&&options?.launch_from==='homepage'&&options?.location==='sidebar_card'){
   state.sidebarDone=true;store.setItem(doneKey,'1');store.removeItem(pendingKey);emit();
  }
  checkDesktop();
 };
 tt?.onShow?.(onShow);
 try{onShow(tt?.getLaunchOptionsSync?.());}catch{}
 return {state,subscribe(fn){listeners.add(fn);fn(state);return()=>listeners.delete(fn);},
  async refresh(){
   state.desktopSupported=preview||(typeof tt?.addShortcut==='function'&&typeof tt?.checkShortcut==='function');
   state.sidebarSupported=preview;
   if(typeof tt?.checkScene==='function'&&typeof tt?.navigateToScene==='function'){
    try{const result=await call('checkScene',{scene:'sidebar'});state.sidebarSupported=result?.isExist===true;}catch{state.sidebarSupported=false;}
   }
   await checkDesktop();emit();
  },
  async addDesktop(){await call('addShortcut');await checkDesktop();},
  async goSidebar(){
   store.setItem(pendingKey,'1');
   try{await call('navigateToScene',{scene:'sidebar'});}catch(error){store.removeItem(pendingKey);throw error;}
  },
  dispose(){tt?.offShow?.(onShow);listeners.clear();}
 };
}
