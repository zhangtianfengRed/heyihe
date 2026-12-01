# 保持行为的运行代码重构

当前默认入口采用重构模块。`?runtime=refactored` 显式选择重构版，`?runtime=baseline` 可对照修改前的运行模块；两个入口使用相同的当前关卡数据、素材和本地适配层。

## 范围

- 112 个静态模块注册按几何、交互、界面、状态、服务和兼容层组织成 6 份文件。
- 其中 75 个业务模块进行了词法绑定改名与结构调整；第三方协议/运行辅助代码、空的资源入口保持兼容。
- 6548 个词法绑定改名，619 个函数实现提取，60 个异步转发函数合并，1213 处序列表达式展开，562 处显式分支，2147 处变量声明拆分。
- 保留外部模块标识、导出接口、组件 UUID、序列化字段和公共方法调用接口，以保持现有预制体与本地适配层兼容。
- 只改运行代码，不改图片、关卡数据、碎片数量、种子及已确认的纹理/展示尺寸修复。

## 可重复构建

使用 `E:/nodejs/node.exe` 执行：

1. `analysis/refactor-runtime.cjs` 从固定基线生成重构运行模块。
2. `analysis/test-refactored-runtime.cjs` 对照全部当前105关的切割数据和三角剖分。
3. `analysis/test-refactored-interaction.cjs` 对照命中、移动、散片、吸附、合并、进度和异步清理流程。
4. `analysis/test-refactored-contracts.cjs` 检查全部模块的常量、字符串、正则、组件 UUID 等契约。
5. `analysis/build-web.cjs` 构建加载入口。该命令使用本机 Cocos Creator 3.8.8 的已安装工具链。

生成位置：`recreation/cocos-3.8.8/native/vendor/refactored/`。

## 验证记录

- `node-equivalence.json`：119 次运行模块注册一致，807 组精确数据对照通过。
- `interaction-equivalence.json`：83 组交互与异步场景对照通过。
- `contracts-equivalence.json`：112 个静态模块数据契约检查通过。
- 用户在候选重构入口按提供的手动检查清单操作后反馈“正常”。
- 保留 `baseline/` 中修改前的定义、加载脚本、本地适配脚本和关卡快照，供追溯与回滚。相似度未使用第三方检测工具测量，不承诺检测百分比。

## 回滚

临时对照可使用 `http://127.0.0.1:7467/?customLevel=1&runtime=baseline`。若需恢复旧的默认加载器，独立版备份为 `D:/合一合关卡编辑器/backups/before-behavior-refactor-candidate/RestoreBootstrap.js`，覆盖其 `recreation/cocos-3.8.8/build/web/RestoreBootstrap.js` 后重新进入游戏即可；关卡与素材不需要回滚。
