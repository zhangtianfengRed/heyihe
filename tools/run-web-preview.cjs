const http=require('node:http'),cp=require('node:child_process'),path=require('node:path');
const url='http://127.0.0.1:7468/';
const request=http.get(url+'RestoreBootstrap.js',response=>{
 let body='';response.setEncoding('utf8');response.on('data',chunk=>body+=chunk);
 response.on('end',()=>{
  if(response.statusCode===200&&body.includes('RestoreBootstrap')){
   console.log('Game preview is already running. Reusing '+url);
   console.log('Build complete. Refresh the browser to load the latest version.');
  }else{console.error('Port 7468 is occupied by another service. No service was stopped.');process.exitCode=1;}
 });
});
request.setTimeout(3000,()=>request.destroy(new Error('Preview check timed out')));
request.on('error',error=>{
 if(error.code!=='ECONNREFUSED'){console.error(error.message);process.exitCode=1;return;}
 const child=cp.spawn(process.execPath,[path.resolve(__dirname,'../recreation/serve.cjs'),'--offline','--port','7468'],{stdio:'inherit',windowsHide:true});
 child.on('error',error=>{console.error(error.message);process.exitCode=1;});
 child.on('exit',code=>{process.exitCode=code||0;});
});
