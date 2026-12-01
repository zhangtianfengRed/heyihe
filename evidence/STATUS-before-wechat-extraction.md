# 合一合：当前状态

更新日期：2026-10-26（Asia/Shanghai）

## 已知事实
- 用户表示已获分析授权，目标名称由用户提供为“合一合”；尚未确认 AppID。
- 真机：一加 15，ADB 型号 PLK110。抖音包名 com.ss.android.ugc.aweme。
- 已只读检查外部缓存 /sdcard/Android/data/com.ss.android.ugc.aweme。
- cache/bdp 与 cache/StarkContainer/WebGL 存在；实际文件扫描仅在 bdp/feedback/tmg 找到四个日志文件，其余候选目录未发现文件。
- 按常见包体/脚本后缀筛选外部 files/cache，仅命中 amap 地图 data 文件；不能视为目标游戏包体。
- /data/user/0/com.ss.android.ugc.aweme 返回 Permission denied；run-as 返回 package not debuggable。
- 手机代理已恢复为 :0，避免抓包代理继续影响正常联网；USB 8888 转发可能仍在。

## 证据
- evidence/external-cache-directories.txt：外部缓存目录清单。
- evidence/minigame-cache-files.txt：候选小游戏缓存实际文件清单。
- evidence/package-name-candidates.txt：后缀筛选结果。
- 未提取目标原包，因此没有输入哈希；未运行任何提取文件。

## 推导与未知
- 游戏包可能在应用私有存储，但当前无法读取，尚未证实具体路径。
- 空目录和 tt 前缀 ID 不能证明已获取包体，也未能绑定到合一合。
- 目标引擎、精确版本、代码包格式、包体完整性均未知。

## 当前可运行与验证
- 无重现工程；已导出一批候选游戏资源缓存，尚无完整代码包。
- Charles 5.2.2 安装于 D:/Charles；未证实抖音 HTTPS 解密成功。

## 下一步
- 已完成玩一关后的差异检查。下一步检查 bundle 配置、UUID 与资源映射；定位缺少的主包脚本。
- 主包脚本若位于应用私有存储，仍需开发者提供发布产物或可读取的测试环境；不直接对日常真机解锁或 Root。
- 检查命令：D:/bin/android/adb/adb.exe shell "find /sdcard/Android/data/com.ss.android.ugc.aweme/cache/bdp /sdcard/Android/data/com.ss.android.ugc.aweme/cache/StarkContainer -type f"

## 玩一关后的新增结果（2026-10-26）
- 相比基线新增 78 个文件，集中在 cache/bdp/sandbox/temp/ttb21ec4a32c7886f202/tma/downloadfile。
- 已导出至 input/cache-ttb21ec4a32c7886f202，78 文件共 4,666,746 字节；每个文件的大小、文件头与 SHA256 见 evidence/cache-file-manifest.csv。
- 分类：46 JSON、9 ASTC、7 BIN、12 MP3、3 PNG、1 PLIST。尚未找到 JS 主包或完整发布归档。
- JSON 中实际出现 cc.Texture2D、cc.AnimationClip、cc.animation.RealTrack 等类型，支持 Cocos Creator 资源格式判断；精确版本未知，尚未用 REA 分析，未恢复完整工程。
- 候选缓存 ID 与用户玩目标关卡的时间相关，但尚未通过明确游戏名称或后台信息独立验证其 AppID 归属。
- 原始手机缓存未删除、未修改；未执行导出文件。
- 证据：evidence/minigame-cache-files-after-level.txt、evidence/external-cache-after-level.txt、evidence/cache-file-manifest.csv。
- 工具路径：D:/bin/android/adb/adb.exe；首次直接导出中文路径失败，已通过 D:/rev/downloads/heyihe-cache-20261026 英文路径中转后复制保存。
## 进一步定位代码包（2026-10-26）
- remote bundle 配置 179301546523739.json：name=remote、796 个 UUID、hasPreloadScript=true；依赖 internal、resources、start-scene。
- 小游戏进程日志确认 user/gamecaches/cacheList.json 映射到 /data/user/0/com.ss.android.ugc.aweme/files/bdp/sandbox/user/ttb21ec4a32c7886f202/gamecaches/cacheList.json，位于当前不可读的私有存储。
- 重进日志出现 ttfile:///subpackages/resources/game.js、ttfile:///subpackages/main/game.js；这是虚拟路径，尚未取得物理文件，也未独立确认该日志 PID 对应目标小游戏。
- file:///StarkContainer/WebGL/jscore/index.js 为运行时脚本候选，不可直接当作目标游戏代码。
- 未发现可直接使用的代码包下载 URL、主包归档或 .js 实体。
- 证据：evidence/minigame-26666-package-log.txt、evidence/main-process-package-log.txt、evidence/reentry-package-live.txt。
- 已尝试停止实时日志监听；后续如仍有监听进程，只停止本任务监听，不能终止全部 adb 服务。
- 已核对 GitHub 工具：HTTP Toolkit 与 PCAPdroid 仍受 Android HTTPS 证书信任限制；ttpkUnpacker README 明确不支持抖音小游戏，不能直接采用。尚未下载/安装这些工具。

## 无备用 Root 设备条件下复查（2026-10-26）
- 用户明确无开发方构建包和已 Root 备用设备，不应继续将其作为唯一建议。
- 实测当前 ADB uid=2000(shell)，常见 su 路径未发现；不等同于完整 Root 证明，但没有可用高权限依据。
- 抖音 versionName=39.9.0，targetSdk=34；flags 未含 DEBUGGABLE 或 ALLOW_BACKUP。结合此前 run-as 失败，无法用普通调试或传统备份提取私有目录。
- 当前 HTTP 代理=:0；HTTP Toolkit 进程存在。用户截图确认多条抖音相关 Certificate rejected；不能仅据此确定证书固定还是不信任用户 CA。
- 再次扫描 bdp/StarkContainer 可读缓存有 54 文件，未命中 js/pkg/ttapkg/ttpkg/zip/wasm 后缀；已导出的 78 原始文件仍保留。日志未提供新的包体 URL。
- 证据：evidence/recheck-current-minigame-log.txt、evidence/douyin-package-permission-summary.txt、evidence/cache-recheck-files.txt。
- 后续可排查官方分享链接是否有网页或电脑版承载入口；目前未证明有此版本，不能承诺能取包。可先继续分析已导出资源。

## 新发现：电脑抖音可读代码缓存（2026-10-26）
- 实际发现 C:/Users/admin/AppData/Roaming/douyin/microGameCache/resource/packages/ttfcd48a6962b4dd9802/preview/game.js。
- 同目录存在 app-config.json、preload-modules.json 和 wasmcode/game.js、data-package/game.js 等代码文件。普通桌面文件权限可读，无需手机 Root 或 HTTPS 解密。
- 现有 PC 缓存 AppID=ttfcd48a6962b4dd9802，与手机候选 ttb21ec4a32c7886f202 不同；app-config.json 引用 UnityPlugin，不能误认成此前 Cocos 候选目标代码。未复制、未执行这份其他缓存。
- 可行下一步：用户在电脑抖音查找官方《合一合》入口并尝试正常启动；若支持电脑版，再对 microGameCache 做差异检查提取目标代码。尚未验证目标支持电脑版。
- 上一节“未证明网页或电脑版承载入口”对目标游戏仍成立，但电脑抖音具有可读小游戏代码缓存已获本机文件证据支持。

## 博客与社区方案检索（2026-10-26）
- crifan《移动端逆向：绕过抓包限制》安卓抖音章节（页面更新 2025-06-02）：记录与当前相似的代理证书拒绝/网络错误，讨论 Cronet 原生库 libsscronet.so 的运行时插桩或修改替换。此为第三方旧版本经验，未在当前 39.9.0 上验证。https://book.crifan.org/books/mobile_re_capture_bypass_limit/website/other_special/dy/android/
- d1k3siy 的抓包笔记记录浏览器可抓、抖音无法联网，指向系统 CA 之外的原生层检查；抖音章节并未提供完整的当前版本无 Root 成功验收，不能当成即用方案。https://blog.kkyjkff.top/RedTeam/移动端渗透/抓包及其限制绕过/
- 无 Root 的 Frida Gadget / LSPatch 属于重打包注入路线，原 LSPosed/LSPatch 仓库已于 2023-12-13 归档；未找到对应一加 15 + 抖音 39.9.0 + 无 Root 无重装的可复现成功案例。https://github.com/LSPosed/LSPatch
- 新发现 XueDugu/ttpkgUnpacker 声明支持 JSON{"__ttks":...} 小游戏索引变体；README 有旧样本和测试说明，但作者亦说明样本较老。尚未下载或运行；该工具只解已有包，不解决私有目录权限。https://github.com/XueDugu/ttpkgUnpacker
- 与先前 geek-bigniu/ttpkUnpacker 是不同仓库，不能继续笼统声称所有公开解包工具都不支持小游戏。
- 结论：值得继续的是当前 APK 的离线原生网络库与重打包可行性检查，不能把旧版 so 补丁/地址套到 39.9.0，也不能将通用 Java SSL Hook 当作已验证可用。
- 本轮仅检索资料并更新交接记录，没有修改、安装或卸载手机应用。
