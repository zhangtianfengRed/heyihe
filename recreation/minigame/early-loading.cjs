// Draw only before Cocos takes ownership of GL. Never overwrite engine state
// from an independent animation loop.
exports.show=function(platform,scope,background){
 return new Promise(resolve=>{
  let gl,image,settled=false;
  const finish=()=>{if(settled)return;settled=true;resolve();};
  try{
   const canvas=scope.canvas||(scope.window&&scope.window.canvas)||(scope.GameGlobal&&scope.GameGlobal.screencanvas);
   if(!canvas){finish();return;}
   const info=platform.getSystemInfoSync(),ratio=info.pixelRatio||1;
   canvas.width=Math.round((info.screenWidth||info.windowWidth)*ratio);canvas.height=Math.round((info.screenHeight||info.windowHeight)*ratio);
   gl=canvas.getContext('webgl',{alpha:false,antialias:false});if(!gl){finish();return;}
   gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(.69,.37,.17,1);gl.clear(gl.COLOR_BUFFER_BIT);
   image=platform.createImage();
   image.onload=()=>{
    if(settled)return;
    let program,vertex,fragment,buffer,texture,position=-1,uv=-1;
    try{
     const shader=(type,source)=>{const result=gl.createShader(type);gl.shaderSource(result,source);gl.compileShader(result);if(!gl.getShaderParameter(result,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(result));return result;};
     vertex=shader(gl.VERTEX_SHADER,'attribute vec2 p;attribute vec2 u;varying vec2 v;void main(){v=u;gl_Position=vec4(p,0.,1.);}');
     fragment=shader(gl.FRAGMENT_SHADER,'precision mediump float;varying vec2 v;uniform sampler2D t;void main(){gl_FragColor=texture2D(t,v);}');
     program=gl.createProgram();gl.attachShader(program,vertex);gl.attachShader(program,fragment);gl.linkProgram(program);gl.useProgram(program);
     const screenRatio=canvas.width/canvas.height,imageRatio=background.width/background.height;
     const us=screenRatio<imageRatio?screenRatio/imageRatio:1,vs=screenRatio>imageRatio?imageRatio/screenRatio:1,left=(1-us)/2,right=1-left,bottom=(1-vs)/2,top=1-bottom;
     buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,left,bottom,1,-1,right,bottom,-1,1,left,top,1,1,right,top]),gl.STATIC_DRAW);
     position=gl.getAttribLocation(program,'p');uv=gl.getAttribLocation(program,'u');gl.enableVertexAttribArray(position);gl.enableVertexAttribArray(uv);gl.vertexAttribPointer(position,2,gl.FLOAT,false,16,0);gl.vertexAttribPointer(uv,2,gl.FLOAT,false,16,8);
     texture=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texture);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.uniform1i(gl.getUniformLocation(program,'t'),0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.flush();
     scope.__workshopStartupImage=image;
    }catch(error){console.warn('[StartupBackground]',error);}
    finally{
     if(position>=0)gl.disableVertexAttribArray(position);if(uv>=0)gl.disableVertexAttribArray(uv);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.bindTexture(gl.TEXTURE_2D,null);gl.bindBuffer(gl.ARRAY_BUFFER,null);gl.useProgram(null);if(texture)gl.deleteTexture(texture);if(buffer)gl.deleteBuffer(buffer);if(program)gl.deleteProgram(program);if(vertex)gl.deleteShader(vertex);if(fragment)gl.deleteShader(fragment);finish();
    }
   };
   image.onerror=finish;image.src=background.data;
   setTimeout(finish,1000);
  }catch(error){console.warn('[StartupBackground]',error);finish();}
 });
};
