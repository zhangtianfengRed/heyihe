import {ENERGY_MAX} from './local-energy.js';
export function createEnergyReward({ads,energy}){
 let pending=false;
 return {async claim(isActive=()=>true){
  if(pending)return {status:'busy'};
  if(energy.value>=ENERGY_MAX)return {status:'full'};
  pending=true;
  try{
   const result=await ads.watchRewarded();
   if(!isActive())return {status:'inactive'};
   if(!result.completed)return {status:'cancelled'};
   const previous=energy.value;energy.add(ENERGY_MAX);
   return {status:'granted',count:energy.value-previous};
  }finally{pending=false;}
 }};
}
