const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const root=path.resolve(__dirname,'..'),project=path.join(root,'recreation/android-preview');
const runtime='E:/unity/2021.3.14f1c1/Editor/Data/PlaybackEngines/AndroidPlayer';
const jdk=runtime+'/OpenJDK',sdk=runtime+'/SDK',bt=sdk+'/build-tools/30.0.2',android=sdk+'/platforms/android-30/android.jar';
const out=path.join(root,'output/apk'),build=path.join(project,'build'),assets=path.join(build,'assets/game');
// Compile current sources before copying; the Douyin output and config are untouched.
cp.execFileSync(process.execPath,[path.join(__dirname,'build-web.cjs')],{cwd:root,stdio:'inherit',windowsHide:true});
// Only clear the generated staging folder, never the source assets.
if(!path.resolve(assets).startsWith(path.resolve(project)+path.sep))throw Error('Unsafe staging path');
fs.rmSync(assets,{recursive:true,force:true});
for(const d of [out,build,assets,path.join(build,'classes'),path.join(build,'dex')])fs.mkdirSync(d,{recursive:true});
const env={...process.env,JAVA_HOME:jdk,PATH:jdk+'/bin;'+process.env.PATH};
const run=(file,args)=>{console.log(path.basename(file),args[0]);const local=args.map(a=>a.startsWith(root)?path.relative(project,a):a);cp.execFileSync(file,local,{cwd:project,env,stdio:'inherit',windowsHide:true});};
function copy(from,to){fs.cpSync(from,to,{recursive:true});}
const web=path.join(root,'recreation/cocos-3.8.8/build/web'),native=path.join(root,'recreation/cocos-3.8.8/native');
for(const name of ['index.html','RestoreBootstrap.js','settings.json','engine-web'])copy(path.join(web,name),path.join(assets,name));
for(const name of ['original','vendor'])copy(path.join(web,name),path.join(assets,name));
fs.mkdirSync(path.join(assets,'editor'),{recursive:true});
for(const name of fs.readdirSync(path.join(root,'recreation/editor')).filter(n=>n.endsWith('.js')||n==='painted-assets-20261028'))copy(path.join(root,'recreation/editor',name),path.join(assets,'editor',name));
const levels=JSON.parse(fs.readFileSync(path.join(root,'recreation/custom-levels/levels.json'),'utf8'));
fs.mkdirSync(path.join(assets,'custom-levels/assets'),{recursive:true});
for(const image of new Set(levels.map(l=>l.image))){
 if(image.startsWith('data:'))continue;
 const relative=image.replace(/^\//,'');
 const source=image.startsWith('/editor-assets/')?path.join(root,'restored-assets',image.slice(15)):path.join(root,'recreation',relative);
 const target=path.join(assets,relative);fs.mkdirSync(path.dirname(target),{recursive:true});copy(source,target);
}
copy(path.join(root,'recreation/custom-levels/levels.json'),path.join(assets,'level-data.json'));
// Legacy art was pruned by the shared web build before staging.
console.log('Offline assets copied');
run(jdk+'/bin/javac.exe',['-encoding','UTF-8','-source','8','-target','8','-bootclasspath',android,'-d',build+'/classes',project+'/src/com/qiwuxinsheng/preview/MainActivity.java']);
const classes=fs.readdirSync(build+'/classes/com/qiwuxinsheng/preview').filter(n=>n.endsWith('.class')).map(n=>build+'/classes/com/qiwuxinsheng/preview/'+n);
run(jdk+'/bin/java.exe',['-cp',bt+'/lib/d8.jar','com.android.tools.r8.D8','--min-api','26','--lib',android,'--output',build+'/dex',...classes]);
const unsigned=build+'/unsigned.apk',aligned=build+'/aligned.apk',keystore=project+'/preview.keystore',apk=out+'/NaoziGenbushang-offline.apk';
run(bt+'/aapt.exe',['package','-f','-M',project+'/AndroidManifest.xml','-I',android,'-F',unsigned]);
copy(build+'/dex/classes.dex',build+'/classes.dex');
run(jdk+'/bin/jar.exe',['uf',unsigned,'-C',build,'classes.dex','-C',build,'assets']);
run(bt+'/zipalign.exe',['-f','4',unsigned,aligned]);
if(!fs.existsSync(keystore))run(jdk+'/bin/keytool.exe',['-genkeypair','-keystore',keystore,'-storepass','android','-keypass','android','-alias','preview','-dname','CN=Qiwuxinsheng Local Preview','-keyalg','RSA','-keysize','2048','-validity','10000']);
const candidate=apk+'.pending.apk';
run(jdk+'/bin/java.exe',['-jar',bt+'/lib/apksigner.jar','sign','--ks',keystore,'--ks-key-alias','preview','--ks-pass','pass:android','--key-pass','pass:android','--out',candidate,aligned]);
run(jdk+'/bin/java.exe',['-jar',bt+'/lib/apksigner.jar','verify','--verbose',candidate]);
fs.renameSync(candidate,apk);
run(bt+'/aapt.exe',['dump','badging',apk]);
console.log('APK:',apk,'bytes:',fs.statSync(apk).size);
