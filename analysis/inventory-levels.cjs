const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const source=path.join(root,'extracted/wechat-wx47f02a2991c4baf9-v1/_subpackages_config_/subpackages/config/import/e3/e358a1fe-0fd3-41f4-a2a3-e15f857b1729.90c7d.json');
function find(value){if(Array.isArray(value)&&value.length&&value[0]?.prefab)return value;if(value&&typeof value==='object')for(const child of Object.values(value)){const result=find(child);if(result)return result;}}
const levels=find(JSON.parse(fs.readFileSync(source,'utf8')));
if(!levels)throw Error('level_arr missing');
const index=JSON.parse(fs.readFileSync(path.join(root,'evidence/bundle-resource-index.json'),'utf8'));
const prefabs=index.assets.filter(a=>/^prefab\/game\/gameLvl\d+$/.test(a.path));
const images=index.assets.filter(a=>a.type==='cc.ImageAsset'&&a.path.startsWith('Texture/gameMap/'));
const mapped=levels.map(level=>{const prefab=prefabs.find(a=>a.path==='prefab/game/'+level.prefab);return {...level,bundle:prefab?.bundle,prefabUUID:prefab?.uuid,prefabImport:prefab?.import,prefabImportLocal:prefab?.localImport??false};});
const summary={configuredLevels:levels.length,uniqueConfiguredPrefabs:new Set(levels.map(a=>a.prefab)).size,bundleGamePrefabs:prefabs.length,bundleGameImages:images.length,textureAssetRecords:index.assets.filter(a=>a.path.startsWith('Texture/gameMap/')).length,missingPrefabIndex:mapped.filter(a=>!a.prefabUUID).map(a=>a.level),localPrefabImports:mapped.filter(a=>a.prefabImportLocal).length,overflowRule:'Original local getLvlInfo: level 106 -> configuration 3, then repeat configurations 3..105. Online server may differ.',source,levels:mapped,imageCatalog:images};
fs.writeFileSync(path.join(root,'evidence/level-resource-report.json'),JSON.stringify(summary,null,2));
const columns=['level','name','block','seeds','prefab','bundle','prefabUUID','prefabImport','prefabImportLocal'];
const quote=value=>'"'+String(value??'').replaceAll('"','""')+'"';
fs.writeFileSync(path.join(root,'evidence/关卡与资源对应表.csv'),'\ufeff'+[columns.map(quote).join(','),...mapped.map(a=>columns.map(k=>quote(a[k])).join(','))].join('\r\n'));
console.log(JSON.stringify(Object.fromEntries(Object.entries(summary).filter(([k])=>!['levels','imageCatalog'].includes(k))),null,2));
