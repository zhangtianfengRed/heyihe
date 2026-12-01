# 可复用弹窗素材

以下素材均独立导出，按 manifest.json 中的同名 key 使用，不重复烘焙文字或图标：

- dialog-panel.png：空白木框、标题木板和纸面，无关闭按钮、内容图及操作按钮。
- dialog-reward.png：空白红色操作按钮，无视频图标及文字。
- dialog-close.png：关闭图标。
- dialog-video.png：视频图标。
- reference-dialog-diagram.png：底图功能示意图，属于该弹窗的可替换内容。
- timeout-diagram.png：超时沙漏示意图。
- dialog-retry.png：空白金色重试按钮。
- dialog-retry-icon.png：独立重试箭头。

新弹窗复用前四项，只需提供内容图与代码文字。标题、说明、按钮文字和点击区域由 ui-skin.js 排版。多个 SpriteFrame/图标可共用已有纹理资源，生命周期由当前资源加载器管理。

超时弹窗使用同一底板、关闭及视频图标，左右按钮分别组合金色底板/重试图标与红色底板/视频图标。旧 timeout-panel 已从运行时 manifest 移除，避免同时加载整张旧弹窗。原文件保留作来源参考，不参与公共 UI Bundle 导出。
