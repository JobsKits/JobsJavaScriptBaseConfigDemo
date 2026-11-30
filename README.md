# 原生 JavaScript Web Demo

Jobs 功能实验室的独立 Web 工程，使用浏览器 DOM、CSS 和 JavaScript 模块实现。以 [Swift UIKit 资产盘点](<../JobsBaseConfig@JobsSwiftBaseConfigDemo/项目相关报告.md/App骨架功能盘点.md>)为功能对照，目录快照包含 18 个分组、143 个一级项和 25 个二级项（2026-11-29，按 [catalog.json](./JobsByWebPackages/JobsWebLab/catalog.json) 统计）。

## 一、开发和构建

```bash
npm ci
npm test
npm run dev
npm run build
npm run preview
```

使用 Node.js 22.12 或以上、npm 和 Vite 8.4.0，本机验证环境为 Node.js 26.13.1 与 npm 11.20.0。依赖由 [package-lock.json](./package-lock.json) 固定。`npm ci` 自动执行 [postinstall](./Tools/postinstall.mjs)，核对本地私有包解析路径、Swift 目录和启动资源。

父仓的 GitHub Actions 矩阵独立安装和构建此工程，并归档静态产物和日志。 [Web Demo 工作流](../.github/workflows/web-demo-build.yml)

`npm run build` 生成 `dist/`。发布时将整个目录交给静态 HTTP 服务，在同源下使用相对静态资源和 `#demo/控制器ID` 链接。剪贴板需要安全上下文（HTTPS 或 localhost）及浏览器授权。

## 二、入口与项目内包

| 位置 | 用途 |
| --- | --- |
| [应用入口](./src/main.js) | 目录、导航、搜索、设置及浏览器生命周期 |
| [本地包](./JobsByWebPackages/JobsWebLab/index.js) | 私有 npm workspace，管理目录、翻译、偏好、搜索和计时逻辑 |
| [进阶列表](./JobsByWebPackages/JobsWebAdvancedList/README.md) | 消息 Demo 的列表、网格及编辑手势 |
| [基础实验](./src/labs.js) · [扩展实验](./src/extended-labs.js) | 原生 DOM 编写的计时、CRUD、网络样例、控件、文本和浏览器工具 |
| [浏览器容器](./src/container-labs.js) | iframe 教学桥接、会话、本地草稿和单独作用域的 Service Worker 离线实验 |
| [资产盘点](<./项目相关报告/JavaScript App 骨架资产盘点.md>) · [逐路由对照](<./项目相关报告/JavaScript 路由对照表.md>) | 路由、行为、默认状态、持久化、移植状态及验证证据 |
