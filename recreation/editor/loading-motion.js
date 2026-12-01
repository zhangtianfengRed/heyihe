// Cosmetic progress, intentionally independent from download percentages.
// Uneven bursts reach 99% quickly; only actual readiness permits 100%.
export function createLoadingMotion(){
 const stops=[[0,.03],[.22,.30],[.40,.34],[.72,.67],[1.02,.72],[1.28,.86],[1.85,.90],[2.12,.97],[2.65,.99]];
 let elapsed=0,value=.03,finishTime=0,finishFrom=null;
 return {tick(dt,ready){
  dt=Math.max(0,dt||0);
  if(ready){if(finishFrom===null)finishFrom=value;finishTime+=dt;value=finishFrom+(1-finishFrom)*Math.min(1,finishTime/.12);return value;}
  elapsed+=dt;
  for(let i=1;i<stops.length;i++)if(elapsed<stops[i][0]){const a=stops[i-1],b=stops[i],t=(elapsed-a[0])/(b[0]-a[0]),ease=t*t*(3-2*t);value=Math.max(value,a[1]+(b[1]-a[1])*ease);return value;}
  value=.99;return value;
 }};
}
