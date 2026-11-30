# JavaScript App 骨架资产盘点

2026-11-28 对照 [Swift UIKit App 骨架盘点](<../../JobsBaseConfig@JobsSwiftBaseConfigDemo/项目相关报告.md/App骨架功能盘点.md>)、[uni-app 资产盘点](<../../JobsBaseConfig@JobsUniAppBaseConfigDemo/项目相关报告/uni-app App 骨架资产盘点.md>) 与当前生产源码。目录与一级、二级路由的实现状态见 [逐路由对照](<./JavaScript 路由对照表.md>)。

| 资产 | 当前行为、默认值与生命周期 | 实现 |
| --- | --- | --- |
| 独立工程与安装 | Vite 打包成静态 Web 资源。`postinstall` 校验本地私有 npm workspace、入口、启动和实验资源及目录条数 | [安装脚本](../Tools/postinstall.mjs) |
| 消息 | 两个入口分别显示紧凑站内信和进阶消息模态弹窗。进阶列表支持自定义单元格、网格、多选、左滑操作和长按置顶／删除。二次确认删除，取消保留数据。样本与选择仅存在于当前页面 | [消息入口](../src/message-list.js)、[列表包](../JobsByWebPackages/JobsWebAdvancedList/README.md) |
| 开屏与目录 | 首页默认显示 5 秒开屏，可跳过。首组默认展开，多个分组可同时展开。保存置顶与自定义分组顺序，展开状态保存在当前页面会话 | [应用入口](../src/main.js) |
| 主题与语言 | 默认跟随系统。主界面右上并排提供主题、语言选择，设置页切换主题时留在原页。偏好随浏览器重启恢复。目录与常用界面使用英、简繁、藏、日、法、西、德、俄、韩及 Tagalog 字典，部分实验文案仍为简体中文。实验中的语言切换保留正在操作的页面状态，现有控件文案在重新打开实验后刷新 | [应用入口](../src/main.js)、[本地包](../JobsByWebPackages/JobsWebLab/index.js) |
| 搜索与浏览 | 支持标题、分组、源文案及 Swift 控制器 ID。精确 ID 优先。结果沿用目录行的标题和副标题。打开条目后保存近期访问和搜索记录，历史可逐条图标删除。全部清空先确认，左为清空、右为取消。URL hash 支持直达与浏览器前进、返回 | [搜索模型](../JobsByWebPackages/JobsWebLab/index.js)、[应用入口](../src/main.js) |
| 计时 | 倒计时默认 7→0，可设起止数字、开始、暂停、继续及重置。实验还含时钟、正计时、进度和输入节流防抖。离开路由清理间隔、超时或进行中的 Fetch | [基础实验](../src/labs.js) |
| 本地记录 | 五个数据库入口用五个唯一浏览器存储键，支持新增、查询、编辑和删除，重载可恢复。使用浏览器本地存储适配原生数据库的核心操作，原生引擎暂未移植 | [浏览器 CRUD](../src/labs.js) |
| 网络与工具 | HTTP 页面经 Fetch 读取工程内同源样例，方法标签用于演示。外部请求、WebSocket、文件传输等差异见各路由。扩展实验接入二维码、Code128、剪贴板、文件预览、身份证校验、JobsZlib1 文本归档及表单等 | [基础实验](../src/labs.js)、[扩展实验](../src/extended-labs.js) |
| 浏览器容器 | 教学 iframe 使用沙箱和允许列表，只能查询宿主与保存合法草稿。两个账号及两个模块各有本地命名空间。离线服务只作用于样例资源目录，用户可登记、查看和清除缓存 | [容器实验](../src/container-labs.js)、[离线 worker](../public/assets/jobs-container/offline/worker.js) |

## 验证

- 2026-11-29 搜索行对齐后通过 6 项测试和 Vite 生产构建。Chrome 390×844 移动视口实测以编辑个人资料的 Swift ID 搜索，结果与目录行使用同一副标题。
- Chrome 390×844 触控视口实测历史逐项图标删除、确认框从左到右的清空和取消，取消保留记录，确认后持久化空列表。
- 消息接入后 6 项测试与 Vite 生产编译通过。Chrome 390px 触控视口实测普通站内信、进阶弹窗、选中状态、左滑删除、长按置顶、删除确认与取消以及网格切换。
- 刷新示例目录现仅有 `JobsSwiftRefresherDemoVC`，记录为待移植。去除重复入口后，168 条路由唯一性、6 项测试及生产编译通过。

- 在含中文与空格的独立源码快照用 Node.js 26.13.1 验证 `npm ci` 安装后钩子、6 项 `npm test`、`npm run build` 与构建产物。回归记录在本机 `build/CIRegression/standalone.log`。
- Chrome 生产产物使用 1360 px 和 320 px 视口抽测开屏、主题和语言恢复、精确 ID 搜索、完整 7 秒倒计时、持久化 CRUD 及同源 HTTP 样例。169 条目录路由均以 hash 打开，无未捕获页面错误。回归记录在本机 `build/CIRegression/browser.log`。
- 容器浏览器回归验证了受限 iframe 消息转发和拒绝、独立账号记录、Service Worker 限定范围和冷断网重载，测试后清除缓存。记录在本机 `build/CIRegression/containers-browser.log`。
- Chrome 另已验证二维码和 Code128、剪贴板、Unicode 压缩往返、身份证格式校验、JSON 解码、照片滤镜和 Promise 组合。WebKit 27.2 从静态站子目录验证首页、搜索、倒计时及偏好恢复。日志在本机 `build/CIRegression/`。
- GitHub 托管运行、移动端实体设备和其余浏览器版本组合待验。
