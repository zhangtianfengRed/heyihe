const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),out=path.join(root,'.build-cache/energy-ui-review');
const engine=path.join(process.env.COCOS_CREATOR_HOME||path.join(process.env.ProgramData,'Cocos/editors/Creator/3.8.8'),'resources/resources/3d/engine');
const resourceBundles=require('../tools/build-resource-bundles.cjs').build(root,path.join(out,'resources'));
require('../tools/prepare-minigame.cjs').prepare({root,out:path.join(out,'game'),resourceURL:'https://gamecasual.redtianfeng.xyz/v0010/',typescript:require(path.join(engine,'node_modules/typescript')),resourceBundles});
console.log('Prepared isolated UI review in .build-cache/energy-ui-review; release packages unchanged.');
