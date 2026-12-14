# JavaScript 功能实验室

功能实验室使用原生 JavaScript、DOM 和 CSS。浏览器、iOS WKWebView 和 Android WebView 共用同一套应用逻辑。首页 Cell 图标、侧滑菜单和设置参考 Swift UIKit，实验按 JavaScript 实际可用的技术命名。本工程当前有 14 个分组、46 个一级实验路由和 8 个应用外壳路由。开屏与弹层不计入路由。 [当前目录](./JobsByWebPackages/JobsWebLab/catalog.json) · [Swift 路由对照](<./项目相关报告/JavaScript 路由对照表.md>) · [资产盘点](<./项目相关报告/JavaScript App 骨架资产盘点.md>)

安装或更新本工程的项目级 Agent Skills，见 [Scripts](./Scripts/README.md)。

首页 Demo 按 Section 整理，每组的实际入口、路由及源文件见[Demo 分组导航](<src/Sections/README.md>)。

## 一、开发和构建

```bash
npm ci
npm test
npm run dev
npm run build
npm run preview
```

使用 Node.js 22.12 或以上、npm 和 Vite 8.4.0。依赖由 `package-lock.json` 固定。`npm ci` 自动执行 `postinstall`，核对本地私有包、目录入口与实现的一致性及启动资源。 [锁文件](./package-lock.json) · [安装校验](./Scripts/Tools/postinstall.mjs)

右键选择「从终端运行项目」或直接执行 `npm run dev`，Vite 会在开发服务就绪后自动用浏览器打开实际本地地址。默认端口被占用时，浏览器会打开 Vite 实际选用的端口。按 `Ctrl+C` 可在终端停止服务。

更新工程后，如果右键「从终端运行项目」时 Vite 提示无法解析 `@jobs-web/advanced-list` 或其样式，在工程根目录运行 `npm ci`，等安装校验通过后再启动。右键启动当前会复用已有 `node_modules`，旧依赖目录可能缺少新增的 workspace 链接。

父仓的 GitHub Actions 矩阵独立安装和构建此工程，并归档静态产物和日志。 [Web Demo 工作流](../.github/workflows/web-demo-build.yml)

单独推送此子仓至 GitHub 的 `main`、向 `main` 提交 PR 或手动运行时，子仓 CI 会安装、执行 Node 测试并归档生产网页与构建日志。 [子仓工作流](./.github/workflows/ci.yml)

`npm run build` 生成 `dist/`。发布时将整个目录交给静态 HTTP 服务，在同源下使用相对静态资源和 `#demo/路由ID` 链接。浏览器剪贴板需要安全上下文及浏览器授权，Service Worker 离线实验在 HTTPS 或 localhost 的系统浏览器中运行。

### <span id="websocket-chat">WebSocket 局域网互聊与巡检</span>

先运行 [websocket_chat](<../JobsBaseConfig@JobsSwiftBaseConfigDemo/Scripts/tools/【MacOS】websocket_chat.command/README.md>)，再打开网页。在首页搜索 `JobsWebSocketDemoVC` 打开「WebSocket 双向通信」。HTTP 页面会用当前网页主机名和端口 `8765` 填好聊天地址。聊天服务在另一台电脑或使用其他端口时，填写终端打印的地址。点「连接」后在页面和终端双向发送文本。离开页面会关闭当前连接，会话记录保留在当前页面内存。HTTPS 页面须使用 `wss://` 服务。

其他设备访问网页时，从工程目录运行 `npm run dev -- --host 0.0.0.0`，再用同一局域网内的设备打开开发终端显示的 Network 地址。网页开发服务与聊天服务各自运行。

已安装 Google Chrome 和 Dart 时，执行 `npm run automation` 启动网页、打开正常路由，并通过真实 `websocket_chat` 双向收发、主动断开和采集截图。步骤记录、浏览器异常、截图及子进程日志写到 `build/Automation/` 下本次运行目录。单独检出时用 `JOBS_WEBSOCKET_CHAT_TOOL` 指定 Dart 脚本路径。 [巡检脚本](./Scripts/Tools/browser-inspection.mjs)

## 二、iOS 与 Android 宿主

从仓库根目录执行 `npm ci` 和 `npm run build`，再选择对应宿主。两端将 `dist/` 打包进 App，启动实验不需要 Vite 服务。

- **iOS** 使用 Xcode 打开 [JobsJavaScriptDemoHost.xcodeproj](./NativeHosts/iOS/JobsJavaScriptDemoHost.xcodeproj)，选择 `JobsJavaScriptDemoHost` 和 iOS 模拟器并运行。安装到 iPhone 时在 Xcode 配置自己的签名团队。宿主使用系统 WKWebView 与 UIKit。
- **Android** 使用 JDK 17、Android SDK 平台 37.2 和 Build Tools 37.0.0。用 Android Studio 打开 [NativeHosts/Android](./NativeHosts/Android)，或在仓库根目录运行下方命令。可通过 Android Studio 安装到模拟器或连接的 Android 设备。

  ```bash
  ./NativeHosts/Android/gradlew -p NativeHosts/Android :app:assembleDebug
  ```

  Windows 使用同目录的 `gradlew.bat`。调试 APK 位于 `NativeHosts/Android/app/build/outputs/apk/debug/app-debug.apk`。

在「微应用与容器技术学习」打开「JavaScript ↔ 原生 SDK」，从 JS 读取系统和 App 信息、打开原生对话框并显示确认结果。点 App 底部的「发送原生事件」，事件随后显示在 JS 页面。普通浏览器打开此路由时会显示宿主要求。网页与 iframe 的 `postMessage` 实验另有独立入口。 [JS 桥接](src/Sections/micro-apps/native-bridge.js) · [Apple WebKit 消息接口](https://developer.apple.com/documentation/webkit/wkscriptmessagehandlerwithreply) · [AndroidX WebView 消息接口](https://developer.android.com/reference/androidx/webkit/WebViewCompat)

## 三、入口与项目内包

| 位置 | 用途 |
| --- | --- |
| [应用入口](./src/main.js) | 目录、导航、搜索、设置及浏览器生命周期 |
| [首页悬浮控件](./src/home-floating-controls.js) · [世界时钟](./src/world-clock.js) | 点按「当前时间」进入世界时钟，原地长按松手关闭，长按拖动后吸边。可在「设置 → 悬浮时间」重新开启。另有列表首尾跳转和旋转计时 |
| [本地包](./JobsByWebPackages/JobsWebLab/index.js) | 私有 npm workspace，管理目录、翻译、偏好、搜索和计时逻辑 |
| [进阶列表](./JobsByWebPackages/JobsWebAdvancedList/README.md) | 消息 Demo 的列表、网格及编辑手势 |
| [媒体九宫格](./JobsByWebPackages/JobsWebMediaGrid/README.md) | 「基础功能与导航容器」的九宫格和朋友圈共用。编辑可选取、换位和删除资源，浏览可同屏翻看图片、GIF 和视频 |
| [JavaScript 存储](src/Sections/database/database-labs.js) | IndexedDB 事务与索引查询、localStorage 持久化与跨标签页同步、sessionStorage 会话隔离 |
| [基础实验](src/Sections/shared/labs.js) · [扩展实验](src/Sections/shared/extended-labs.js) | DOM 计时、Fetch、控件、文本和浏览器工具 |
| [浏览器容器](src/Sections/micro-apps/container-labs.js) | iframe 双向消息、会话、本地草稿和限定作用域的 Service Worker 离线实验 |
| [资产盘点](<./项目相关报告/JavaScript App 骨架资产盘点.md>) · [逐路由对照](<./项目相关报告/JavaScript 路由对照表.md>) | 路由、行为、默认状态、持久化、移植状态及验证证据 |
