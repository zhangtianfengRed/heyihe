# 抖音小游戏构建

在项目根目录双击 `build-douyin.cmd`，或运行 `node tools/build-douyin.cjs`。
需要 Node.js 和 Cocos Creator 3.8.8；非默认安装位置通过环境变量
`COCOS_CREATOR_HOME` 指定。输出目录相对于项目，不依赖项目所在盘符。

每次构建自动创建新的 `dist/douyin/vNNNN/`，不覆盖旧版本：

- `game/`：导入抖音开发者工具。构建会检查首包不包含关卡图片、音乐和完整关卡配置，并检查首包不超过 4 MiB。当前首页木纹底图的 128 像素宽启动缩略图会以内嵌数据随代码打包，避免网络加载前黑屏；正式美术仍从远程 Bundle 加载。
- `resources/`：手动上传这个目录的**内容**到 `https://gamecasual.redtianfeng.xyz/vNNNN/`。
- `bundle-report.json`：新增资源的 Bundle 分组清单。
- `UPLOAD.txt`：本次版本的上传说明。

上传时保留 `resources/` 下面的 `original/`、`bundles/` 目录层级。
包体和上传目录必须使用同一个版本号。

## Bundle 和按需加载

构建会按 `recreation/editor/retired-art-policy.js` 的明确清单，从导出的 original 中剔除已被新皮肤/当前关卡图片完全替换的独立旧图。目前 122 张、约 71.8 MiB；源始发布 Bundle 不改动，共享图集不整张删除。旧预制体必要的图片尺寸依赖由 `retired-art-loader.js` 在本地提供透明画布，无需下载旧 native 图。报告输出为 `resources/original/retired-art-report.json`。此机制保留反序列化依赖，并非已完全重建原版场景；清单外仍在使用的图片继续正常加载。

网页及 APK 使用同一剔除规则。必须同步部署本次代码及资源，不能只替换资源目录而继续使用缺少本地替代加载器的旧包。

`original/` 是场景、预制体、音频等仍在使用的既有 Cocos Bundle。
新增美术不再整份复制编辑器目录，而是导出为 Cocos 3.x 的 JsonAsset、
ImageAsset Bundle 配置、import 数据和 native 图片：

- `bundles/workshop-ui/`：当前皮肤清单中引用的公共界面图片。
- `bundles/level-catalog/`：轻量关卡目录，不包含完整轮廓配置或图片数据。
- `bundles/level-001/` 等：各关的完整配置和对应图片。

运行时使用 `assetManager.loadBundle` 挂载，再使用 `bundle.load` 加载
单个 JsonAsset 或 ImageAsset。不使用 `loadAll`、`loadDir` 或整包预加载。
第一关只需公共 UI、关卡目录和第一关资源，不会下载其他关图片。
关卡重复访问时也可使用 Cocos 小游戏平台的本地文件缓存。

## 内存管理

公共 UI 共享同文件纹理，保留供当前会话复用。首页动态生成的道具描边
纹理随节点销毁清理；同一张图片并发加载只创建一个原图资源。

关卡纹理使用最近 3 张缓存，仍被地图或结果界面引用的资源受到保护，
不强制释放。淘汰时销毁 SpriteFrame、Texture2D 并归还 ImageAsset 引用，
同时清除该关动态加载的轮廓数据。Bundle 元数据缓存上限为 6 个，正在
使用或加载的 Bundle 暂不淘汰。不对共享的原版 Bundle 调用 `releaseAll`。

浏览器调试对象 `window.__heyihe.resourceStats()` 可查看纹理缓存和引用数量。

## 检查

`node analysis/test-resource-lifetime.mjs` 验证并发加载、失败重试、重复释放、
连续访问和缓存淘汰。

`node analysis/test-resource-bundles-browser.cjs --gameplay` 使用本机 Chrome
和 Playwright 验证真实 Cocos Bundle 的加载、第一关请求范围以及连续切关
和返回首页的 GPU 纹理内存。可通过 `PLAYWRIGHT_MODULE` 和 `CHROME_PATH`
指定本机测试依赖；这些依赖和路径不会写入游戏包体。

上述测试不能替代抖音开发者工具及真机验证。构建工具不会上传资源或保存上传凭据。

启动前会优先执行原版 UTF-8 兼容模块，适配没有 `TextDecoder` 的真机。
加载阶段使用当前首页实际的 `game-background.png`，不是旧的蓝色工坊背景；
在首页及道具准备完毕后移除加载遮罩。

主播工具增加“广告：开启/关闭”按钮，默认开启。关闭后，共用激励视频接口
直接返回完成，提示、加时和体力奖励流程仍按原有规则执行。开关存储在本地，
只有十次点击设置标题解锁主播权限后才可操作；普通玩家不能通过这个开关跳过广告。
