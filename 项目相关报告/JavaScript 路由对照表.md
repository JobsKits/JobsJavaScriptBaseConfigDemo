# <span id="前言">JavaScript 路由对照表</span>

2026-12-01 对照运行中的 Swift UIKit 模拟器和此前引入的 Swift 目录快照。当前 [JavaScript 目录](../JobsByWebPackages/JobsWebLab/catalog.json) 按实际技术命名，截至 2026-12-15 包含 14 个分组、47 条可运行入口和 0 条二级路由。47 条入口各有功能图标。App 外壳的首页、搜索、最近使用、设置、世界时钟、用户信息、异常日志与旧关于链接另计 8 条页面路由。开屏、弹层与抽屉作为浮层统计。浏览器能力检测与原生宿主要求见 [资产盘点](<./JavaScript App 骨架资产盘点.md>)。

## 一、<span id="current-routes">JavaScript 当前目录</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

| 分组 | 页面 | JavaScript 技术 | 实现范围 | 路由 ID | 位置 |
| --- | --- | --- | --- | --- | --- |
| 微应用与容器技术学习 | JavaScript ↔ 原生 SDK | `iOS WKWebView / Android WebView` | iOS / Android 宿主 | `NativeSDKBridgeDemo` | [源码](../src/Sections/micro-apps/native-bridge.js) |
| 微应用与容器技术学习 | 网页与 iframe 双向消息 | `window.postMessage` | JS / Web 实现 | `JobsMicroApplicationDemoVC` | [源码](../src/Sections/micro-apps/container-labs.js) |
| 微应用与容器技术学习 | 多账号独立会话 | `localStorage` | JS / Web 教学子集 | `JobsMultiSessionDemoVC` | [源码](../src/Sections/micro-apps/container-labs.js) |
| 微应用与容器技术学习 | 微应用注册表 | `JavaScript` | JS / Web 教学子集 | `JobsMPaaSDemoVC` | [源码](../src/Sections/micro-apps/container-labs.js) |
| 微应用与容器技术学习 | 命名空间草稿与路径校验 | `localStorage` | JS / Web 实现 | `JobsSandboxDemoVC` | [源码](../src/Sections/micro-apps/container-labs.js) |
| 微应用与容器技术学习 | PWA 离线页面 | `Service Worker · Cache API` | 系统浏览器 | `JobsPWADemoVC` | [源码](../src/Sections/micro-apps/container-labs.js) |
| 数据库 | IndexedDB | `对象仓库、索引与事务` | JS / Web 实现 | `IndexedDBDemo` | [源码](../src/Sections/database/database-labs.js) |
| 数据库 | localStorage | `同源共享的持久键值存储` | JS / Web 实现 | `LocalStorageDemo` | [源码](../src/Sections/database/database-labs.js) |
| 数据库 | sessionStorage | `当前标签页会话的键值存储` | JS / Web 实现 | `SessionStorageDemo` | [源码](../src/Sections/database/database-labs.js) |
| 数据库 | JobsMobileDB | `WebAssembly · OPFS` | 真实核心与同源持久化 | `JobsMobileDBDemo` | [页面](../src/Sections/database/mobile-db.js) · [逻辑](../Packages/JobsMobileDB/Assets/Demo.mjs) |
| 基础功能与导航容器 | 九宫格 | `Pointer Events · File API` | 独立模块，支持编辑或只读 | `JobsMediaGridDemoVC` | [源码](../src/Sections/basic-navigation/media-grid-demos.js) |
| 基础功能与导航容器 | 朋友圈 | `DOM · CSS · HTML video` | 本地动态，复用只读九宫格 | `JobsMediaGridMomentsDemoVC` | [源码](../src/Sections/basic-navigation/media-grid-demos.js) |
| 浏览器与设备能力 | 剪贴板与粘贴反馈 | `Clipboard API` | JS / Web 实现 | `JobsClipboardCueDemoVC` | [源码](../src/Sections/shared/extended-labs.js) |
| 浏览器与设备能力 | 本地图片与 CSS 滤镜 | `File API · CSS filter` | JS / Web 教学子集 | `PhotoAlbumDemoVC` | [源码](../src/Sections/shared/extended-labs.js) |
| 计时与进度 | 节流与防抖 | `Performance API · setTimeout` | JS / Web 实现 | `JobsWorkerDemoVC` | [源码](../src/Sections/shared/labs.js) |
| 计时与进度 | 正计时 | `Performance API` | JS / Web 实现 | `TimerDemoVC` | [源码](../src/Sections/shared/labs.js) |
| 计时与进度 | 指针旋转时钟 | `Date · CSS rotate` | JS / Web 实现 | `JobsImageRotationDemoVC` | [源码](../src/Sections/shared/labs.js) |
| 计时与进度 | 自动轮播 | `setInterval · CSS` | JS / Web 教学子集 | `JobsMarqueeDemoVC` | [源码](../src/Sections/shared/extended-labs.js) |
| 计时与进度 | 倒计时按钮 | `Performance API` | JS / Web 实现 | `JobsCountdownDemoVC` | [源码](../src/Sections/shared/labs.js) |
| 计时与进度 | 本地时钟 | `Date · Intl.DateTimeFormat` | JS / Web 实现 | `ClockDemoVC` | [源码](../src/Sections/shared/labs.js) |
| 计时与进度 | 带进度条的倒计时 | `HTML progress` | JS / Web 实现 | `JobsCountdownLayerDemoVC` | [源码](../src/Sections/shared/labs.js) |
| 计时与进度 | 可调进度条 | `HTML range · progress` | JS / Web 实现 | `JobsProgressDemoVC` | [源码](../src/Sections/shared/labs.js) |
| 文本标签 | 可交互文本标签 | `DOM · CSS` | JS / Web 教学子集 | `JobsInteractiveLabelDemoVC` | [源码](../src/Sections/shared/extended-labs.js) |
| 文本标签 | 项目符号文本 | `HTML list` | JS / Web 实现 | `JobsBulletTextDemoVC` | [源码](../src/Sections/shared/extended-labs.js) |
| Web 组件与异步 | 公历与农历转换 | `Intl.DateTimeFormat` | JS / Web 实现 | `LunarDemoVC` | [源码](../src/Sections/shared/extended-labs.js) |
| Web 组件与异步 | Promise 并发与错误处理 | `Promise.all · Promise.allSettled` | JS / Web 实现 | `PromiseKitDemoVC` | [源码](../src/Sections/shared/extended-labs.js) |
| 网络请求 | Fetch 请求与取消 | `Fetch API · AbortController` | JS / Web 实现 | `JobsNetworkingDemoVC` | [源码](../src/Sections/shared/labs.js) |
| 网络请求 | ↔️ WebSocket 双向通信 | `WebSocket` · `websocket_chat` | 浏览器已验 | `JobsWebSocketDemoVC` | [源码](../src/Sections/networking/websocket-lab.js) |
| 炫技特效 | 可滑动卡片 | `CSS transforms · Pointer Events` | JS / Web 教学子集 | `JobsCardStackDemoVC` | [源码](../src/Sections/shared/extended-labs.js) |
| Web 界面与表单 | 按钮与交互状态 | `HTML button · ARIA` | JS / Web 实现 | `UIButtonDemoVC` | [源码](../src/Sections/shared/labs.js) |
| Web 界面与表单 | 单行输入与密码 | `HTML input` | JS / Web 实现 | `UITextFieldDemoVC` | [源码](../src/Sections/shared/extended-labs.js) |
| Web 界面与表单 | 多行文本输入 | `HTML textarea` | JS / Web 实现 | `UITextViewDemoVC` | [源码](../src/Sections/shared/extended-labs.js) |
| Web 界面与表单 | 目录查询 | `JavaScript` | JS / Web 实现 | `JobsSwiftSearcherDemoVC` | [源码](../src/Sections/shared/labs.js) |
| Web 界面与表单 | 长按与右键操作 | `Pointer Events · contextmenu` | JS / Web 教学子集 | `JobsContextMenuDemoVC` | [源码](../src/Sections/shared/extended-labs.js) |
| 实用工具集 | 随机数与概率 | `JavaScript` | JS / Web 实现 | `JobsRandomNumberDemoVC` | [源码](../src/Sections/shared/extended-labs.js) |
| 实用工具集 | 日期选择器 | `HTML input[type=date]` | JS / Web 实现 | `JobsSwiftCalendarDemoVC` | [源码](../src/Sections/shared/labs.js) |
| 实用工具集 | 数字步进输入 | `HTML button · output` | JS / Web 实现 | `JobsSwiftNumberStepperDemoVC` | [源码](../src/Sections/shared/labs.js) |
| 实用工具集 | 标签页切换 | `ARIA tabs` | JS / Web 实现 | `TabBarDemoVC` | [源码](../src/Sections/shared/extended-labs.js) |
| 实用工具集 | 短时提示 | `ARIA live region` | JS / Web 实现 | `ToastDemoVC` | [源码](../src/Sections/shared/labs.js) |
| 实用工具集 | 网页对话框 | `HTML dialog` | JS / Web 实现 | `UIAlertDemoVC` | [源码](../src/Sections/shared/labs.js) |
| 实用工具集 | 二维码与条形码 | `Canvas · jsbarcode · qrcode-generator` | JS / Web 实现 | `QRCodeDemoVC` | [源码](../src/Sections/shared/extended-labs.js) |
| 实用工具集 | 中国大陆身份证号码校验 | `JavaScript` | JS / Web 实现 | `CNIDDemoVC` | [源码](../src/Sections/shared/extended-labs.js) |
| 常见功能页面 | 消息 | `JobsWebAdvancedList` | JS / Web 实现 | `MessageListDemoVC` | [源码](../src/Sections/feature-pages/message-list.js) |
| 富文本与普通文本 | 富文本预览 | `DOM · CSS` | JS / Web 教学子集 | `RichTextDemoVC` | [源码](../src/Sections/shared/extended-labs.js) |
| 富文本与普通文本 | Unicode 文本统计 | `JavaScript String` | JS / Web 实现 | `JobsTextDemoVC` | [源码](../src/Sections/shared/labs.js) |
| 富文本与普通文本 | 文本压缩与解压 | `CompressionStream` | JS / Web 教学子集 | `JobsStringCompressionDemoVC` | [源码](../src/Sections/shared/extended-labs.js) |
| 其他 | JSON 解码与值规范化 | `JSON.parse` | JS / Web 教学子集 | `SafeCodableDemoVC` | [源码](../src/Sections/shared/extended-labs.js) |

## 二、<span id="swift-audit">此前导入的 Swift 目录逐项核对</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

保留有等价实现的旧链接。Core Data、FMDB、Realm、WCDB、ObjectBox 的旧链接指向 IndexedDB，首次打开会迁移旧 Web 样例记录。这些旧名称仅用于对照和兼容，首页及搜索结果显示当前 JavaScript 技术。

| Swift 分组 | Swift 页面 | 原控制器 ID | 在 JavaScript 工程中的去向 |
| --- | --- | --- | --- |
| 微应用与容器技术学习 | 微应用 / 微程序：JS 与 Native 白名单桥接 | `JobsMicroApplicationDemoVC` | `JobsMicroApplicationDemoVC` · 网页与 iframe 双向消息 |
| 微应用与容器技术学习 | 应用多开：宿主内独立账号会话 | `JobsMultiSessionDemoVC` | `JobsMultiSessionDemoVC` · 多账号独立会话 |
| 微应用与容器技术学习 | mPaaS：平台能力协议与本地适配器 | `JobsMPaaSDemoVC` | `JobsMPaaSDemoVC` · 微应用注册表 |
| 微应用与容器技术学习 | 沙箱环境：命名空间文件与越界拒绝 | `JobsSandboxDemoVC` | `JobsSandboxDemoVC` · 命名空间草稿与路径校验 |
| 微应用与容器技术学习 | PWA：原生离线包与 Service Worker | `JobsPWADemoVC` | `JobsPWADemoVC` · PWA 离线页面 |
| 数据库 | Core Data本地数据库示例 | `JobsCoreDataDemoVC` | `IndexedDBDemo` · IndexedDB |
| 数据库 | FMDB示例 | `FMDBDemoVC` | `IndexedDBDemo` · IndexedDB |
| 数据库 | Realm示例 | `JobsRealmDemoVC` | `IndexedDBDemo` · IndexedDB |
| 数据库 | WCDB 示例 | `WCDBDemoVC` | `IndexedDBDemo` · IndexedDB |
| 数据库 | ObjectBox | `ObjectBoxDemoVC` | `IndexedDBDemo` · IndexedDB |
| 系统能力与硬件通信 | 应用间跳转 | `JobsAppJumpDemoVC` | 原生或第三方 SDK 能力，移出运行目录 |
| 系统能力与硬件通信 | Rust OCR 离线识别 | `JobsRustOCRDemoVC` | 原生或第三方 SDK 能力，移出运行目录 |
| 系统能力与硬件通信 | ARKit · 空间实验室 | `JobsARKitDemoVC` | 原生或第三方 SDK 能力，移出运行目录 |
| 系统能力与硬件通信 | Core Text 排版实验 | `CoreTextLearningDemoVC` | 原生或第三方 SDK 能力，移出运行目录 |
| 系统能力与硬件通信 | 设备越狱风险检测与业务门禁 | `JobsDeviceGuardDemoVC` | 原生或第三方 SDK 能力，移出运行目录 |
| 系统能力与硬件通信 | 本地录音与音频管理 | `JobsAudioRecorderDemoVC` | 原生或第三方 SDK 能力，移出运行目录 |
| 系统能力与硬件通信 | 语音消息与倍速播放 | `JobsVoicePlaybackDemoVC` | 原生或第三方 SDK 能力，移出运行目录 |
| 系统能力与硬件通信 | 📶 JobsBluetooth 全能力 Demo | `JobsBluetoothDemoVC` | 原生或第三方 SDK 能力，移出运行目录 |
| 系统能力与硬件通信 | 🧭 CoreMotion DSL Demo | `JobsCoreMotionDemoVC` | 原生或第三方 SDK 能力，移出运行目录 |
| 系统能力与硬件通信 | 🪟 SceneDelegate 多场景与窗口会话 | `JobsSceneDelegateDemoVC` | 原生或第三方 SDK 能力，移出运行目录 |
| 系统能力与硬件通信 | 📳 动作切换 App 图标 | `JobsMotionAppIconDemoVC` | 原生或第三方 SDK 能力，移出运行目录 |
| 系统能力与硬件通信 | 📸 截屏后 Tips 提示 | `JobsScreenshotTipsDemoVC` | 原生或第三方 SDK 能力，移出运行目录 |
| 系统能力与硬件通信 | 🙈 禁止截屏：敏感内容保护 | `JobsScreenshotProtectionDemoVC` | 原生或第三方 SDK 能力，移出运行目录 |
| 系统能力与硬件通信 | 📱 全局横竖屏切换 | `JobsLandscapeSwitchDemoVC` | 原生或第三方 SDK 能力，移出运行目录 |
| 系统能力与硬件通信 | 📋 系统剪贴板及粘贴提示 | `JobsClipboardCueDemoVC` | `JobsClipboardCueDemoVC` · 剪贴板与粘贴反馈 |
| 系统能力与硬件通信 | 📱 iOS Widget | `JobsWidgetDemoVC` | 原生或第三方 SDK 能力，移出运行目录 |
| JobsSwiftTimer系列衍生产品 | 🐯 节流防抖 | `JobsWorkerDemoVC` | `JobsWorkerDemoVC` · 节流与防抖 |
| JobsSwiftTimer系列衍生产品 | 🧠 任务中枢@TaskCenter | `TaskCenterComponentDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| JobsSwiftTimer系列衍生产品 | ⏰ JobsSwiftTimer | `TimerDemoVC` | `TimerDemoVC` · 正计时 |
| JobsSwiftTimer系列衍生产品 | 🛠️ Jobs时间管理大师 | `JobsTimerMgrDemoVC` | `TimerDemoVC` · 正计时 |
| JobsSwiftTimer系列衍生产品 | 🎲 时时彩@单页面管理多个Timer | `JobsMultiTimerTableDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| JobsSwiftTimer系列衍生产品 | 动态时钟图标｜顺/逆时针 | `JobsImageRotationDemoVC` | `JobsImageRotationDemoVC` · 指针旋转时钟 |
| JobsSwiftTimer系列衍生产品 | 🏷️ 动效数字按钮 | `AnimatedButtonNumberDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| JobsSwiftTimer系列衍生产品 | 🐎 跑马灯 / 🛞 轮播图 | `JobsMarqueeDemoVC` | `JobsMarqueeDemoVC` · 自动轮播 |
| JobsSwiftTimer系列衍生产品 | 下拉头像历史 | `JobsAvatarHistoryDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| JobsSwiftTimer系列衍生产品 | 💥 倒计时按钮 | `JobsCountdownDemoVC` | `JobsCountdownDemoVC` · 倒计时按钮 |
| JobsSwiftTimer系列衍生产品 | 时钟 | `ClockDemoVC` | `ClockDemoVC` · 本地时钟 |
| JobsSwiftTimer系列衍生产品 | 🎲 抽奖轮盘@仿系统减速曲线 | `LuckyWheelDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| JobsSwiftTimer系列衍生产品 | 🧧 红包雨 | `RedPacketRainDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| JobsSwiftTimer系列衍生产品 | 💣 任意UIView.layer@导火索倒计时效果 | `JobsCountdownLayerDemoVC` | `JobsCountdownLayerDemoVC` · 带进度条的倒计时 |
| JobsSwiftTimer系列衍生产品 | 系统进度条 | `JobsSysProgressDemoVC` | `JobsProgressDemoVC` · 可调进度条 |
| JobsSwiftTimer系列衍生产品 | 自定义进度条（进度值+前进方向） | `JobsProgressDemoVC` | `JobsProgressDemoVC` · 可调进度条 |
| Label | 🏷️ 动效数字标签 | `AnimationEffectLabelDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| Label | 🏷️ UILabel+Scrolling｜四种定尺寸文字策略 | `UILabelScrollingDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| Label | 🏷️ UILabel / UIButton.titleLabel 表现列表 | `JobsLabelBehaviorDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| Label | 🏷️ 可交互自定义 Label | `JobsInteractiveLabelDemoVC` | `JobsInteractiveLabelDemoVC` · 可交互文本标签 |
| Label | • 带小圆点文本及对齐 | `JobsBulletTextDemoVC` | `JobsBulletTextDemoVC` · 项目符号文本 |
| Label | 🔄 UILabel 文字旋转 | `JobsLabelRotationDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 阿里巴巴矢量图标库 | JobsIconfont｜图片、图标字体与文字字体 | `JobsIconfontDemoListVC` | 当前没有真实 JS 实现，移出运行目录 |
| 阿里巴巴矢量图标库 | 远程图片与错误兜底 | `JobsIconfontDemoListVC.remoteImage` | 当前没有真实 JS 实现，移出运行目录 |
| 阿里巴巴矢量图标库 | 列表复用与防串图 | `JobsIconfontDemoListVC.reuse` | 当前没有真实 JS 实现，移出运行目录 |
| 阿里巴巴矢量图标库 | 缓存命中、清理与重载 | `JobsIconfontDemoListVC.cache` | 当前没有真实 JS 实现，移出运行目录 |
| 阿里巴巴矢量图标库 | Icon Font / Unicode / UIImage | `JobsIconfontDemoListVC.iconFont` | 当前没有真实 JS 实现，移出运行目录 |
| 阿里巴巴矢量图标库 | 阿里妈妈文字字体 | `JobsIconfontDemoListVC.textFont` | 当前没有真实 JS 实现，移出运行目录 |
| Pods集成@其他外源框架使用示例 | 🔽 下拉三角小菜单 | `FSPopoverDemoVC` | `UIAlertDemoVC` · 网页对话框 |
| Pods集成@其他外源框架使用示例 | 🏞️ 利用第三方进行图片加载 | `PicLoadDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| Pods集成@其他外源框架使用示例 | 🍚 选择器 | `BRPickerDemoVC` | `JobsSwiftCalendarDemoVC` · 日期选择器 |
| Pods集成@其他外源框架使用示例 | 🌛 朋友圈@GKPhotoBrowserByUIKit | `GKPhotoBrowserByUIKitDemoVC` | 原生或第三方 SDK 能力，移出运行目录 |
| Pods集成@其他外源框架使用示例 | 🌛 朋友圈@GKPhotoBrowserByTexture | `GKPhotoBrowserByTextureSwiftSupportDemoVC` | 原生或第三方 SDK 能力，移出运行目录 |
| Pods集成@其他外源框架使用示例 | 📖 Texture | `ComponentKitLikeKitchenSinkVC` | 原生或第三方 SDK 能力，移出运行目录 |
| Pods集成@其他外源框架使用示例 | 📅 日历 | `LunarDemoVC` | `LunarDemoVC` · 公历与农历转换 |
| Pods集成@其他外源框架使用示例 | 📊 Excel | `XLSXDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| Pods集成@其他外源框架使用示例 | 🪵 PDF | `PDFDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| Pods集成@其他外源框架使用示例 | 😝 PromiseKit | `PromiseKitDemoVC` | `PromiseKitDemoVC` · Promise 并发与错误处理 |
| Pods集成@其他外源框架使用示例 | 🧒 Lottie动画 | `LottieDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| Pods集成@其他外源框架使用示例 | ☠️ 骨架屏 | `SkeletonViewDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| Pods集成@其他外源框架使用示例 | 🌹 弹出方式 | `SwiftEntryKitDemoVC` | `UIAlertDemoVC` · 网页对话框 |
| Pods集成@其他外源框架使用示例 | 💬 LiveChat | `LiveChatDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| Pods集成@网络请求适用示例 | 🌍 JobsNetworking 公共网络接口 | `JobsNetworkingListDemoVC` | `JobsNetworkingDemoVC` · Fetch 请求与取消 |
| Pods集成@网络请求适用示例 | Demo@ 请求接口.swift | `JobsNetworkingListDemoVC.requestAPI` | `JobsNetworkingDemoVC` · Fetch 请求与取消 |
| Pods集成@网络请求适用示例 | Demo@ 上传文件.swift | `JobsNetworkingListDemoVC.uploadFile` | 当前没有真实 JS 实现，移出运行目录 |
| Pods集成@网络请求适用示例 | Demo@ 同步并发请求.swift | `JobsNetworkingListDemoVC.concurrentRequests` | 当前没有真实 JS 实现，移出运行目录 |
| Pods集成@网络请求适用示例 | Demo@ 下载文件到本地.swift | `JobsNetworkingListDemoVC.downloadToLocal` | 当前没有真实 JS 实现，移出运行目录 |
| Pods集成@网络请求适用示例 | Demo@ 一般数据请求.swift | `JobsNetworkingListDemoVC.generalRequest` | `JobsNetworkingDemoVC` · Fetch 请求与取消 |
| Pods集成@网络请求适用示例 | 🌍 JobsNetworking 本地模拟数据 | `JobsNetworkingDemoVC` | `JobsNetworkingDemoVC` · Fetch 请求与取消 |
| Pods集成@网络请求适用示例 | 🐒 猿题库网络请求框架@Objc | `YTKNetworkDemoVC` | `JobsNetworkingDemoVC` · Fetch 请求与取消 |
| Pods集成@网络请求适用示例 | GET | `YTKNetworkDemoVC.GET` | `JobsNetworkingDemoVC` · Fetch 请求与取消 |
| Pods集成@网络请求适用示例 | POST | `YTKNetworkDemoVC.POST` | `JobsNetworkingDemoVC` · Fetch 请求与取消 |
| Pods集成@网络请求适用示例 | PUT | `YTKNetworkDemoVC.PUT` | `JobsNetworkingDemoVC` · Fetch 请求与取消 |
| Pods集成@网络请求适用示例 | DELETE | `YTKNetworkDemoVC.DELETE` | `JobsNetworkingDemoVC` · Fetch 请求与取消 |
| Pods集成@网络请求适用示例 | PATCH | `YTKNetworkDemoVC.PATCH` | `JobsNetworkingDemoVC` · Fetch 请求与取消 |
| Pods集成@网络请求适用示例 | HEAD | `YTKNetworkDemoVC.HEAD` | `JobsNetworkingDemoVC` · Fetch 请求与取消 |
| Pods集成@网络请求适用示例 | OPTIONS | `YTKNetworkDemoVC.OPTIONS` | `JobsNetworkingDemoVC` · Fetch 请求与取消 |
| Pods集成@网络请求适用示例 | CONNECT | `YTKNetworkDemoVC.CONNECT` | `JobsNetworkingDemoVC` · Fetch 请求与取消 |
| Pods集成@网络请求适用示例 | TRACE | `YTKNetworkDemoVC.TRACE` | `JobsNetworkingDemoVC` · Fetch 请求与取消 |
| Pods集成@网络请求适用示例 | ↔️ WebSocket 双向通信 | `JobsWebSocketDemoVC` | `JobsWebSocketDemoVC` · WebSocket 双向通信 |
| Pods集成@网络请求适用示例 | 🛜 Moya网络请求框架 | `MoyaDemoVC` | `JobsNetworkingDemoVC` · Fetch 请求与取消 |
| Pods集成@网络请求适用示例 | 🛜 Alamofire网络请求框架 | `AFDemoVC` | `JobsNetworkingDemoVC` · Fetch 请求与取消 |
| 3rd集成@区分设备条件编译 | 🚀 Unity | `UnityDemoVC` | 原生或第三方 SDK 能力，移出运行目录 |
| 3rd集成@区分设备条件编译 | 🐦 Swift ➤ Flutter | `FlutterDemoVC` | 原生或第三方 SDK 能力，移出运行目录 |
| 直播项目相关 | ⏺️ 本地录制到系统相册 | `HKLocalRecordVC` | 当前没有真实 JS 实现，移出运行目录 |
| 直播项目相关 | 🌘 直播间@滚动留言 | `LiveCommentDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 直播项目相关 | 📺 直播推流 | `HKLiveVC` | 当前没有真实 JS 实现，移出运行目录 |
| 直播项目相关 | 📹 播放器@BMPlayer(🛜 网络流量监控) | `BMPlayerDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 直播项目相关 | 📹 播放器@PNPlayer | `PNPlayerDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 炫技特效 | 🗜️ UITableViewCell的折叠效果 | `FoldTableDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 炫技特效 | 👛 钱包卡片效果 | `JobsWalletDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 炫技特效 | ☁️ 镂空特效 | `TransparentRegionVC` | 当前没有真实 JS 实现，移出运行目录 |
| 炫技特效 | 🧩 打马赛克 | `MosaicDemoListVC` | 当前没有真实 JS 实现，移出运行目录 |
| 炫技特效 | 整图粗细马赛克 | `MosaicDemoListVC.wholeImage` | 当前没有真实 JS 实现，移出运行目录 |
| 炫技特效 | 手势涂抹马赛克 | `MosaicDemoListVC.brush` | 当前没有真实 JS 实现，移出运行目录 |
| 炫技特效 | 👍 长按点赞冒泡 | `JobsLongPressLikeDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 炫技特效 | 🔴 抖音双球刷新动画 | `JobsDouyinRefreshDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 炫技特效 | 🌍 球形特效（可拖动点选） | `SphereDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 炫技特效 | 🔘 不规则形状按钮 | `IrregularButtonDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 炫技特效 | 🃏 GXCard 式滑动卡片堆 | `JobsCardStackDemoVC` | `JobsCardStackDemoVC` · 可滑动卡片 |
| 炫技特效 | ↕️ 指定 Y 区间拖动并吸附 | `JobsDockingScrollDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 炫技特效 | 🧭 苹果滑动开锁@带骨架屏的呼吸效果 | `SlideToUnlockDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 炫技特效 | 🔒 手势解锁 | `GestureUnlockDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 炫技特效 | ⏱️ 仪表盘 | `FTDashboadDemoVC` | `JobsProgressDemoVC` · 可调进度条 |
| 实用UI@Sys | 🔘 按钮的替代解决方案 | `JobsButtonDemoVC` | `UIButtonDemoVC` · 按钮与交互状态 |
| 实用UI@Sys | 🔘 按钮 | `UIButtonDemoVC` | `UIButtonDemoVC` · 按钮与交互状态 |
| 实用UI@Sys | 🔘 依据状态为按钮设置不同背景颜色 | `UIButtonBackgroundColorDemoVC` | `UIButtonDemoVC` · 按钮与交互状态 |
| 实用UI@Sys | 🌞 BaseWebView | `BaseWebViewDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 实用UI@Sys | ✍️ UITextField | `UITextFieldDemoVC` | `UITextFieldDemoVC` · 单行输入与密码 |
| 实用UI@Sys | ✍️ UITextView | `UITextViewDemoVC` | `UITextViewDemoVC` · 多行文本输入 |
| 实用UI@Sys | ✍️ 手写板｜本地保存与离开确认 | `JobsHandwritingDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 实用UI@Sys | 🗄️ UITableView | `EmptyTableViewDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 实用UI@Sys | 🗄️ UITableView设置圆角和边距 | `UITableViewCellCornerDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 实用UI@Sys | 🗄️ UICollectionView | `EmptyCollectionViewDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 实用UI@Sys | 💬 JobsSwiftComment | `JobsSwiftCommentDemoVC` | 原生或第三方 SDK 能力，移出运行目录 |
| 实用UI@Sys | 🔍 JobsSwiftSearcher | `JobsSwiftSearcherDemoVC` | `JobsSwiftSearcherDemoVC` · 目录查询 |
| 实用UI@Sys | 👆 3D Touch / Context Menu | `JobsContextMenuDemoVC` | `JobsContextMenuDemoVC` · 长按与右键操作 |
| 实用UI@Sys | 😂 按钮完全覆盖在 Cell 上 | `JobsButtonCoverCellDemoListVC` | 当前没有真实 JS 实现，移出运行目录 |
| 实用UI@Sys | UITableViewCell 形式 | `JobsButtonCoverCellDemoListVC.tableView` | 当前没有真实 JS 实现，移出运行目录 |
| 实用UI@Sys | UICollectionViewCell 形式 | `JobsButtonCoverCellDemoListVC.collectionView` | 当前没有真实 JS 实现，移出运行目录 |
| 实用UI@Sys | 🧭 系统导航栏@富文本标题 | `JobsNavigationDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 实用工具集 | 🪲 JobsDebugPanel 调试面板与环境切换 | `JobsDebugPanelDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 实用工具集 | 📢 本地通知 | `LocalNotificationDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 实用工具集 | 🧹 JobsSwiftRefresher | `JobsSwiftRefresherDemoVC` | 原生或第三方 SDK 能力，移出运行目录 |
| 实用工具集 | ⌨️ 键盘 | `KeyboardDemoVC` | `UITextFieldDemoVC` · 单行输入与密码 |
| 实用工具集 | 📷 相机/相册/录像与照片滤镜 | `PhotoAlbumDemoVC` | `PhotoAlbumDemoVC` · 本地图片与 CSS 滤镜 |
| 实用工具集 | 🔐 图片加盐后转字符串存取 | `JobsSaltedImageStoreDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 实用工具集 | 🎲 随机数测试模块 | `JobsRandomNumberDemoVC` | `JobsRandomNumberDemoVC` · 随机数与概率 |
| 实用工具集 | 🌍 JobsSwiftCountryCodeCtrl | `JobsSwiftCountryCodeCtrlDemoVC` | 原生或第三方 SDK 能力，移出运行目录 |
| 实用工具集 | 📅 JobsSwiftCalendar | `JobsSwiftCalendarDemoVC` | `JobsSwiftCalendarDemoVC` · 日期选择器 |
| 实用工具集 | 📊 JobsSwiftExcel｜任意冻结列与四种文字策略 | `JobsSwiftExcelDemoVC` | 原生或第三方 SDK 能力，移出运行目录 |
| 实用工具集 | 🔥 JobsSwiftPatch | `JobsSwiftPatchDemoVC` | 原生或第三方 SDK 能力，移出运行目录 |
| 实用工具集 | 🕹️ ControlEvents | `JobsControlEventsDemoVC` | `UIButtonDemoVC` · 按钮与交互状态 |
| 实用工具集 | ➕ 数字步进输入 | `JobsSwiftNumberStepperDemoVC` | `JobsSwiftNumberStepperDemoVC` · 数字步进输入 |
| 实用工具集 | 图形验证码 | `JobsSwiftGraphicCaptchaDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 实用工具集 | 🌍 JobsTabBarCtrl | `TabBarDemoVC` | `TabBarDemoVC` · 标签页切换 |
| 实用工具集 | 🏷️ Toast | `ToastDemoVC` | `ToastDemoVC` · 短时提示 |
| 实用工具集 | ⚠️ 系统的弹出框 | `UIAlertDemoVC` | `UIAlertDemoVC` · 网页对话框 |
| 实用工具集 | 🐎 二维码/条形码 | `QRCodeDemoVC` | `QRCodeDemoVC` · 二维码与条形码 |
| 实用工具集 | 👮 中国大陆公民身份证号码校验 | `CNIDDemoVC` | `CNIDDemoVC` · 中国大陆身份证号码校验 |
| 实用工具集 | 🧧 TraitChange | `TraitChangeDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 实用工具集 | 🚀 JobsOpen | `JobsOpenDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 实用工具集 | SnapKit 约束动画 | `SnapKitAnimationDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 一些常见功能模块页面 | 消息 | `MessageListDemoVC` | `MessageListDemoVC` · 消息 |
| 一些常见功能模块页面 | 📝 图文发帖编辑与草稿存取 | `JobsPostDraftDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 一些常见功能模块页面 | 🔥 编辑个人资料 | `LGOEditProfileDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 一些常见功能模块页面 | 🏠 首页联动 | `HomeLinkageDemoListVC` | 当前没有真实 JS 实现，移出运行目录 |
| 一些常见功能模块页面 | 🏠 首页联动 | `HomeLinkageDemoListVC.cashback` | 当前没有真实 JS 实现，移出运行目录 |
| 一些常见功能模块页面 | 🧭 首页联动切换子页面@Pod | `HomeLinkageDemoListVC.linkageMenu` | 当前没有真实 JS 实现，移出运行目录 |
| 一些常见功能模块页面 | 🔑 JobsAppDoor｜双风格认证 | `JobsAppDoorDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| JXSegmentedView | 首页联动 | `CashbackRootVC` | 当前没有真实 JS 实现，移出运行目录 |
| 富文本/普通文本处理 | 📚 Markdown 文档浏览器 | `JobsMarkdownDocumentsDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 富文本/普通文本处理 | 🌋 富文本 | `RichTextDemoVC` | `RichTextDemoVC` · 富文本预览 |
| 富文本/普通文本处理 | 🌋 普通文本和富文本的融合数据类型 | `JobsTextDemoVC` | `JobsTextDemoVC` · Unicode 文本统计 |
| 富文本/普通文本处理 | 🗜️ 字符串压缩、解压 | `JobsStringCompressionDemoVC` | `JobsStringCompressionDemoVC` · 文本压缩与解压 |
| 安全推页面（高度自定义） | 🧩 UIView支持上下左右Push和原路返回 | `JobsViewPushDemoVC` | 原生或第三方 SDK 能力，移出运行目录 |
| 安全推页面（高度自定义） | 🗂️ 侧滑抽屉：方向、比例与跟随模式 | `JobsSideDrawerDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 安全推页面（高度自定义） | ⛑️ 支持上下左右安全Push和原路返回 | `SafetyPushDemoVC` | 当前没有真实 JS 实现，移出运行目录 |
| 安全推页面（高度自定义） | ⛑️ 安全Present | `SafetyPresentDemoVC` | `UIAlertDemoVC` · 网页对话框 |
| 其他 | 📦 本地 SPM 综合能力 | `SwiftPackageManagerDemoVC` | 原生或第三方 SDK 能力，移出运行目录 |
| 其他 | 🛢️ 解码 | `SafeCodableDemoVC` | `SafeCodableDemoVC` · JSON 解码与值规范化 |
| 其他 | ❄️ 雪花算法 | `SnowflakeDemoVC` | 当前没有真实 JS 实现，移出运行目录 |

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">我是有底线的➤点我回到首页</a>
