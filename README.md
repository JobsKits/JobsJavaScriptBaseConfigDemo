# **Web**@[**JavaScript**](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript)<font color=red>靶场项目</font>蓝皮书📘

[![Web · JavaScript](https://img.shields.io/badge/Web-JavaScript-9c620a?logo=javascript&logoColor=white)](./package.json) [![Vite](https://img.shields.io/badge/dynamic/json?url=https://raw.githubusercontent.com/JobsKits/JobsJavaScriptBaseConfigDemo/main/package.json&query=%24.devDependencies.vite&label=Vite&color=6554b9&logo=vite&logoColor=white)](./package.json) [![Node.js](https://img.shields.io/badge/dynamic/json?url=https://raw.githubusercontent.com/JobsKits/JobsJavaScriptBaseConfigDemo/main/package.json&query=%24.engines.node&label=Node.js&color=32733c&logo=nodedotjs&logoColor=white)](./package.json) [![CI · main](https://img.shields.io/github/actions/workflow/status/JobsKits/JobsJavaScriptBaseConfigDemo/ci.yml?branch=main&label=CI&logo=githubactions&logoColor=white)](https://github.com/JobsKits/JobsJavaScriptBaseConfigDemo/actions/workflows/ci.yml?query=branch%3Amain) [![GitHub Stars](https://img.shields.io/github/stars/JobsKits/JobsJavaScriptBaseConfigDemo?style=flat&logo=github&logoColor=white&color=a66c00)](https://github.com/JobsKits/JobsJavaScriptBaseConfigDemo) [![GitHub Forks](https://img.shields.io/github/forks/JobsKits/JobsJavaScriptBaseConfigDemo?style=flat&color=2563a9)](https://github.com/JobsKits/JobsJavaScriptBaseConfigDemo/forks) [![未关闭的 Issue](https://img.shields.io/github/issues/JobsKits/JobsJavaScriptBaseConfigDemo?color=c05621)](https://github.com/JobsKits/JobsJavaScriptBaseConfigDemo/issues) [![开放的 PR](https://img.shields.io/github/issues-pr/JobsKits/JobsJavaScriptBaseConfigDemo?label=PRs&color=6554b9)](https://github.com/JobsKits/JobsJavaScriptBaseConfigDemo/pulls) [![最近提交](https://img.shields.io/github/last-commit/JobsKits/JobsJavaScriptBaseConfigDemo?color=b43671)](https://github.com/JobsKits/JobsJavaScriptBaseConfigDemo/commits/main/) [![GitHub 按代码字节统计的主要语言占比](https://img.shields.io/github/languages/top/JobsKits/JobsJavaScriptBaseConfigDemo?color=0f766e)](https://github.com/JobsKits/JobsJavaScriptBaseConfigDemo) [![GitHub 统计的代码大小](https://img.shields.io/github/languages/code-size/JobsKits/JobsJavaScriptBaseConfigDemo?color=0369a1)](https://github.com/JobsKits/JobsJavaScriptBaseConfigDemo/tree/main)

![Jobs出品，必属精品](https://picsum.photos/1500/400)

<!-- jobs-toc:start -->
<!-- jobs-toc:source {"v":2,"token":"[toc]"} -->
<details>
<summary>📚 目录（点击展开 / 收起）</summary>

- [🔥 前言](#%E5%89%8D%E8%A8%80)
- [一、功能实验室导览](#demo-guide)
  - [1.1、模块与路由](#architecture)
  - [1.2、原生桥接与回执](#example-flow)
- [二、开发和构建](#getting-started)
  - [2.1、JobsMobileDB 消息演示](#jobs-mobile-db)
  - [2.2、WebSocket 局域网互聊与巡检](#websocket-chat)
- [三、iOS 与 Android 宿主](#jobs-toc-heading-8)
- [四、持续集成 GitHub Actions](#github-actions)
- [五、项目规模与依赖](#inventory)
  - [5.1、源码构成](#code-size)
  - [5.2、直接依赖](#dependencies)
- [六、父仓定位与开发工具](#repository)
  - [ScriptsByAI.command](#jobs-toc-heading-14)

</details>
<!-- jobs-toc:end -->

---

## 🔥 <span id="前言">前言</span>

第一次打开 `JobsJavaScriptBaseConfigDemo`，可以在右上角搜索「九宫格」，选几张本地图片，拖动换位，再到「朋友圈」观察同一个组件在只读模式下怎样浏览图片和视频。要对照网页和原生 App 的能力，可以在浏览器与手机宿主分别打开「JavaScript ↔ 原生 SDK」，比较同一入口能读到的设备信息和事件。

功能实验室使用原生 [**JavaScript**](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript)、[**DOM**](https://developer.mozilla.org/zh-CN/docs/Web/API/Document_Object_Model) 和 [**CSS**](https://developer.mozilla.org/zh-CN/docs/Web/CSS)。浏览器、[**iOS**](https://developer.apple.com/ios/) [**WKWebView**](https://developer.apple.com/documentation/webkit/wkwebview) 和 [**Android WebView**](https://developer.android.com/reference/android/webkit/WebView) 共用同一套应用逻辑。首页 Cell 图标、侧滑菜单和设置参考 <u>[**Swift**](https://www.swift.org/)</u> [**UIKit**](https://developer.apple.com/documentation/uikit)，实验按 [**JavaScript**](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript) 实际可用的技术命名。

首页 Demo 按 Section 整理，每组的实际入口、路由及源文件见[Demo 分组导航](<./src/Sections/README.md>)。

本项目由 Jobs 维护，面向需要对照各端实现、复用组件和测试交互的开发者。[本地运行](#getting-started) · [持续集成与制品](#github-actions) · [项目规模](#inventory) · [父仓与脚本](#repository)

## 一、<span id="demo-guide">功能实验室导览</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

首页默认展开第一组。右上角可按标题、技术名或稳定 ID 搜索，输入 `JobsCountdownDemoVC` 会优先显示倒计时按钮。左侧抽屉可回到最近使用，或打开用户信息和[异常日志](./src/app-diagnostics.js)。日志最多保留 50 条未捕获脚本错误与未处理的 Promise 拒绝，存储不可用时只留在当前页面。

[首页悬浮控件](./src/home-floating-controls.js)支持列表首尾跳转和旋转计时。点按「当前时间」进入[世界时钟](./src/world-clock.js)，原地长按松手关闭，长按拖动后吸边。可在「设置 → 悬浮时间」重新开启。

| 想验证什么 | 从首页进入 | 操作与实现 |
| --- | --- | --- |
| 网页、嵌入页与原生宿主如何通信 | 微应用与容器技术学习 | 先在[双向消息](./src/Sections/micro-apps/container-labs.js)观察 [**iframe**](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/iframe) 回信，试切换会话和保存草稿，再用[原生桥](./src/Sections/micro-apps/native-bridge.js)请求原生弹窗。后者需要随仓宿主 |
| 刷新、另开标签页、重开站点有什么区别 | 数据库 | 在同源的两个标签页试[浏览器存储](./src/Sections/database/database-labs.js)，比较 [**IndexedDB**](https://developer.mozilla.org/zh-CN/docs/Web/API/IndexedDB_API) 事务与索引查询、[**localStorage**](https://developer.mozilla.org/zh-CN/docs/Web/API/Window/localStorage) 持久化与跨标签页同步、[**sessionStorage**](https://developer.mozilla.org/zh-CN/docs/Web/API/Window/sessionStorage) 会话隔离。再试 [JobsMobileDB 离线消息](#jobs-mobile-db) |
| 一套媒体控件如何复用 | 基础功能与导航容器、浏览器与设备能力 | [编辑页和朋友圈](./src/Sections/basic-navigation/media-grid-demos.js)共用[媒体九宫格](./JobsByWebPackages/JobsWebMediaGrid/README.md)，可切换编辑与只读预览。用本地图片观察滤镜。剪贴板入口需要浏览器允许访问 |
| 用户反复点击或离开页面会发生什么 | 计时与进度、网络请求 | 对照[节流、防抖、正计时和取消请求](./src/Sections/shared/labs.js)，查看 [**Fetch**](https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API) 的请求状态，再进[双向通信](#websocket-chat)核对连接释放 |
| 怎样处理输入与反馈 | 文本标签、Web 界面与表单、常见功能页面 | 比较密码框、多行输入、交互标签和[消息列表](./src/Sections/feature-pages/message-list.js)，用[进阶列表](./JobsByWebPackages/JobsWebAdvancedList/README.md)切换列表和网格，选择多条消息并取消删除 |
| 怎样用浏览器 API 做小工具 | Web 组件与异步、实用工具集、富文本与普通文本、其他、炫技特效 | 在[扩展实验](./src/Sections/shared/extended-labs.js)查看并发错误、条形码、解压缩、解码和卡片滑动，输入框只用样例数据 |

[设置](./src/settings-view.js)默认跟随系统语言和明暗外观，启用本地图片开屏、悬浮时间和返回收缩。把「启动入口」改成底部导航可从 Demo、消息、我的切换。关闭返回收缩可保留分组和滚动位置。分组排序、置顶、历史和偏好由 [JobsWebLab](./JobsByWebPackages/JobsWebLab/index.js) 读写同源 `localStorage`，键为 `jobs.javascript.demo.preferences.v1`。

### 1.1、<span id="architecture">模块与路由</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

[应用入口](./src/main.js)处理导航、搜索、设置和浏览器生命周期。[目录文件](./JobsByWebPackages/JobsWebLab/catalog.json)决定首页显示什么，[注册表](./src/demo-labs.js)决定打开条目后调用哪个 `mount`。加实验时以同一个 ID 接好两处，在对应 [Section](./src/Sections/README.md) 实现页面，再运行 [目录与行为测试](./Tests/lab.test.mjs)。测试逐项比较路由与注册表，核对挂载函数和支持范围。

```mermaid
flowchart TD
    A["浏览器或 NativeHosts 内的 dist/index.html"] --> B["src/main.js"]
    B --> C["JobsWebLab · catalog.json 与偏好"]
    B --> D["src/demo-labs.js · allLabs"]
    D --> E["src/Sections · 各实验的 mount"]
    E --> F["列表与媒体组件"]
    E --> G["浏览器 API / 原生桥 / 外部服务"]
```

### 1.2、<span id="example-flow">原生桥接与回执</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

以 `#demo/NativeSDKBridgeDemo` 为例，先确认页面由哪个宿主打开，再判断消息能否送达。原生入口分别在 [WebHostViewController.swift](./NativeHosts/iOS/Host/WebHostViewController.swift) 和 [MainActivity.java](./NativeHosts/Android/app/src/main/java/com/jobs/javascript/demo/android/MainActivity.java)。

```mermaid
flowchart TD
    A["首页搜索或地址栏直达"] --> B["main.js 解析路由 ID"]
    B --> C{"native-bridge.js 找到宿主？"}
    C -->|否| D["显示宿主要求"]
    C -->|是| E["网页请求原生对话框"]
    E --> F["宿主回传选择结果"]
    C -->|是| G["底部按钮发送原生事件"]
    F --> H["网页显示回执"]
    G --> H
```

## 二、<span id="getting-started">开发和构建</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

- **运行环境**　[**Node.js**](https://nodejs.org) 22.12 或以上，使用 [**npm**](https://www.npmjs.com/) 安装依赖。
- **构建工具**　[**Vite**](https://vite.dev/) 8.4.0，依赖版本由 [package-lock.json](./package-lock.json) 固定。

```bash
npm ci
npm test
npm run dev
```

按 `Ctrl+C` 停止开发服务后，可以在同一目录构建和预览生产版本。

```bash
npm run build
npm run preview
```

`npm ci` 自动执行 [postinstall](./Scripts/Tools/postinstall.mjs)，核对本地私有包、目录入口与实现的一致性及启动资源。

右键选择「从终端运行项目」或直接执行 `npm run dev`，[**Vite**](https://vite.dev/) 会在开发服务就绪后自动用浏览器打开实际本地地址。默认端口被占用时，浏览器会打开 [**Vite**](https://vite.dev/) 实际选用的端口。按 `Ctrl+C` 可在终端停止服务。

更新工程后，如果右键「从终端运行项目」时 [**Vite**](https://vite.dev/) 提示无法解析 `@jobs-web/advanced-list` 或其样式，在工程根目录运行 `npm ci`，等安装校验通过后再启动。右键启动当前会复用已有 `node_modules`，旧依赖目录可能缺少新增的 workspace 链接。

`npm run build` 生成 `dist/`。发布时将整个目录交给静态 [**HTTP**](https://developer.mozilla.org/zh-CN/docs/Web/HTTP) 服务，在同源下使用相对静态资源和 `#demo/路由ID` 链接。浏览器剪贴板需要安全上下文及浏览器授权，[**Service Worker**](https://developer.mozilla.org/zh-CN/docs/Web/API/Service_Worker_API) 离线实验在 [**HTTPS**](https://developer.mozilla.org/zh-CN/docs/Glossary/HTTPS) 或 localhost 的系统浏览器中运行。

### 2.1、<span id="jobs-mobile-db">JobsMobileDB 消息演示</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

[**npm**](https://www.npmjs.com/) 根据[依赖声明](./package.json)安装[本地包](./Packages/JobsMobileDB/package.json)。[**Vite**](https://vite.dev/) 在[构建配置](./vite.config.js)加载插件，页面用 `loadDemo()` 打开同版演示模块。

首页「数据库 → JobsMobileDB」直达[演示页](./src/Sections/database/mobile-db.js)。使用 `0.1.0-dev` 的 [**SQLite**](https://www.sqlite.org/) 3.53.0 明文样例，默认账号 A。点「生成 1,000 条」和「离线发送」，重新打开后应有 1,001 条消息，其中 1 条待发。点「确认两次」后再重开，应只看到 1 条已发送，待发为零。每页 50 条，可切换到独立账号 B，验证失败事务回滚。重置需确认，只清空当前账号的样例。压测在独立库中写入 10,000 条。

通过 [**HTTPS**](https://developer.mozilla.org/zh-CN/docs/Glossary/HTTPS) 或 `localhost` 打开。浏览器须支持 [**WebAssembly**](https://webassembly.org/) [**JSPI**](https://v8.dev/blog/jspi)、[**Web Locks**](https://developer.mozilla.org/en-US/docs/Web/API/Web_Locks_API) 和 [**OPFS**](https://developer.mozilla.org/en-US/docs/Web/API/File_System_API/Origin_private_file_system)。[演示逻辑](./Packages/JobsMobileDB/Assets/Demo.mjs)按需启动同源 [**Worker**](https://developer.mozilla.org/en-US/docs/Web/API/Worker)，参见[通信实现](./Packages/JobsMobileDB/Assets/Worker.mjs)，操作完成后关闭库。静态服务须按 `text/javascript` 与 `application/wasm` 提供 `.mjs`、`.wasm`。清除站点存储会删除样例。

安装 [**Google Chrome**](https://www.google.com/chrome/)，运行 `npm run build` 后执行 `node Scripts/Tools/jobs-mobile-db.mjs`。脚本从首页开始，使用临时浏览器配置核对重载、翻页、账号隔离与重置。查看[操作记录](./项目相关报告/JobsMobileDB/Chrome.json)、[实屏截图](./项目相关报告/JobsMobileDB/Chrome.png)、[核心源码包](./项目相关报告/JobsMobileDB/Source.tar.gz)和[许可](./项目相关报告/JobsMobileDB/LICENSE)。

### 2.2、<span id="websocket-chat">[**WebSocket**](https://developer.mozilla.org/zh-CN/docs/Web/API/WebSocket) 局域网互聊与巡检</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

先运行 [websocket_chat](https://github.com/JobsKits/JobsSwiftBaseConfigDemo/blob/main/Scripts/tools/【MacOS】websocket_chat.command/README.md)，再打开网页。在首页搜索 `JobsWebSocketDemoVC` 打开「[**WebSocket**](https://developer.mozilla.org/zh-CN/docs/Web/API/WebSocket) 双向通信」。[**HTTP**](https://developer.mozilla.org/zh-CN/docs/Web/HTTP) 页面会用当前网页主机名和端口 `8765` 填好聊天地址。聊天服务在另一台电脑或使用其他端口时，填写终端打印的地址。点「连接」后在页面和终端双向发送文本。离开页面会关闭当前连接，会话记录保留在当前页面内存。[**HTTPS**](https://developer.mozilla.org/zh-CN/docs/Glossary/HTTPS) 页面须使用 `wss://` 服务。

其他设备访问网页时，从工程目录运行 `npm run dev -- --host 0.0.0.0`，再用同一局域网内的设备打开开发终端显示的 Network 地址。网页开发服务与聊天服务各自运行。

已安装 [**Google Chrome**](https://www.google.com/chrome/) 和 [**Dart**](https://dart.dev) 时，执行 `npm run automation` 启动网页、打开正常路由，并通过真实 `websocket_chat` 双向收发、主动断开和采集截图。步骤记录、浏览器异常、截图及子进程日志写到 `build/Automation/` 下本次运行目录。单独检出时用 `JOBS_WEBSOCKET_CHAT_TOOL` 指定 [**Dart**](https://dart.dev) 脚本路径。 [巡检脚本](./Scripts/Tools/browser-inspection.mjs)

## <span id="jobs-toc-heading-8" data-jobs-toc="v2">三、[**iOS**](https://developer.apple.com/ios/) 与 [**Android**](https://developer.android.com/) 宿主 <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a></span><!-- jobs-toc:heading-end -->

从仓库根目录执行 `npm ci` 和 `npm run build`，再选择对应宿主。两端将 `dist/` 打包进 App，启动实验不需要 [**Vite**](https://vite.dev/) 服务。

[Android 构建配置](./NativeHosts/Android/app/build.gradle)指定最低 API 26、目标 API 37 和 Android Gradle Plugin 9.5.3。[iOS 工程](./NativeHosts/iOS/JobsJavaScriptDemoHost.xcodeproj/project.pbxproj)最低部署目标为 17.0。网页逻辑有改动时先重新执行 `npm run build`，再构建要验证的宿主。

- [**iOS**](https://developer.apple.com/ios/) 使用 [**Xcode**](https://developer.apple.com/xcode/) 打开 [JobsJavaScriptDemoHost.xcodeproj](./NativeHosts/iOS/JobsJavaScriptDemoHost.xcodeproj)，选择 `JobsJavaScriptDemoHost` 和 [**iOS**](https://developer.apple.com/ios/) 模拟器并运行。安装到 [**iPhone**](https://www.apple.com/iphone/) 时在 [**Xcode**](https://developer.apple.com/xcode/) 配置自己的签名团队。宿主使用系统 [**WKWebView**](https://developer.apple.com/documentation/webkit/wkwebview) 与 [**UIKit**](https://developer.apple.com/documentation/uikit)。
- [**Android**](https://developer.android.com/) 使用 [**JDK**](https://openjdk.org/) 17、[**Android SDK**](https://developer.android.com/studio) 平台 37.2 和 [**Build Tools**](https://developer.android.com/tools/releases/build-tools) 37.0.0。用 [**Android Studio**](https://developer.android.com/studio?hl=zh-c) 打开 [NativeHosts/Android](./NativeHosts/Android)，或在仓库根目录运行下方命令。可通过 [**Android Studio**](https://developer.android.com/studio?hl=zh-c) 安装到模拟器或连接的 [**Android**](https://developer.android.com/) 设备。

  ```bash
  ./NativeHosts/Android/gradlew -p NativeHosts/Android :app:assembleDebug
  ```

  [**Windows**](https://www.microsoft.com/windows) 使用同目录的 `gradlew.bat`。调试 APK 位于 `NativeHosts/Android/app/build/outputs/apk/debug/app-debug.apk`。

在「微应用与容器技术学习」打开「[**JavaScript**](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript) ↔ 原生 SDK」，从 [**JS**](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript) 读取系统和 App 信息、打开原生对话框并显示确认结果。点 App 底部的「发送原生事件」，事件随后显示在 [**JS**](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript) 页面。普通浏览器打开此路由时会显示宿主要求。网页与 [**iframe**](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/iframe) 的 `postMessage` 实验另有独立入口。 [JS 桥接](./src/Sections/micro-apps/native-bridge.js) · [Apple WebKit 消息接口](https://developer.apple.com/documentation/webkit/wkscriptmessagehandlerwithreply) · [AndroidX WebView 消息接口](https://developer.android.com/reference/androidx/webkit/WebViewCompat)

## 四、<span id="github-actions">持续集成 [**GitHub Actions**](https://docs.github.com/actions)</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

[JavaScript Demo CI](./.github/workflows/ci.yml) · [查看运行记录与下载制品](https://github.com/JobsKits/JobsJavaScriptBaseConfigDemo/actions/workflows/ci.yml)

推送到 `main`、向 `main` 发起拉取请求或手动运行时，子仓在 `ubuntu-24.04` 上使用 [**Node.js**](https://nodejs.org) 26.13.1。没有路径过滤，只改文档也会触发。同一工作流、同一引用的新运行会取消进行中的旧运行。

| 阶段 | 检查与输出 |
| --- | --- |
| 安装 | `npm ci --no-audit --no-fund` 读取锁文件，自动运行 `postinstall` 校验工程内的包与入口 |
| 测试 | `npm test` 运行[实验测试](./Tests/lab.test.mjs)，比较目录与挂载表，覆盖旧链接、搜索、偏好、计时、时区、文本统计及数据库资源 |
| 构建 | `npm run build` 生成 `dist/`，检查 `dist/index.html` 非空后上传静态站点 `jobs-web-demo` |
| 日志 | 无论成败都尝试上传已有的 `install.log`、`test.log` 和 `build.log` 到 `jobs-web-demo-logs`。站点与日志均保留 7 天 |

[父仓 Web 工作流](https://github.com/JobsKits/JobsBaseConfig/blob/main/.github/workflows/web-demo-build.yml)按父仓固定的子模块提交分别安装、测试和构建 JavaScript 与 Vue 3，独立归档站点和日志。静态站点需另行部署。手机宿主编译、浏览器权限、原生消息回传和真实局域网互聊需要按前文另验。

## 五、<span id="inventory">项目规模与依赖</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

截至 2026-12-19，[实验清单](./JobsByWebPackages/JobsWebLab/catalog.json)按 `children` 计 14 组、47 条一级路由、0 条二级路由，另有 8 条外壳路径（含旧「关于」入口）。`supported`、`partial`、`native-host` 和 `browser-only` 分别表示可用、教学子集、依赖原生宿主和仅限浏览器。

### 5.1、<span id="code-size">源码构成</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

> 本工程提供客户端实验，无独立后端服务。

| 类别 | 文件数 | 行数 | 行数占比 |
| --- | ---: | ---: | ---: |
| 业务与页面 | 39 | 5833 | 87.70% |
| 测试 | 1 | 107 | 1.61% |
| 配置与脚本 | 8 | 711 | 10.69% |

```mermaid
pie showData
    title 源码行数分布
    "业务与页面" : 5833
    "测试" : 107
    "配置与脚本" : 711
```

### 5.2、<span id="dependencies">直接依赖</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

按根 [package.json](./package.json) 的运行与开发依赖去重，列出 4 个外部直接包，版本、许可按已入库的 [package-lock.json](./package-lock.json) 记录。均来自公开 npm 源。项目内的[私有工作区](./JobsByWebPackages/) 随仓提供，版本为 `1.0.0`，未单列许可。[JobsMobileDB](./Packages/JobsMobileDB/package.json) 使用随仓的 `0.1.0-dev` 本地包（Apache-2.0）。

| 用途 | 锁定版本 | 许可 |
| --- | --- | --- |
| 网页条形码和二维码 | `jsbarcode` 3.12.3、`qrcode-generator` 2.0.4 | MIT |
| 浏览器自动巡检 | `playwright` 1.65.1 | Apache-2.0 |
| 静态站点构建 | `vite` 8.4.0 | MIT |

## 六、<span id="repository">父仓定位与开发工具</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

可单独检出本仓，也可以在 [JobsBaseConfig](https://github.com/JobsKits/JobsBaseConfig) 中按[子模块登记](https://github.com/JobsKits/JobsBaseConfig/blob/main/.gitmodules)定位。`path` 是本地目录，`url` 是固定克隆地址，`branch` 指定跟踪分支。复现父仓的版本需要子仓可取得父仓记录的那次提交。

```ini
[submodule "JobsBaseConfig@JobsJavaScriptBaseConfigDemo"]
    path = JobsBaseConfig@JobsJavaScriptBaseConfigDemo
    url = https://github.com/JobsKits/JobsJavaScriptBaseConfigDemo
    branch = main
```

| 父仓来源 | 默认子模块地址 |
| --- | --- |
| [GitHub · JobsKits](https://github.com/JobsKits/JobsBaseConfig) | [JobsJavaScriptBaseConfigDemo](https://github.com/JobsKits/JobsJavaScriptBaseConfigDemo) |
| [Gitee · JobsGo](https://gitee.com/JobsGo/JobsBaseConfig) | 仍指向 [GitHub 上的子仓](https://github.com/JobsKits/JobsJavaScriptBaseConfigDemo)，本地另配的 [Gitee 远端](https://gitee.com/JobsGo/jobs-java-script-base-config-demo)需单独选择 |

安装或更新本工程的项目级 Agent Skills，见 [Scripts](./Scripts/README.md)。

### <span id="jobs-toc-heading-14" data-jobs-toc="v2">[ScriptsByAI.command](./Scripts/ScriptsByAI.command/ScriptsByAI.command)</span><!-- jobs-toc:heading-end -->

> **用途**　根据[本仓清单](./Scripts/ScriptsByAI.command/Skills.list)安装或更新项目级 Agent Skills，启动 Demo 时可以跳过。

- 在仓库根目录运行脚本，查看同步范围。回车继续，`Ctrl+C` 取消。
- 检查 Node.js 22.20 及以上、`npx`、`skills` CLI 和 [**Git**](https://git-scm.com/) 后，联网获取 [JobsSkills](https://github.com/JobsKits/JobsSkills) 默认分支的内容。
- 同步到 `.agents/skills/`，将实际提交写入 `skills-lock.json`。失败时按终端提示查看临时日志。[参数与安装范围](./Scripts/ScriptsByAI.command/README.md)

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">我是有底线的➤点我回到首页</a>
