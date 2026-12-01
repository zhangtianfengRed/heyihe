# 合一合：当前状态

更新日期：2026-10-26（Asia/Shanghai）

## 当前成果
- 已取得微信 PC 版代码包：主包及 6 个分包；已解密并解包为 39 个文件。
- 微信 AppID：wx47f02a2991c4baf9，缓存版本目录为 1（不是游戏语义版本）。
- 身份依据：用户提供微信窗口标题和游戏截图；主包 game.js 明确包含 game:"wx_hyh", name:"合一合"。
- 精确引擎版本：Cocos Creator / Cocos Engine 3.8.5；settings.b3691.json 的 CocosEngine 与主脚本 VERSION 两处吻合。
- 发布包不是完整原始 TypeScript 编辑器工程；当前脚本为打包后的 JavaScript，部分保留模块文件名。

## 路径
- 原始包：input/wechat-wx47f02a2991c4baf9-v1。
- 解包文件：extracted/wechat-wx47f02a2991c4baf9-v1。
- 主脚本：extracted/wechat-wx47f02a2991c4baf9-v1/__APP__/game.js。
- 业务脚本：extracted/wechat-wx47f02a2991c4baf9-v1/_subpackages_Script_bundle_/subpackages/Script_bundle/game.js。
- 配置分包：extracted/wechat-wx47f02a2991c4baf9-v1/_subpackages_config_/subpackages/config。
- 解包脚本：analysis/unpack-wechat.cjs（Node.js 标准库实现，只处理已保存原包）。

## 证据与校验
- evidence/wechat-packages-manifest.csv：7 个原始包的来源、大小、SHA256、文件头。
- extracted/wechat-wx47f02a2991c4baf9-v1/unpack-report.json：39 个文件的偏移、长度、SHA256。
- evidence/wechat-extraction-summary.json：提取摘要。
- 原包头 V1MMWX；参考公开实现 https://github.com/BlackTrace/pc_wxapkg_decrypt 的封装格式解密。
- 已实际验证所有包头、索引边界、文件偏移、包总长度与安全输出路径；7 包均成功。
- 微信原始缓存未更改；没有执行提取的 JavaScript / WASM，也未请求游戏后端。
- 用户截图证明原游戏可在微信 PC 正常打开菜单；未验证自行重建运行。

## 缺口
- 尚无可运行重现工程。
- settings 声明的 gm 分包尚未在当前缓存取得；remote bundle 与远程素材未完整收集。
- 不能把微信版与抖音版视为完全相同构建。此前抖音候选 ID ttb21ec4a32c7886f202 与其差异待核对。
- 抖音真机原生 HTTPS 校验与私有目录限制仍未解决，但已无需依赖它们取得微信版主代码。

## 下一步
- 不执行发布脚本，先静态分析 Script_bundle 中 game.ts、gameMap.ts、gameLvl.ts、gameItem.ts、gamePiecePolygon.ts 等模块。
- 对照配置分包提取关卡、拼合规则、计时、胜负和重开状态；记录事实与推导。
- 依据 settings 中 remote 版本 62e77、资源 UUID 和原游戏加载记录，另行建立缺失资源清单。
- 重新解包命令（需使用新的空输出目录，脚本拒绝覆盖已有文件）：
  E:/nodejs/node.exe analysis/unpack-wechat.cjs input/wechat-wx47f02a2991c4baf9-v1 extracted/wechat-new wx47f02a2991c4baf9

## 之前调查
- 抖音缓存已保存 78 个候选资源文件，共 4,666,746 字节，尚无抖音主代码包。
- 先前完整过程见 evidence/STATUS-before-wechat-extraction.md。HTTP Toolkit / Charles 手机抓包路线曾遇证书拒绝；未修改、卸载或重打包手机抖音。
