export const ENERGY_MAX=15;
export const ENERGY_INTERVAL_MS=2*60*1000;
const KEY='brain:energy-state';
export function createLocalEnergy({storage,now=()=>Date.now(),initial={}}){
 let saved;try{saved=JSON.parse(storage.getItem(KEY)||'null');}catch{}
 const number=Number.isFinite(saved?.energy)?saved.energy:Number.isFinite(initial.energy)?initial.energy:ENERGY_MAX;
 const stamp=Number.isFinite(saved?.updatedAt)?saved.updatedAt:initial.updatedAt;
 let value=Math.max(0,Math.min(ENERGY_MAX,Math.floor(number))),updatedAt=Number.isFinite(stamp)&&stamp>0?Math.min(stamp,now()):now();
 const save=()=>storage.setItem(KEY,JSON.stringify({energy:value,updatedAt}));
 function refresh(){
  const time=now();
  if(time<updatedAt){updatedAt=time;save();}
  if(value<ENERGY_MAX){const steps=Math.floor((time-updatedAt)/ENERGY_INTERVAL_MS);if(steps>0){value=Math.min(ENERGY_MAX,value+steps);updatedAt=value===ENERGY_MAX?time:updatedAt+steps*ENERGY_INTERVAL_MS;save();}}
  return value;
 }
 const api={
  get value(){return refresh();},get updatedAt(){refresh();return updatedAt;},
  set(next){
   refresh();if(!Number.isFinite(next))return value;
   const previous=value;value=Math.max(0,Math.min(ENERGY_MAX,Math.floor(next)));
   // The first spent point starts the recovery clock. Later spends retain
   // the partial interval; time spent at full energy cannot be banked.
   if((previous===ENERGY_MAX&&value<ENERGY_MAX)||value===ENERGY_MAX)updatedAt=now();
   save();return value;
  },
  add(amount){return api.set(api.value+Math.max(0,amount));},
  remainingSeconds(){refresh();return value===ENERGY_MAX?0:Math.max(0,Math.ceil((ENERGY_INTERVAL_MS-(now()-updatedAt))/1000));},
  bindUser(user){
   const sync=()=>{if(user.basic){user.basic.energy=value;user.basic.energyUpdateAt=updatedAt/1000;}};
   Object.defineProperties(user,{
    energy:{configurable:true,get(){const result=refresh();sync();return result;},set(next){api.set(next);sync();}},
    // Legacy server-clock writes must not restart or accelerate local recovery.
    energyUpdateAt:{configurable:true,get(){refresh();sync();return updatedAt/1000;},set(){sync();}}
   });sync();
  }
 };
 refresh();save();return api;
}
