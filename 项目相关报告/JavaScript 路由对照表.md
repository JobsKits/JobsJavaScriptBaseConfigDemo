# JavaScript 路由对照表

2026-11-28 核对。以 Swift UIKit 控制器 ID 和 [目录快照](../JobsByWebPackages/JobsWebLab/catalog.json) 为准，统计一级及二级路由。

| 已接入 | 部分实现 | 子目录 | 待移植 | 总计 |
| --- | --- | --- | --- | --- |
| 23 | 45 | 6 | 94 | 168 |

状态表示当前源码覆盖，浏览器抽测范围见 [资产盘点](<./JavaScript App 骨架资产盘点.md>)。

| 分组 | Swift UIKit 入口 | 控制器 ID | 状态 | JavaScript |
| --- | --- | --- | --- | --- |
| 微应用与容器技术学习 | 微应用 / 微程序：JS 与 Native 白名单桥接 | `JobsMicroApplicationDemoVC` | 已接入 | [浏览器交互](../src/container-labs.js) |
| 微应用与容器技术学习 | 应用多开：宿主内独立账号会话 | `JobsMultiSessionDemoVC` | 部分实现 | [浏览器交互](../src/container-labs.js) |
| 微应用与容器技术学习 | mPaaS：平台能力协议与本地适配器 | `JobsMPaaSDemoVC` | 部分实现 | [浏览器交互](../src/container-labs.js) |
| 微应用与容器技术学习 | 沙箱环境：命名空间文件与越界拒绝 | `JobsSandboxDemoVC` | 已接入 | [浏览器交互](../src/container-labs.js) |
| 微应用与容器技术学习 | PWA：原生离线包与 Service Worker | `JobsPWADemoVC` | 已接入 | [浏览器交互](../src/container-labs.js) |
| 数据库 | Core Data本地数据库示例 | `JobsCoreDataDemoVC` | 部分实现 | [浏览器交互](../src/labs.js) |
| 数据库 | FMDB示例 | `FMDBDemoVC` | 部分实现 | [浏览器交互](../src/labs.js) |
| 数据库 | Realm示例 | `JobsRealmDemoVC` | 部分实现 | [浏览器交互](../src/labs.js) |
| 数据库 | WCDB 示例 | `WCDBDemoVC` | 部分实现 | [浏览器交互](../src/labs.js) |
| 数据库 | ObjectBox | `ObjectBoxDemoVC` | 部分实现 | [浏览器交互](../src/labs.js) |
| 系统能力与硬件通信 | 应用间跳转 | `JobsAppJumpDemoVC` | 待移植 | — |
| 系统能力与硬件通信 | Rust OCR 离线识别 | `JobsRustOCRDemoVC` | 待移植 | — |
| 系统能力与硬件通信 | ARKit · 空间实验室 | `JobsARKitDemoVC` | 待移植 | — |
| 系统能力与硬件通信 | Core Text 排版实验 | `CoreTextLearningDemoVC` | 待移植 | — |
| 系统能力与硬件通信 | 设备越狱风险检测与业务门禁 | `JobsDeviceGuardDemoVC` | 待移植 | — |
| 系统能力与硬件通信 | 本地录音与音频管理 | `JobsAudioRecorderDemoVC` | 待移植 | — |
| 系统能力与硬件通信 | 语音消息与倍速播放 | `JobsVoicePlaybackDemoVC` | 待移植 | — |
| 系统能力与硬件通信 | 📶 JobsBluetooth 全能力 Demo | `JobsBluetoothDemoVC` | 待移植 | — |
| 系统能力与硬件通信 | 🧭 CoreMotion DSL Demo | `JobsCoreMotionDemoVC` | 待移植 | — |
| 系统能力与硬件通信 | 🪟 SceneDelegate 多场景与窗口会话 | `JobsSceneDelegateDemoVC` | 待移植 | — |
| 系统能力与硬件通信 | 📳 动作切换 App 图标 | `JobsMotionAppIconDemoVC` | 待移植 | — |
| 系统能力与硬件通信 | 📸 截屏后 Tips 提示 | `JobsScreenshotTipsDemoVC` | 待移植 | — |
| 系统能力与硬件通信 | 🙈 禁止截屏：敏感内容保护 | `JobsScreenshotProtectionDemoVC` | 待移植 | — |
| 系统能力与硬件通信 | 📱 全局横竖屏切换 | `JobsLandscapeSwitchDemoVC` | 待移植 | — |
| 系统能力与硬件通信 | 📋 系统剪贴板及粘贴提示 | `JobsClipboardCueDemoVC` | 已接入 | [浏览器交互](../src/extended-labs.js) |
| 系统能力与硬件通信 | 📱 iOS Widget | `JobsWidgetDemoVC` | 待移植 | — |
| JobsSwiftTimer系列衍生产品 | 🐯 节流防抖 | `JobsWorkerDemoVC` | 已接入 | [浏览器交互](../src/labs.js) |
| JobsSwiftTimer系列衍生产品 | 🧠 任务中枢@TaskCenter | `TaskCenterComponentDemoVC` | 待移植 | — |
| JobsSwiftTimer系列衍生产品 | ⏰ JobsSwiftTimer | `TimerDemoVC` | 已接入 | [浏览器交互](../src/labs.js) |
| JobsSwiftTimer系列衍生产品 | 🛠️ Jobs时间管理大师 | `JobsTimerMgrDemoVC` | 已接入 | [浏览器交互](../src/labs.js) |
| JobsSwiftTimer系列衍生产品 | 🎲 时时彩@单页面管理多个Timer | `JobsMultiTimerTableDemoVC` | 待移植 | — |
| JobsSwiftTimer系列衍生产品 | 动态时钟图标｜顺/逆时针 | `JobsImageRotationDemoVC` | 已接入 | [浏览器交互](../src/labs.js) |
| JobsSwiftTimer系列衍生产品 | 🏷️ 动效数字按钮 | `AnimatedButtonNumberDemoVC` | 待移植 | — |
| JobsSwiftTimer系列衍生产品 | 🐎 跑马灯 / 🛞 轮播图 | `JobsMarqueeDemoVC` | 部分实现 | [浏览器交互](../src/extended-labs.js) |
| JobsSwiftTimer系列衍生产品 | 下拉头像历史 | `JobsAvatarHistoryDemoVC` | 待移植 | — |
| JobsSwiftTimer系列衍生产品 | 💥 倒计时按钮 | `JobsCountdownDemoVC` | 已接入 | [浏览器交互](../src/labs.js) |
| JobsSwiftTimer系列衍生产品 | 时钟 | `ClockDemoVC` | 已接入 | [浏览器交互](../src/labs.js) |
| JobsSwiftTimer系列衍生产品 | 🎲 抽奖轮盘@仿系统减速曲线 | `LuckyWheelDemoVC` | 待移植 | — |
| JobsSwiftTimer系列衍生产品 | 🧧 红包雨 | `RedPacketRainDemoVC` | 待移植 | — |
| JobsSwiftTimer系列衍生产品 | 💣 任意UIView.layer@导火索倒计时效果 | `JobsCountdownLayerDemoVC` | 已接入 | [浏览器交互](../src/labs.js) |
| JobsSwiftTimer系列衍生产品 | 系统进度条 | `JobsSysProgressDemoVC` | 部分实现 | [浏览器交互](../src/labs.js) |
| JobsSwiftTimer系列衍生产品 | 自定义进度条（进度值+前进方向） | `JobsProgressDemoVC` | 部分实现 | [浏览器交互](../src/labs.js) |
| Label | 🏷️ 动效数字标签 | `AnimationEffectLabelDemoVC` | 待移植 | — |
| Label | 🏷️ UILabel+Scrolling｜四种定尺寸文字策略 | `UILabelScrollingDemoVC` | 待移植 | — |
| Label | 🏷️ UILabel / UIButton.titleLabel 表现列表 | `JobsLabelBehaviorDemoVC` | 待移植 | — |
| Label | 🏷️ 可交互自定义 Label | `JobsInteractiveLabelDemoVC` | 部分实现 | [浏览器交互](../src/extended-labs.js) |
| Label | • 带小圆点文本及对齐 | `JobsBulletTextDemoVC` | 已接入 | [浏览器交互](../src/extended-labs.js) |
| Label | 🔄 UILabel 文字旋转 | `JobsLabelRotationDemoVC` | 待移植 | — |
| 阿里巴巴矢量图标库 | JobsIconfont｜图片、图标字体与文字字体 | `JobsIconfontDemoListVC` | 子目录 | [子路由](../src/main.js) |
| 阿里巴巴矢量图标库 | 远程图片与错误兜底 | `JobsIconfontDemoListVC.remoteImage` | 待移植 | — |
| 阿里巴巴矢量图标库 | 列表复用与防串图 | `JobsIconfontDemoListVC.reuse` | 待移植 | — |
| 阿里巴巴矢量图标库 | 缓存命中、清理与重载 | `JobsIconfontDemoListVC.cache` | 待移植 | — |
| 阿里巴巴矢量图标库 | Icon Font / Unicode / UIImage | `JobsIconfontDemoListVC.iconFont` | 待移植 | — |
| 阿里巴巴矢量图标库 | 阿里妈妈文字字体 | `JobsIconfontDemoListVC.textFont` | 待移植 | — |
| Pods集成@其他外源框架使用示例 | 🔽 下拉三角小菜单 | `FSPopoverDemoVC` | 部分实现 | [浏览器交互](../src/labs.js) |
| Pods集成@其他外源框架使用示例 | 🏞️ 利用第三方进行图片加载 | `PicLoadDemoVC` | 待移植 | — |
| Pods集成@其他外源框架使用示例 | 🍚 选择器 | `BRPickerDemoVC` | 部分实现 | [浏览器交互](../src/labs.js) |
| Pods集成@其他外源框架使用示例 | 🌛 朋友圈@GKPhotoBrowserByUIKit | `GKPhotoBrowserByUIKitDemoVC` | 待移植 | — |
| Pods集成@其他外源框架使用示例 | 🌛 朋友圈@GKPhotoBrowserByTexture | `GKPhotoBrowserByTextureSwiftSupportDemoVC` | 待移植 | — |
| Pods集成@其他外源框架使用示例 | 📖 Texture | `ComponentKitLikeKitchenSinkVC` | 待移植 | — |
| Pods集成@其他外源框架使用示例 | 📅 日历 | `LunarDemoVC` | 已接入 | [浏览器交互](../src/extended-labs.js) |
| Pods集成@其他外源框架使用示例 | 📊 Excel | `XLSXDemoVC` | 待移植 | — |
| Pods集成@其他外源框架使用示例 | 🪵 PDF | `PDFDemoVC` | 待移植 | — |
| Pods集成@其他外源框架使用示例 | 😝 PromiseKit | `PromiseKitDemoVC` | 已接入 | [浏览器交互](../src/extended-labs.js) |
| Pods集成@其他外源框架使用示例 | 🧒 Lottie动画 | `LottieDemoVC` | 待移植 | — |
| Pods集成@其他外源框架使用示例 | ☠️ 骨架屏 | `SkeletonViewDemoVC` | 待移植 | — |
| Pods集成@其他外源框架使用示例 | 🌹 弹出方式 | `SwiftEntryKitDemoVC` | 部分实现 | [浏览器交互](../src/labs.js) |
| Pods集成@其他外源框架使用示例 | 💬 LiveChat | `LiveChatDemoVC` | 待移植 | — |
| Pods集成@网络请求适用示例 | 🌍 JobsNetworking 公共网络接口 | `JobsNetworkingListDemoVC` | 子目录 | [子路由](../src/main.js) |
| Pods集成@网络请求适用示例 | Demo@ 请求接口.swift | `JobsNetworkingListDemoVC.requestAPI` | 部分实现 | [浏览器交互](../src/labs.js) |
| Pods集成@网络请求适用示例 | Demo@ 上传文件.swift | `JobsNetworkingListDemoVC.uploadFile` | 待移植 | — |
| Pods集成@网络请求适用示例 | Demo@ 同步并发请求.swift | `JobsNetworkingListDemoVC.concurrentRequests` | 待移植 | — |
| Pods集成@网络请求适用示例 | Demo@ 下载文件到本地.swift | `JobsNetworkingListDemoVC.downloadToLocal` | 待移植 | — |
| Pods集成@网络请求适用示例 | Demo@ 一般数据请求.swift | `JobsNetworkingListDemoVC.generalRequest` | 部分实现 | [浏览器交互](../src/labs.js) |
| Pods集成@网络请求适用示例 | 🌍 JobsNetworking 本地模拟数据 | `JobsNetworkingDemoVC` | 部分实现 | [浏览器交互](../src/labs.js) |
| Pods集成@网络请求适用示例 | 🐒 猿题库网络请求框架@Objc | `YTKNetworkDemoVC` | 子目录 | [子路由](../src/main.js) |
| Pods集成@网络请求适用示例 | GET | `YTKNetworkDemoVC.GET` | 部分实现 | [浏览器交互](../src/labs.js) |
| Pods集成@网络请求适用示例 | POST | `YTKNetworkDemoVC.POST` | 部分实现 | [浏览器交互](../src/labs.js) |
| Pods集成@网络请求适用示例 | PUT | `YTKNetworkDemoVC.PUT` | 部分实现 | [浏览器交互](../src/labs.js) |
| Pods集成@网络请求适用示例 | DELETE | `YTKNetworkDemoVC.DELETE` | 部分实现 | [浏览器交互](../src/labs.js) |
| Pods集成@网络请求适用示例 | PATCH | `YTKNetworkDemoVC.PATCH` | 部分实现 | [浏览器交互](../src/labs.js) |
| Pods集成@网络请求适用示例 | HEAD | `YTKNetworkDemoVC.HEAD` | 部分实现 | [浏览器交互](../src/labs.js) |
| Pods集成@网络请求适用示例 | OPTIONS | `YTKNetworkDemoVC.OPTIONS` | 部分实现 | [浏览器交互](../src/labs.js) |
| Pods集成@网络请求适用示例 | CONNECT | `YTKNetworkDemoVC.CONNECT` | 部分实现 | [浏览器交互](../src/labs.js) |
| Pods集成@网络请求适用示例 | TRACE | `YTKNetworkDemoVC.TRACE` | 部分实现 | [浏览器交互](../src/labs.js) |
| Pods集成@网络请求适用示例 | ↔️ WebSocket 双向通信 | `JobsWebSocketDemoVC` | 待移植 | — |
| Pods集成@网络请求适用示例 | 🛜 Moya网络请求框架 | `MoyaDemoVC` | 部分实现 | [浏览器交互](../src/labs.js) |
| Pods集成@网络请求适用示例 | 🛜 Alamofire网络请求框架 | `AFDemoVC` | 部分实现 | [浏览器交互](../src/labs.js) |
| 3rd集成@区分设备条件编译 | 🚀 Unity | `UnityDemoVC` | 待移植 | — |
| 3rd集成@区分设备条件编译 | 🐦 Swift ➤ Flutter | `FlutterDemoVC` | 待移植 | — |
| 直播项目相关 | ⏺️ 本地录制到系统相册 | `HKLocalRecordVC` | 待移植 | — |
| 直播项目相关 | 🌘 直播间@滚动留言 | `LiveCommentDemoVC` | 待移植 | — |
| 直播项目相关 | 📺 直播推流 | `HKLiveVC` | 待移植 | — |
| 直播项目相关 | 📹 播放器@BMPlayer(🛜 网络流量监控) | `BMPlayerDemoVC` | 待移植 | — |
| 直播项目相关 | 📹 播放器@PNPlayer | `PNPlayerDemoVC` | 待移植 | — |
| 炫技特效 | 🗜️ UITableViewCell的折叠效果 | `FoldTableDemoVC` | 待移植 | — |
| 炫技特效 | 👛 钱包卡片效果 | `JobsWalletDemoVC` | 待移植 | — |
| 炫技特效 | ☁️ 镂空特效 | `TransparentRegionVC` | 待移植 | — |
| 炫技特效 | 🧩 打马赛克 | `MosaicDemoListVC` | 子目录 | [子路由](../src/main.js) |
| 炫技特效 | 整图粗细马赛克 | `MosaicDemoListVC.wholeImage` | 待移植 | — |
| 炫技特效 | 手势涂抹马赛克 | `MosaicDemoListVC.brush` | 待移植 | — |
| 炫技特效 | 👍 长按点赞冒泡 | `JobsLongPressLikeDemoVC` | 待移植 | — |
| 炫技特效 | 🔴 抖音双球刷新动画 | `JobsDouyinRefreshDemoVC` | 待移植 | — |
| 炫技特效 | 🌍 球形特效（可拖动点选） | `SphereDemoVC` | 待移植 | — |
| 炫技特效 | 🔘 不规则形状按钮 | `IrregularButtonDemoVC` | 待移植 | — |
| 炫技特效 | 🃏 GXCard 式滑动卡片堆 | `JobsCardStackDemoVC` | 部分实现 | [浏览器交互](../src/extended-labs.js) |
| 炫技特效 | ↕️ 指定 Y 区间拖动并吸附 | `JobsDockingScrollDemoVC` | 待移植 | — |
| 炫技特效 | 🧭 苹果滑动开锁@带骨架屏的呼吸效果 | `SlideToUnlockDemoVC` | 待移植 | — |
| 炫技特效 | 🔒 手势解锁 | `GestureUnlockDemoVC` | 待移植 | — |
| 炫技特效 | ⏱️ 仪表盘 | `FTDashboadDemoVC` | 部分实现 | [浏览器交互](../src/labs.js) |
| 实用UI@Sys | 🔘 按钮的替代解决方案 | `JobsButtonDemoVC` | 部分实现 | [浏览器交互](../src/labs.js) |
| 实用UI@Sys | 🔘 按钮 | `UIButtonDemoVC` | 部分实现 | [浏览器交互](../src/labs.js) |
| 实用UI@Sys | 🔘 依据状态为按钮设置不同背景颜色 | `UIButtonBackgroundColorDemoVC` | 部分实现 | [浏览器交互](../src/labs.js) |
| 实用UI@Sys | 🌞 BaseWebView | `BaseWebViewDemoVC` | 待移植 | — |
| 实用UI@Sys | ✍️ UITextField | `UITextFieldDemoVC` | 已接入 | [浏览器交互](../src/extended-labs.js) |
| 实用UI@Sys | ✍️ UITextView | `UITextViewDemoVC` | 已接入 | [浏览器交互](../src/extended-labs.js) |
| 实用UI@Sys | ✍️ 手写板｜本地保存与离开确认 | `JobsHandwritingDemoVC` | 待移植 | — |
| 实用UI@Sys | 🗄️ UITableView | `EmptyTableViewDemoVC` | 待移植 | — |
| 实用UI@Sys | 🗄️ UITableView设置圆角和边距 | `UITableViewCellCornerDemoVC` | 待移植 | — |
| 实用UI@Sys | 🗄️ UICollectionView | `EmptyCollectionViewDemoVC` | 待移植 | — |
| 实用UI@Sys | 💬 JobsSwiftComment | `JobsSwiftCommentDemoVC` | 待移植 | — |
| 实用UI@Sys | 🔍 JobsSwiftSearcher | `JobsSwiftSearcherDemoVC` | 部分实现 | [浏览器交互](../src/labs.js) |
| 实用UI@Sys | 👆 3D Touch / Context Menu | `JobsContextMenuDemoVC` | 部分实现 | [浏览器交互](../src/extended-labs.js) |
| 实用UI@Sys | 😂 按钮完全覆盖在 Cell 上 | `JobsButtonCoverCellDemoListVC` | 子目录 | [子路由](../src/main.js) |
| 实用UI@Sys | UITableViewCell 形式 | `JobsButtonCoverCellDemoListVC.tableView` | 待移植 | — |
| 实用UI@Sys | UICollectionViewCell 形式 | `JobsButtonCoverCellDemoListVC.collectionView` | 待移植 | — |
| 实用UI@Sys | 🧭 系统导航栏@富文本标题 | `JobsNavigationDemoVC` | 待移植 | — |
| 实用工具集 | 🪲 JobsDebugPanel 调试面板与环境切换 | `JobsDebugPanelDemoVC` | 待移植 | — |
| 实用工具集 | 📢 本地通知 | `LocalNotificationDemoVC` | 待移植 | — |
| 实用工具集 | 🧹 JobsSwiftRefresher | `JobsSwiftRefresherDemoVC` | 待移植 | — |
| 实用工具集 | ⌨️ 键盘 | `KeyboardDemoVC` | 部分实现 | [浏览器交互](../src/extended-labs.js) |
| 实用工具集 | 📷 相机/相册/录像与照片滤镜 | `PhotoAlbumDemoVC` | 部分实现 | [浏览器交互](../src/extended-labs.js) |
| 实用工具集 | 🔐 图片加盐后转字符串存取 | `JobsSaltedImageStoreDemoVC` | 待移植 | — |
| 实用工具集 | 🎲 随机数测试模块 | `JobsRandomNumberDemoVC` | 已接入 | [浏览器交互](../src/extended-labs.js) |
| 实用工具集 | 🌍 JobsSwiftCountryCodeCtrl | `JobsSwiftCountryCodeCtrlDemoVC` | 待移植 | — |
| 实用工具集 | 📅 JobsSwiftCalendar | `JobsSwiftCalendarDemoVC` | 部分实现 | [浏览器交互](../src/labs.js) |
| 实用工具集 | 📊 JobsSwiftExcel｜任意冻结列与四种文字策略 | `JobsSwiftExcelDemoVC` | 待移植 | — |
| 实用工具集 | 🔥 JobsSwiftPatch | `JobsSwiftPatchDemoVC` | 待移植 | — |
| 实用工具集 | 🕹️ ControlEvents | `JobsControlEventsDemoVC` | 部分实现 | [浏览器交互](../src/labs.js) |
| 实用工具集 | ➕ 数字步进输入 | `JobsSwiftNumberStepperDemoVC` | 已接入 | [浏览器交互](../src/labs.js) |
| 实用工具集 | 图形验证码 | `JobsSwiftGraphicCaptchaDemoVC` | 待移植 | — |
| 实用工具集 | 🌍 JobsTabBarCtrl | `TabBarDemoVC` | 已接入 | [浏览器交互](../src/extended-labs.js) |
| 实用工具集 | 🏷️ Toast | `ToastDemoVC` | 已接入 | [浏览器交互](../src/labs.js) |
| 实用工具集 | ⚠️ 系统的弹出框 | `UIAlertDemoVC` | 部分实现 | [浏览器交互](../src/labs.js) |
| 实用工具集 | 🐎 二维码/条形码 | `QRCodeDemoVC` | 已接入 | [浏览器交互](../src/extended-labs.js) |
| 实用工具集 | 👮 中国大陆公民身份证号码校验 | `CNIDDemoVC` | 已接入 | [浏览器交互](../src/extended-labs.js) |
| 实用工具集 | 🧧 TraitChange | `TraitChangeDemoVC` | 待移植 | — |
| 实用工具集 | 🚀 JobsOpen | `JobsOpenDemoVC` | 待移植 | — |
| 实用工具集 | SnapKit 约束动画 | `SnapKitAnimationDemoVC` | 待移植 | — |
| 一些常见功能模块页面 | 消息 | `MessageListDemoVC` | 已接入 | [消息入口](../src/message-list.js) |
| 一些常见功能模块页面 | 📝 图文发帖编辑与草稿存取 | `JobsPostDraftDemoVC` | 待移植 | — |
| 一些常见功能模块页面 | 🔥 编辑个人资料 | `LGOEditProfileDemoVC` | 待移植 | — |
| 一些常见功能模块页面 | 🏠 首页联动 | `HomeLinkageDemoListVC` | 子目录 | [子路由](../src/main.js) |
| 一些常见功能模块页面 | 🏠 首页联动 | `HomeLinkageDemoListVC.cashback` | 待移植 | — |
| 一些常见功能模块页面 | 🧭 首页联动切换子页面@Pod | `HomeLinkageDemoListVC.linkageMenu` | 待移植 | — |
| 一些常见功能模块页面 | 🔑 JobsAppDoor｜双风格认证 | `JobsAppDoorDemoVC` | 待移植 | — |
| JXSegmentedView | 首页联动 | `CashbackRootVC` | 待移植 | — |
| 富文本/普通文本处理 | 📚 Markdown 文档浏览器 | `JobsMarkdownDocumentsDemoVC` | 待移植 | — |
| 富文本/普通文本处理 | 🌋 富文本 | `RichTextDemoVC` | 部分实现 | [浏览器交互](../src/extended-labs.js) |
| 富文本/普通文本处理 | 🌋 普通文本和富文本的融合数据类型 | `JobsTextDemoVC` | 部分实现 | [浏览器交互](../src/labs.js) |
| 富文本/普通文本处理 | 🗜️ 字符串压缩、解压 | `JobsStringCompressionDemoVC` | 部分实现 | [浏览器交互](../src/extended-labs.js) |
| 安全推页面（高度自定义） | 🧩 UIView支持上下左右Push和原路返回 | `JobsViewPushDemoVC` | 待移植 | — |
| 安全推页面（高度自定义） | 🗂️ 侧滑抽屉：方向、比例与跟随模式 | `JobsSideDrawerDemoVC` | 待移植 | — |
| 安全推页面（高度自定义） | ⛑️ 支持上下左右安全Push和原路返回 | `SafetyPushDemoVC` | 待移植 | — |
| 安全推页面（高度自定义） | ⛑️ 安全Present | `SafetyPresentDemoVC` | 部分实现 | [浏览器交互](../src/labs.js) |
| 其他 | 📦 本地 SPM 综合能力 | `SwiftPackageManagerDemoVC` | 待移植 | — |
| 其他 | 🛢️ 解码 | `SafeCodableDemoVC` | 部分实现 | [浏览器交互](../src/extended-labs.js) |
| 其他 | ❄️ 雪花算法 | `SnowflakeDemoVC` | 待移植 | — |
