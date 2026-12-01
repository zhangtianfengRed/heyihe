# 合一合：当前状态

## 2026-10-27 关卡工坊
- 新增本地关卡编辑器 recreation/level-editor.html、editor/app.js、editor/style.css、editor/game-adapter.js 和 editor-api.cjs。支持原105关浏览/读取原轮廓、图片上传、外轮廓/孔洞编辑、6～60块切割预览、覆盖保存、复制/新增、JSON导入导出、草稿与上次保存备份。
- 保存数据位于 recreation/custom-levels/levels.json，原Bundle不改；新增106示例关。启动脚本加载覆盖配置并在运行时设置Sprite和碰撞轮廓；试玩入口 ?customLevel=106。引擎桥 ?editorBridge=1 仅加载原模块/Bundle，不进入游戏场景。
- assetOrigin改为当前页面origin，服务支持 --port，仍只监听127.0.0.1。试玩启动不写常规preview-state。
- 用户要求单独存D盘：独立版 D:/合一合关卡编辑器，约193MiB，内含Node、原版Bundle、Web引擎、原图与配置；双击启动关卡编辑器.cmd，端口7467。原工程服务7457保留。
- 已通过原关卡载入、原第2关参数修改和保存、新增106关保存、孔洞编辑切割、游戏内106关渲染；原第2关测试覆盖在交付前移除。切割测试 analysis/test-level-editor.cjs 覆盖6/20/60块、有/无孔洞、确定性、面积保持与非法存盘字段。未验证全部原关卡通关。
- 发布格式资源仍保留原状，编辑器不生成Creator原生.prefab。

更新日期：2026-10-26（Asia/Shanghai）

## 已确认的来源与版本
- 用户授权分析、复用提供的游戏；要求使用原版素材、配置、代码恢复网页版，编辑器指定 Cocos Creator 3.8.8。
- 微信 AppID wx47f02a2991c4baf9，缓存版本目录 1。7 个原包完整保存在 input/wechat-wx47f02a2991c4baf9-v1；SHA256 见 evidence/wechat-packages-manifest.csv。
- 已解密、解包 39 个文件，原始缓存未更改。提取目录 extracted/wechat-wx47f02a2991c4baf9-v1，清单与哈希见其中 unpack-report.json。
- game.js 明确包含 game:wx_hyh、name:合一合。发布引擎精确版本 3.8.5（settings 和引擎 VERSION 双重依据），重建引擎 3.8.8。
- 已静态提取 109 个命名 System 模块，见 analysis/modules 与 evidence/system-modules.json。保留原始 CommonJS 工厂闭包，运行定义见工程 native/vendor/original-definitions.js。

## 当前工程与运行状态
- 工程 recreation/cocos-3.8.8，入口 assets/Restore.scene，脚本 RestoreBootstrap.ts。编辑器已导入并打开。
- 使用官方安装目录中 @cocos/ccbuild 编译 3.8.8 Web 引擎，产物 build/web；不是仅替换截图的仿制页面。
- 本地服务器 recreation/serve.cjs，监听 127.0.0.1:7457。网页 http://127.0.0.1:7457/。
- 目前启动仍有渲染兼容错误，尚未验证完整开始、拼合、胜负、重开闭环。不能称为已完成可玩版本。
- 已修复：场景脚本 UUID 压缩引用、SWC 扩展名解析、原版模块闭包依赖、Bundle 类注册、CCON 动画封装。
- 原版脚本为 ES5 super.call；3.8.8 编译产物必须显式降低 class（Chrome49 本身支持 class，仅设 targets 不够）。analysis/build-web.cjs 已强制 transform-classes。
- 正在改为与原版 settings 一致的 legacy-pipeline（之前模板只有 custom-pipeline，导致 Canvas batcher 为 null）；编译日志 evidence/engine-legacy-build.log。
- 原版 shader 仅含 GLSL1；网页版启动时选择 WebGL1，保留原效果数据。

## Bundle 恢复事实与边界
- 工程 native/original 已恢复 config、internal、main、remote、resources、Script_bundle、start-scene 的配置与本地已取得资源。
- remote 配置索引有 796 个 UUID、627 个路径、131 个打包 import；这些是索引数，不代表所有资源已下载。当前 remote 本地仅约 78 个文件。
- remote 类型包含动画、音频、SpriteFrame、ImageAsset、Texture2D、LabelAtlas、Prefab；resources 也有材质、效果、预制体；start-scene 有原始场景。
- 保留 UUID、paths、类型和引用关系，未用猜测素材替代。
- 原始微信 gamecaches 保存于 input/wechat-gamecaches；68 个缓存路径映射见 evidence/cache-url-mapping.json。
- 正确静态资源地址为 https://ares.kampfiregames.cn/jigsaw/remote/remote/（双 remote）。服务器按需下载缺失静态资源并保存原路径，URL/大小/SHA256 记录 evidence/downloaded-original-assets.jsonl。
- analysis/restore-ccon.cjs 已将 8 个 JSON+bin 动画无损封装为 Web 所需 CCON v1，原文件保留。
- 发布 Bundle 可恢复运行时资源和关系，但不等于完整原始 TypeScript、编辑器 .meta、未发布素材或服务端代码。尚未将所有运行时资产转成可逐项编辑的 assets 工程。

## 离线适配范围
- 用户同意登录若仅构成限制可跳过。网页使用本地访客与 localStorage，不接入原账户、广告和业务后端。
- 原登录流程同时等待资源、脚本和配置；保留这些初始化步骤。
- 本地初始体力 5/5 来源于用户原游戏截图；服务端计时、体力恢复参数未取得，明确标注未知，预览暂不计时。
- 原 level_arr 配置直接使用，未自造关卡和随机种子。主业务玩法脚本保留原实现。

## 工具和注意
- Node E:/nodejs/node.exe。分析脚本 analysis/extract-modules.cjs、prepare-web-project.cjs、restore-ccon.cjs、build-web.cjs。
- 不要直接重跑 prepare-web-project.cjs：它最初创建模板，可能覆盖后续修复。
- REA 6.7.0 JavaScript 调查在受限环境因 source-transfer EPERM 失败，见 evidence/rea-business-script.json；命名模块分析使用 Babel 静态解析完成，没有宣称 REA 成功。
- 编译依赖位于 analysis/build-tools（官方 npm 的 Babel preset-env 与 cocos preset）。
- 为补足官方安装包源码编译缺项，曾由同目录 DebugInfos.json 生成安装引擎目录 DebugInfos.ts；它是新增编译输入，未修改原 JSON 或编辑器程序。后续应处理可重复构建与清理。

## 下一步命令与验证
- 编译：E:/nodejs/node.exe D:/rev/projects/合一合/analysis/build-web.cjs
- 动画转换：E:/nodejs/node.exe D:/rev/projects/合一合/analysis/restore-ccon.cjs
- 启动：E:/nodejs/node.exe D:/rev/projects/合一合/recreation/serve.cjs
- 先验证 legacy 管线冷启动，再验证原版首页、开始游戏、拖动拼合和重开；保留截图与实际错误，不能将索引存在当作下载完整。
- 旧抓包过程与提取阶段历史见 evidence/STATUS-before-wechat-extraction.md、STATUS-after-extraction.md；抖音版与微信版构建是否一致尚未知。

## 最新验证与关卡统计
- 已修复上述渲染和第一关预制体加载错误：使用 legacy-pipeline、显式降低引擎 class，并加入 physics-2d-framework 以保留 CircleCollider2D/PolygonCollider2D 原始轮廓。
- .ccon 正确适配为原微信 JSON + bin -> cclegacy.internal.CCON，之前生成的二进制 .ccon 文件不是当前加载路径；不要把它交给 JSON 解析器。
- 已实际验证：原版首页显示；第1关两个碎片拖动并吸附合并；出现原版“挑战成功”；点击下一关显示第2关20块碎片；设置面板打开。证据 validation/web-level1-success.png、web-level2.png。
- 当前网页已能运行上述流程；计时、广告、服务端功能仍按前述离线限制处理。并未验证全部105关或所有玩法分支。
- 原 level_arr 有105条配置，关卡号1..105，引用105个不同gameLvl预制体，均能在Bundle索引找到。
- remote索引另有114个gameLvl预制体、116张Texture/gameMap图片（每张对应ImageAsset/Texture2D/SpriteFrame三种记录，共348条；不能把348说成348张图片）。
- 原本地getLvlInfo超过105关后循环配置3..105：第106关使用配置3。不能据此断言线上后端也如此。
- 完整关卡配置和预制体UUID/文件对应见 evidence/关卡与资源对应表.csv、level-resource-report.json。资源路径索引见 bundle-resource-index.json。索引完整不等于所有原图、原生音频已下载；现在是按需缓存。
- 运行说明 recreation/README.md。当前仍保持本地服务与网页打开。

## 全量资源完成（本节覆盖之前“按需下载/尚未全部解析”的状态）
- 已取得的7个Bundle为config、internal、main、remote、resources、Script_bundle、start-scene；所有版本表引用文件已保存。322份import + 409份原生格式 + 12份CCON bin = 743份源文件，80,989,708字节，下载缺项0。见evidence/bundle-completion-report.json（含来源相对路径、字节数、SHA256）。
- 首次批量下载在受限网络失败；提升执行权限后从原静态CDN完成下载。未访问账户、广告或游戏业务后端。
- 当前服务器已重启为严格 --offline 模式（进程560，仅127.0.0.1:7457），禁止CDN回退。首次审计2个启动图引用缺失；最终审计716条资源记录通过716、失败0；去重706个UUID。见validation/bundle-runtime-audit.json、bundle-runtime-audit.png。
- 114个gameLvl预制体全部通过反序列化与非激活实例化验证；所有138条ImageAsset加载并检查尺寸；13条AnimationClip记录加载并检查动画时长/轨道。重复跨Bundle引用计为记录，不冒充独立文件数。没有声称105关均实际玩到通关。
- 原resources把default_sprite_splash图像与纹理重定向到start-scene，但该包只保留图集SpriteFrame；从原图集(147,3,2,2)无损提取像素，重建2个独立包装记录，原发布数据未覆盖。依据与输出哈希见evidence/splash-reference-restoration.json。
- 可读导出restored-assets：138张PNG、17个MP3、1个粒子plist，共156份，其中1张PNG为上述图集提取；708份逐资源拆分编译JSON（含2份显式重建包装记录），不等于708个不同资源。目录resource-catalog.json记录出处和SHA256。
- restored-assets/level-assets.json关联105条配置、预制体UUID与PNG原图，105关全部存在对应图像；evidence/关卡与资源对应表.csv已更新为105关预制体均已本地保存。
- 图像目录http://127.0.0.1:7457/resource-gallery.html，实际显示并保留标签页；包含116张关卡原图和配置引用标记。
- 重要边界：完整原始TypeScript、编辑器.meta、可直接编辑的全部.prefab尚未恢复。拆分compiled-imports仍是发布序列化格式。settings还声明gm分包，未取得且当前运行不引用；本次“全量”限定于已取得7个Bundle，不包含gm、未发布素材或服务端数据。
- 新增工具：analysis/complete-bundles.cjs、restore-splash-reference.cjs、export-readable-resources.cjs、build-resource-gallery.cjs。预览脚本新增?audit=1模式，服务仅接受审计JSON写入固定validation文件。
- 下一步如需完整编辑器资产：以已验证的运行时对象反向生成编辑器场景/预制体与关联.meta，并逐项验证，不能直接改扩展名当作完成。

## 2026-10-27 保持行为的运行代码重构
- 当前默认加载 vendor/refactored/registry.js 和 6 份职责分组；runtime=baseline 保留改动前的运行模块对照，runtime=refactored 显式进入重构版。
- 112 个静态注册模块中，75 个业务模块完成改名与结构改写；第三方协议/运行辅助和空资源入口保持兼容。6548 个词法绑定改名、619 个函数实现提取、60 个异步转发函数合并、1213 处序列表达式展开、562 处显式分支。
- 807 组全关卡几何/切割精确对照、83 组交互/异步对照，以及112个模块的数据及字段契约检查通过。用户在候选测试入口手动检查后反馈“正常”。
- 独立版 D:/合一合关卡编辑器 已切换默认加载器；关卡配置与 game-adapter.js 部署前后 SHA256 一致，未改动素材、数量、种子和已确认的纹理/展示修复。
- 可重复生成与验证脚本：analysis/refactor-runtime.cjs、test-refactored-runtime.cjs、test-refactored-interaction.cjs、test-refactored-contracts.cjs、verify-refactored-release.cjs。结果见 output/behavior-refactor/，修改前基线和原版备份均保留。
