package com.qiwuxinsheng.preview;

import android.app.Activity;
import android.os.Bundle;
import android.view.View;
import android.webkit.*;
import android.net.Uri;
import java.io.*;
import java.util.*;

public final class MainActivity extends Activity {
  private WebView game;
  private static final String HOST="appassets.androidplatform.net";
  @Override public void onCreate(Bundle state) {
    super.onCreate(state);
    getWindow().getDecorView().setSystemUiVisibility(5894);
    game=new WebView(this);
    WebSettings settings=game.getSettings();
    settings.setJavaScriptEnabled(true);
    settings.setDomStorageEnabled(true);
    settings.setAllowFileAccess(false);
    settings.setAllowContentAccess(false);
    settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
    settings.setMediaPlaybackRequiresUserGesture(false);
    game.setWebChromeClient(new WebChromeClient());
    game.setWebViewClient(new WebViewClient(){
      @Override public boolean shouldOverrideUrlLoading(WebView view,WebResourceRequest request){return !HOST.equals(request.getUrl().getHost());}
      @Override public WebResourceResponse shouldInterceptRequest(WebView view,WebResourceRequest request){
        Uri url=request.getUrl();String path=url.getPath();
        if(!HOST.equals(url.getHost())||path==null||path.contains(".."))return missing();
        if(path.equals("/"))path="/index.html";
        if(path.equals("/api/editor/levels"))path="/level-data.json";
        try{
          String mime=mime(path);
          InputStream input=getAssets().open("game"+path);
          Map<String,String> headers=new HashMap<>();headers.put("Cache-Control","no-cache");headers.put("Access-Control-Allow-Origin","https://"+HOST);
          return new WebResourceResponse(mime,"UTF-8",200,"OK",headers,input);
        }catch(IOException e){return missing();}
      }
    });
    setContentView(game);
    game.loadUrl("https://"+HOST+"/index.html?apk=1");
  }
  private static WebResourceResponse missing(){return new WebResourceResponse("text/plain","UTF-8",404,"Not Found",Collections.emptyMap(),new ByteArrayInputStream(new byte[0]));}
  private static String mime(String path){
    String ext=path.substring(path.lastIndexOf('.')+1).toLowerCase(Locale.ROOT);
    switch(ext){case "js":return "application/javascript";case "json":return "application/json";case "html":return "text/html";case "css":return "text/css";case "png":return "image/png";case "jpg":case "jpeg":return "image/jpeg";case "webp":return "image/webp";case "svg":return "image/svg+xml";case "mp3":return "audio/mpeg";case "ogg":return "audio/ogg";case "wasm":return "application/wasm";default:return "application/octet-stream";}
  }
  @Override protected void onPause(){super.onPause();if(game!=null)game.onPause();}
  @Override protected void onResume(){super.onResume();if(game!=null)game.onResume();}
  @Override public void onBackPressed(){new android.app.AlertDialog.Builder(this).setMessage("退出游戏？").setPositiveButton("退出",new android.content.DialogInterface.OnClickListener(){public void onClick(android.content.DialogInterface dialog,int which){finish();}}).setNegativeButton("继续",null).show();}
  @Override protected void onDestroy(){if(game!=null){game.destroy();game=null;}super.onDestroy();}
}
