# 合一合本地网页版

关卡编辑器：[本地关卡工坊](http://127.0.0.1:7457/level-editor.html)，支持浏览原关卡、换图、轮廓与孔洞编辑、6～60块切割预览、保存覆盖和新增关卡。详见 `关卡编辑器说明.md`。

工程：`D:\rev\projects\合一合\recreation\cocos-3.8.8`

用 Cocos Creator **3.8.8** 打开，入口 `assets/Restore.scene`。原发布引擎为 **3.8.5**。当前资产保留发布 Bundle 形式，运行时加载原始场景、预制体、脚本和关卡配置；尚非完整原始编辑器资产工程。

启动已构建网页：

```powershell
& 'E:\nodejs\node.exe' 'D:\rev\projects\合一合\recreation\serve.cjs'
```

打开 http://127.0.0.1:7457/ 。已有服务时无需重复启动。它仅监听本机，缺少的 remote 静态资源会从原 CDN 按需下载并缓存；首次进入未缓存关卡需要网络。

重新编译页面和启动脚本：

```powershell
& 'E:\nodejs\node.exe' 'D:\rev\projects\合一合\analysis\build-web.cjs'
```

引擎通过安装目录中的官方 ccbuild 编译。已有引擎产物时直接复用。所需模块包括 legacy-pipeline 和 physics-2d-framework；不能删除后者，原关卡使用其中的碰撞轮廓数据。引擎 class 转换用于兼容原版 ES5 组件构造方式。

`assets/RestoreBootstrap.ts` 是网页平台适配层。原发布模块在 `native/vendor/original-definitions.js`；可读静态模块在项目上级的 `analysis/modules`。Bundle 在 `native/original`，资源索引见 `evidence/bundle-resource-index.json`。

离线访客进度保存在浏览器 localStorage。本地版本不接入原账户、广告、分享和业务服务端；未取得服务端计时参数，暂不计时。当前已验证第一关拖动、合并、通关结算及第二关加载，尚未验证所有关卡。

动画采用原微信 JSON 文档加 bin 分块，由网页下载适配器构造 CCON；不应把 CCON 二进制文件当 JSON 解析。WebGL1 用于保留原版仅提供 GLSL1 的效果文件。窄屏画面保持原版 720×1560 设计比例。

2026-10-26 全量资源补齐：已按已取得的7个 Bundle 版本表保存322个 import 文件、409个原生格式文件及12个动画bin，共743个源文件、80,989,708字节。当前已切换为 --offline 服务器，禁止 CDN 回退；716条UUID资源记录（706个唯一UUID）加载通过，114个关卡预制体均实例化成功。2个启动图悬空引用通过原图集2×2像素区域无损提取与元数据重建修复，单独记录 provenance。

资源目录：http://127.0.0.1:7457/resource-gallery.html
完整下载清单：../evidence/bundle-completion-report.json
运行审计：../validation/bundle-runtime-audit.json
可读资源导出：../restored-assets（138张PNG、17个MP3、1个粒子plist；其中1张2×2 PNG为原图集无损提取）。compiled-imports为708份逐资源拆分记录，含两个显式重建的包装记录，仍为发布序列化格式。完整编辑器资产转换尚未完成。

settings另声明gm分包，未在原包缓存取得，当前运行流程也未引用。上述全量结论限定于已取得的7个Bundle，不包含未知的gm分包、未发布素材或服务端数据。

重做全量补齐与导出依次运行 analysis/complete-bundles.cjs、restore-splash-reference.cjs、inventory-bundles.cjs、inventory-levels.cjs、export-readable-resources.cjs、build-resource-gallery.cjs。审计地址为 http://127.0.0.1:7457/?audit=1，完成后自动把结果保存到validation。离线启动命令在serve.cjs后增加 --offline。
