# JavaScript App 骨架资产盘点

2026-12-01 对照运行中的 Swift UIKit 模拟器和 JavaScript 源码。2026-12-15 的运行目录包含 14 组、47 个一级实验。旧 Swift 目录逐项说明、当前路由与适用宿主见 [逐路由对照](<./JavaScript 路由对照表.md>)。

| 资产 | 当前行为、默认值与生命周期 | 实现 |
| --- | --- | --- |
| 独立工程与安装 | Vite 生成静态资源供浏览器、iOS WKWebView 和 Android WebView 使用。`postinstall` 校验私有 npm workspace、所有目录入口与实现及启动资源。两端 App 打包本地资源，应用数据按宿主和 Web 来源隔离 | [安装校验](../Scripts/Tools/postinstall.mjs) · [iOS 宿主](../NativeHosts/iOS/Host/) · [Android 宿主](../NativeHosts/Android/app/) |
| 右键从终端运行 | 右键「从终端运行项目」执行 `npm run dev`。Vite 默认绑定 `127.0.0.1:5173`，端口被占用时改用可用端口，启动后自动在浏览器打开实际地址。启动行为按次执行，无额外持久化；开发服务在终端前台持续运行，可按 `Ctrl+C` 停止 | [`package.json`](../package.json) |
| 消息 | 两个入口分别显示紧凑站内信和进阶消息模态弹窗。进阶列表支持自定义单元格、网格、多选、左滑操作和长按置顶／删除。二次确认删除，取消保留数据。样本与选择仅存在于当前页面 | [消息入口](../src/Sections/feature-pages/message-list.js)、[列表包](../JobsByWebPackages/JobsWebAdvancedList/README.md) |
| 九宫格与朋友圈 | 首页「基础功能与导航容器」提供两个入口。九宫格默认编辑模式，上限 9 个，添加格跟在资源后。长按换位或拖到垃圾桶删除。关闭编辑后点按或长按统一预览，视频初始静音。朋友圈只读展示九宫格，无文案时省略正文区域。「⋯」显示横排点赞和评论，外点或滚动时关闭。样例选择、点赞和评论留在当前页面，离页释放对象 URL、手势和预览 | [Demo](../src/Sections/basic-navigation/media-grid-demos.js) · [模块](../JobsByWebPackages/JobsWebMediaGrid/README.md) |
| 开屏 | 直接打开或刷新首页时默认显示 5 秒，默认使用本地图片。右上角显示倒计时，可点击跳过或按 Esc，结束后解除遮挡并恢复首页交互。设置可选择本地图片、GIF、视频或远程图片、视频，远程资源失败时使用本地资源。GIF 和本地视频由项目图标制作，远程图片与视频使用 Jobs 项目公开素材。Demo 深链接直达 | [应用入口](../src/main.js) · [开屏资源](../public/assets/) · [设置选项](../JobsByWebPackages/JobsWebLab/index.js) |
| 首页与目录 | 居中显示项目图标、功能实验室和 JS 工程名。右侧提供搜索、全部展开或收缩、设置和分组排序。分组卡片显示序号、实际条数、展开状态和方向箭头。首次打开默认展开首组，置顶与分组顺序持久保存。47 个实验按 Swift 对应功能或 Web 能力配置 Cell 图标，搜索、最近使用与置顶沿用同一图标 | [应用入口](../src/main.js) · [实验目录](../JobsByWebPackages/JobsWebLab/catalog.json) · [图标](../src/icons.js) |
| 左侧抽屉 | 显示用户信息、异常日志、最近使用、设置、关于。遮罩接收点按并关闭抽屉。关于收起抽屉后显示短提示并留在当前页。抽屉打开时遮挡首页悬浮控件，关闭后恢复 | [应用入口](../src/main.js) · [交互样式](../src/app-diagnostics.css) |
| 用户信息 | 展示当前访客身份、应用语言和设备时区。语言与时区由页面读取，打开时展示，不建立用户账号或复制 Swift 中的账号数据 | [诊断与用户信息](../src/app-diagnostics.js) |
| 异常日志 | 从页面初始化起监听未捕获脚本错误与未处理的 Promise 拒绝，最多保留最近 50 条。按应用来源保存在本地，存储不可用时保留在当前页面内存。日志为空时清空按钮禁用，有记录时可确认清空。浏览器或宿主进程崩溃由各宿主诊断 | [诊断与用户信息](../src/app-diagnostics.js) |
| 首页悬浮控件 | 蓝色浮钟默认开启，显示本地 24 小时制时间。点按进入世界时钟。原地长按 450 毫秒后松手直接关闭，可在「设置 → 悬浮时间」重开。长按后拖动可全窗吸边，拖回原位或中断手势均保留浮钟。紫色「按」短按有音效并在列表首尾交替跳转，长按呈现环形进度，抬手后撤回。橙色数字从 0 开始旋转和计时，短按暂停或继续，长按提示。两个圆形按钮均可拖动吸边。开屏、侧栏、功能菜单和非首页期间隐藏，遮挡解除后恢复位置和计时状态。位置信息留在当前页面会话，浮钟显隐写入原有 `showFloatingClock` 偏好 | [控件逻辑](../src/home-floating-controls.js) · [控件样式](../src/home-floating-controls.css) |
| 世界时钟 | 从蓝色浮钟进入独立页面，标题居中，返回恢复首页列表位置。顶部单独展示设备时区，下方按当前有效 UTC 偏移各列一个代表，展示 IANA 时区、日期及时间。默认 24 小时制，支持持久保存 12 小时制。页面可见时每秒刷新，离开或切到后台暂停 | [时钟与时区](../src/world-clock.js) · [标题样式](../src/style.css) |
| 设置 | 从左侧抽屉或右侧功能菜单进入。顶部居中显示标题、左上返回上一个应用页面、右上留空。通用卡包含下次开屏、返回、悬浮时间、主题切换、侧滑菜单、启动入口、销毁提示、返回首页时收缩分组。下方三张卡分别展开选择开屏内容、应用语言、列表主／副标题样式。偏好按 Web 来源或宿主本地保存，三张卡进入时默认收起 | [设置页](../src/settings-view.js) · [样式](../src/settings.css) · [偏好存储](../JobsByWebPackages/JobsWebLab/index.js) |
| 设置默认值与 Web 对应行为 | 开屏、悬浮时间、销毁提示与返回首页收缩分组默认开启。由 Demo 返回时，开启收缩分组可选择回顶部或保留滚动位置。关闭收缩会保留之前展开的分组与滚动位置。主题和语言默认跟随系统，主题点按当页循环切换。抽屉默认带动内容右移，可切换为固定内容。启动入口默认 Demo 列表，可选择带 Demo、消息、我的三个入口的底部导航。销毁提示在离开 Demo 路由时显示。列表默认连续跑马灯，支持普通、省略、缩小和往返滚动，动画只作用于溢出文本并尊重系统减少动态效果设置 | [应用入口](../src/main.js) · [设置选项](../JobsByWebPackages/JobsWebLab/index.js) |
| 搜索与浏览 | 从功能菜单唤起独立搜索。支持标题、分组、技术名称和保留条目的稳定 ID。精确 ID 优先。结果沿用目录信息。打开条目后保存最近访问和搜索记录，历史支持单条删除或确认清空。URL hash 支持直达与前进、后退 | [搜索模型](../JobsByWebPackages/JobsWebLab/index.js) · [应用入口](../src/main.js) |
| 计时 | 倒计时默认 7→0，可设起止数字、开始、暂停、继续及重置。实验还含时钟、正计时、进度和输入节流防抖。离开路由清理间隔、超时或进行中的 Fetch | [基础实验](../src/Sections/shared/labs.js) |
| 数据库与存储 | IndexedDB 以空列表起步，支持事务增删改查及名称索引。旧浏览器样例记录首次进入时迁移，原值保留。localStorage 保存所选键与值并演示跨标签页同步，sessionStorage 刷新保留且按标签页隔离。数据归各自 Web 来源及宿主 | [存储实验](../src/Sections/database/database-labs.js) |
| JobsMobileDB | [本地包](../Packages/JobsMobileDB/package.json)由 [**npm**](https://www.npmjs.com/) 安装，构建插件提供同版数据库与工作线程。[JobsMobileDB](../src/Sections/database/mobile-db.js) 在首页「数据库」分组使用 `JobsMobileDBDemo`。默认账号 A，首次为空。账号 A、B 和压测库分别使用同源 [**OPFS**](https://developer.mozilla.org/en-US/docs/Web/API/File_System_API/Origin_private_file_system) 文件，清除站点数据会移除它们。每次操作结束后关闭数据库并释放 [**Worker**](https://developer.mozilla.org/en-US/docs/Web/API/Worker)，离开页面后丢弃迟到的结果。重置需确认，仅清空当前账号的样例消息。 2026-12-15 用 [**Google Chrome**](https://www.google.com/chrome/) 159.0.8154.59 在 [**macOS**](https://www.apple.com/macos/) arm64、390 × 844 视口实测，`0.1.0-dev` 和 [**SQLite**](https://www.sqlite.org/) 3.53.0 通过从首页到返回的 20 步核对，包含 1,000 条样例、离线发送、刷新及重开、每页 50 条、重复确认、回滚、切换和重置。内嵌浏览器和真机未验。独立库分 10 批写入 10,000 条，重开后逐条验证 200 页，含启动与关闭共 3248.5 ms。三宿主并行运行，单次调用只供功能回归，不作正式基准。[原始记录](./JobsMobileDB/Chrome.json) · [截图](./JobsMobileDB/Chrome.png) · [复测脚本](../Scripts/Tools/jobs-mobile-db.mjs) | [演示逻辑](../Packages/JobsMobileDB/Assets/Demo.mjs) |
| 网络与工具 | Fetch GET 读取工程内 JSON，离开页面取消进行中的请求。扩展实验包含二维码、Code128、剪贴板、本地图片、身份证校验、文本压缩和表单，部分能力受 WebView 版本或权限限制 | [基础实验](../src/Sections/shared/labs.js) · [扩展实验](../src/Sections/shared/extended-labs.js) |
| WebSocket 互聊 | 「网络请求」中的 `JobsWebSocketDemoVC` 连接真实终端服务。HTTP 默认用当前网页主机及 `8765`，可手填地址。HTTPS 须使用 WSS。聊天记录留在当前页面，离开时关闭连接。浏览器已验，原生 WebView 待验 | [聊天页](../src/Sections/networking/websocket-lab.js) · [浏览器巡检](../Scripts/Tools/browser-inspection.mjs) |
| 浏览器容器 | 沙箱 iframe 仅接受合法消息，允许查询宿主和保存草稿。两个账号及两个模块分别保存。Service Worker 在系统浏览器中登记、查看和清除样例目录缓存，WebView 页面显示适用提示 | [容器实验](../src/Sections/micro-apps/container-labs.js) · [离线 worker](../public/assets/jobs-container/offline/worker.js) |
| 原生 SDK 双向桥接 | iOS 和 Android 的 Web 主页面在打开桥接实验时建立通道，JS 可以读取设备与 App 信息、显示原生对话框并收到结果。宿主按钮主动推送事件，离开实验后移除监听并隐藏宿主按钮。数据只显示于当前会话。普通浏览器显示宿主要求 | [JS 桥接](../src/Sections/micro-apps/native-bridge.js) · [iOS 控制器](../NativeHosts/iOS/Host/WebHostViewController.swift) · [Android Activity](../NativeHosts/Android/app/src/main/java/com/jobs/javascript/demo/android/MainActivity.java) |

## 验证

2026-12-13 首页浮钟。8 项 Node 测试和 Vite 生产构建通过。Chrome 在 320×700、390×844 视口分别用鼠标和触控验证点按进入、标题居中、原地长按松手关闭、刷新保持关闭、设置重开，以及拖动吸边、拖回和取消。原生宿主本次未复测。

2026-12-12 主题配色约定。由根元素的 data-theme 驱动 CSS 语义变量。页面骨架、目录、设置、世界时钟的明暗色值在 src/theme-colors.css 成对维护。 应用沿用原有主题选择与持久化。 工作区 8 项测试与 Vite 正式构建通过。Chrome 打开构建产物后在同一会话依次切换浅色、深色、浅色，三次读取世界时钟的实际 CSS 色值均与色表一致。

- 2026-12-04 安装钩子核验 46 个可运行路由，8 项 Node 测试与 Vite 生产构建通过。Chromium 移动视口实点资源来源、长按拖入垃圾桶删除、尾部添加格、视频默认静音、朋友圈外点关闭与「取消」文案。iOS WKWebView 模拟器 App 和 Android WebView Debug APK 构建通过。iOS 宿主支持内联视频及本地媒体字节范围，Android 宿主支持图库图片／视频多选和相机拍照。WebView 相机、相册与设备震动待验。 [iOS 宿主](../NativeHosts/iOS/Host/) · [Android 宿主](../NativeHosts/Android/app/src/main/java/com/jobs/javascript/demo/android/MainActivity.java)
- 2026-12-01 使用本机 Chrome 与真实 `websocket_chat` 在回环地址验证连接、双向文本、主动断开及零未捕获页面异常。每次巡检在 `build/Automation/` 下保留结果、截图及服务日志。同 Wi-Fi 其他实体设备待验。
- 2026-12-01 截取运行中的 Swift UIKit 设置页，核对源码中的抽屉顺序及 Demo 图标语义。Chrome 使用与 `dist/` 逐字节一致的产物 `index-CLm3k8kQ.js` 和 `index-BVVXA9NB.css`，在 402×874 中文、320×760 英文及 1440×900 英文深色视口实点。43 个实验均可通过深链接打开，零未捕获异常。已验证工具集图标区分、置顶与最近使用图标、关于收起及提示、日志捕获与清空、主题语言与偏好恢复、抽屉跟随与固定、返回收缩与页面销毁提示，以及 5 种开屏内容和 2 种远程失效回退。8 项 Node 测试、安装校验与 Vite 构建通过。证据保存在本机 `build/CIRegression/swift-ui-20261201/`。本轮 JS 原生宿主包与实体设备待复验。
- 2026-11-30 最终生产包通过 24 项 Chromium 交互验证。桌面鼠标和移动触控均可点遮罩收起抽屉，该次点按由遮罩接收。抽屉内纵向滚动和滑出面板继续保持抽屉开启。三种悬浮控件在 390×844、320×700、1440×900 视口验证，覆盖浮钟拖动吸边及返回恢复、紫色按钮首尾跳转和长按取消、橙色按钮暂停与继续、开屏和抽屉及搜索时隐藏，以及浮钟开关和世界时钟制式跨刷新保存。
- iPhone 18 Pro 模拟器（iOS 27.2）实触验证三个首页控件、世界时钟进入与返回、橙色按钮暂停及恢复、紫色按钮跳转，以及点右侧遮罩关闭抽屉并保持底层功能菜单关闭。XCTest 通过，Swift Demo 恢复前台。之后调整了视口尺寸变化时控件定位的过渡，改动已纳入上条最终 Chromium 结果。8 项 Node 测试、Vite 生产构建和双端打包均通过。
- Android 17 Pixel 10 模拟器用最终 APK 通过 11 项触屏验证，覆盖三个控件默认显示、世界时钟进入与返回、橙色计时暂停与继续、紫色按钮首尾跳转。点右侧遮罩收起抽屉并恢复控件，同一坐标下的功能菜单仅在第二次主动点按时打开。未捕获 JavaScript 异常为 0。
- 2026-11-30 截取运行中的 Swift UIKit 首页后核对标题、目录和功能菜单、分组统计与展开状态。Chrome 验证 390×844 浅色和 1440×900 深色首页、目录抽屉、搜索、展开或收缩、主题保存以及旧数据库链接转向 IndexedDB。独立生产构建下 43 条正式路由均可直达，未遇到空白占位或未捕获脚本异常。真实 Fetch GET、iframe 允许及拒绝、Service Worker 离线读取和清理已验。7 项 Node 测试与安装校验通过。
- Chromium 双标签页验证 IndexedDB 事务写入、名称前缀索引、编辑、刷新后的恢复、删除和旧记录迁移，也验证 localStorage 跨标签页同步与 sessionStorage 标签页隔离。
- iPhone 18 Pro 模拟器（iOS 27.2）以原生界面实触验证 JS 读取设备信息、显示并确认 UIKit 对话框、原生按钮向网页发送事件、离开实验隐藏原生按钮。IndexedDB 写入后冷启动仍有记录，删除后消失。模拟器构建通过，原 Swift Demo 已恢复前台。
- Android 17 模拟器上的实际 WebView 验证读取设备信息、真实 AlertDialog 确认、原生按钮事件、离开后隐藏按钮、IndexedDB 新增后重开与删除、iframe 宿主消息。通过系统文件选择器选取 JPEG 并验证网页预览和 CSS 滤镜。调试 APK 构建与安装通过。两端实体设备待验。
- 在带中文和空格的源码副本中使用独立 npm 缓存完成 `npm ci`、安装校验、7 项测试和 Vite 生产构建。
- 2026-11-30 在 Chrome 的 1440×900、390×844、320×700 视口验证开屏完整覆盖首页。点击跳过、Enter、Esc 和约 5 秒自动结束均恢复首页交互，已复验开屏偏好重载和站内信路由直达。6 项测试与 Vite 生产构建通过。桌面及手机视口截图保存在本机 `build/CIRegression/`，手机实体浏览器待验。
- 2026-11-30 通过已安装的 macOS 运行脚本及本机 PowerShell 运行脚本回归。占用 `5173` 后，浏览器测试回调各收到一次终端显示的 `http://127.0.0.1:5174/`，首页和入口模块均返回 HTTP 200。另以隔离启动验证 `Ctrl+C` 停止服务、严格端口模式启动失败时未调用浏览器。6 项测试和 Vite 生产构建通过。Finder、Windows 资源管理器的实际菜单点击待验。
- 2026-11-30 旧 `node_modules` 缺少 `@jobs-web/advanced-list` workspace 链接。通过本机 npm 缓存补齐并通过 `postinstall`、6 项测试和生产构建。复跑 macOS 右键菜单实际下发的启动命令，Vite 返回列表模块及样式，Chrome 无头模式渲染站内信路由和进阶列表组件。
- 2026-11-29 搜索行对齐后通过 6 项测试和 Vite 生产构建。Chrome 390×844 移动视口实测以编辑个人资料的 Swift ID 搜索，结果与目录行使用同一副标题。
- Chrome 390×844 触控视口实测历史逐项图标删除、确认框从左到右的清空和取消，取消保留记录，确认后持久化空列表。
- 消息接入后 6 项测试与 Vite 生产编译通过。Chrome 390px 触控视口实测普通站内信、进阶弹窗、选中状态、左滑删除、长按置顶、删除确认与取消以及网格切换。
- 旧 Swift 快照阶段曾将 `JobsSwiftRefresherDemoVC` 标为待移植。该阶段通过 168 条路由唯一性、6 项测试及生产编译。

- 在含中文与空格的独立源码快照用 Node.js 26.13.1 验证 `npm ci` 安装后钩子、6 项 `npm test`、`npm run build` 与构建产物。回归记录在本机 `build/CIRegression/standalone.log`。
- Chrome 生产产物使用 1360 px 和 320 px 视口抽测开屏、主题和语言恢复、精确 ID 搜索、完整 7 秒倒计时、持久化 CRUD 及同源 HTTP 样例。169 条目录路由均以 hash 打开，无未捕获页面错误。回归记录在本机 `build/CIRegression/browser.log`。
- 容器浏览器回归验证了受限 iframe 消息转发和拒绝、独立账号记录、Service Worker 限定范围和冷断网重载，测试后清除缓存。记录在本机 `build/CIRegression/containers-browser.log`。
- Chrome 另已验证二维码和 Code128、剪贴板、Unicode 压缩往返、身份证格式校验、JSON 解码、照片滤镜和 Promise 组合。WebKit 27.2 从静态站子目录验证首页、搜索、倒计时及偏好恢复。日志在本机 `build/CIRegression/`。
- GitHub 托管运行、移动端实体设备和其余浏览器版本组合待验。


当前源码按首页 Section 整理。14 个原有分组的路由 ID、排序、初始值、偏好键和页面打开／退出方式沿用现有实现。具体 Demo 与跨组共享源码见[分组源码导航](<../src/Sections/README.md>)。

已核对分组 README 及移位模块引用，JavaScript 源文件语法检查通过。隔离安装时离线缓存缺少 Vite，生产构建与浏览器运行待验。
