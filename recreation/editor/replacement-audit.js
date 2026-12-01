const status=document.querySelector('#status'),grid=document.querySelector('#grid');
try{
 const levels=await(await fetch(new URLSearchParams(location.search).has('staging')?'/custom-levels/assets/staging-levels.json':'/api/editor/levels')).json(),catalog=await(await fetch('/api/editor/catalog')).json(),original=new Map(catalog.map(l=>[l.level,l.block]));
 const deadline=Date.now()+90000;let engine;
 while(!(engine=document.querySelector('#engine').contentWindow.__heyihe?.editor)){if(Date.now()>deadline)throw Error('引擎加载超时');await new Promise(r=>setTimeout(r,200));}
 const results=[];
 for(const l of levels.filter(l=>l.level<=105).sort((a,b)=>a.level-b.level)){
  const card=document.createElement('article'),img=new Image(),name=document.createElement('div'),result=document.createElement('small');img.src=l.image;name.textContent=`${l.level}. ${l.name}`;card.append(img,name,result);grid.append(card);
  try{await img.decode();const pieces=engine.preview(l);if(pieces.length!==l.block||l.block!==original.get(l.level))throw Error(`数量不符 ${pieces.length}/${l.block}`);result.textContent=`✓ ${pieces.length} 块 · ${l.outline.length} 轮廓点`;results.push({level:l.level,passed:true,pieces:pieces.length,width:img.naturalWidth,height:img.naturalHeight});}
  catch(e){result.textContent='失败：'+e.message;result.style.color='#b33';results.push({level:l.level,passed:false,error:e.message});}
  status.textContent=`已校验 ${results.length}/${levels.length} 关`;await new Promise(r=>setTimeout(r,0));
 }
 const report={at:new Date().toISOString(),total:results.length,passed:results.filter(r=>r.passed).length,levels:results};await fetch('/validation/replacement-results',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(report)});status.textContent=`完成：${report.passed}/${report.total} 关图片加载与原引擎切片通过；碎片数与原始关卡一致。`;
}catch(e){status.textContent='校验失败：'+e.message;}
