# TapTap 普通小游戏构建

填写 `tools/taptap-build.json` 中的 TapTap 小游戏 AppID。Dirichlet 激励视频广告位 ID 可留空，此时激励视频不可用。资源复用抖音的 CDN 域名，TapTap 使用 `https://gamecasual.redtianfeng.xyz/taptap/` 下的版本目录。

从 [TapTap Cocos 适配文档](https://developer.taptap.cn/minigameapidoc/dev/engine/Cocos-Laya-Egret/) 下载 1.2.2 转换插件，解压到 `.build-cache/taptap-minigame-tools`。如果已在其他路径解压，可以设置 `TAPTAP_CONVERTER_HOME`。在插件根目录执行 `npm ci --omit=dev` 安装转换器依赖。

执行 `build-taptap.cmd` 或 `node tools/build-taptap.cjs`。构建从当前源码和素材生成 `dist/taptap/vNNNN/tap/game.zip`，并在同版本的 `resources` 导出当前游戏资源。将 `resources` 的内容部署到构建日志中的版本化地址，在 TapTap 开发者中心配置允许访问的资源域名。

使用 TapTap 客户端测试启动、切关和激励视频。完整播放才会发放奖励，提前退出和播放失败会由现有界面处理。

`tools/taptap-build-number.txt` 记录最后分配的构建编号。每次导出前递增并保存，删除旧包或导出失败都不会回退该编号。

如果平台 ID 还在申请，可以先运行 `build-taptap.cmd --resources-only` 导出资源。填写 ID 后，运行 `build-taptap.cmd --resume=v0001`，把 `v0001` 换成资源导出的实际编号，即可用该版本的资源地址生成 ZIP。
