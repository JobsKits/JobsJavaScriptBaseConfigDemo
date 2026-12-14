import { asset, button, el } from '../../dom.js';

const protocol = 'JobsUniMicroApp.v1';
const appId = 'jobs.learning.microapp';
const storagePrefix = 'jobs.javascript.container.';
const cachePrefix = 'jobs-uni-container-offline-v1:';

function panel(host, ...items) {
  host.append(el('section', { class: 'lab-panel' }, ...items));
}

function microApp(host, { t }) {
  const url = new URL(asset('jobs-container/microapp.html'), document.baseURI);
  url.searchParams.set('host', location.origin);
  const frame = el('iframe', { class: 'lab-frame', title: t('教学微应用'), sandbox: 'allow-scripts', src: url });
  const output = el('pre', { role: 'status' });
  function send(action) {
    frame.contentWindow?.postMessage({ protocol, kind: 'invoke', action }, '*');
  }
  function receive(event) {
    if (event.source !== frame.contentWindow || event.origin !== 'null') return;
    if (event.data?.protocol !== protocol || event.data.kind !== 'request') return;
    const { action, payload } = event.data;
    let message;
    try {
      if (action === 'getHostInfo') message = `getHostInfo\nJobs JavaScript Web\n${appId} · 1.0.0`;
      else if (action === 'saveDraft' && typeof payload === 'string' && payload.trim() && payload.length <= 1024) {
        localStorage.setItem(storagePrefix + 'microapp.draft', payload);
        message = `saveDraft\n${payload}`;
      } else message = t('宿主拒绝未授权的操作或无效草稿。');
    } catch {
      message = t('写入本地存储失败');
    }
    output.textContent = message;
    frame.contentWindow.postMessage({ protocol, kind: 'result', message }, '*');
  }
  window.addEventListener('message', receive);
  panel(host, frame, el('div', { class: 'lab-actions' },
    button(t('查询宿主'), () => send('getHostInfo')), button(t('请求未注册能力'), () => send('unregistered')),
    button(t('读取已保存草稿'), () => {
      try { output.textContent = localStorage.getItem(storagePrefix + 'microapp.draft') || t('暂无数据'); }
      catch { output.textContent = t('读取失败'); }
    })), output);
  return () => window.removeEventListener('message', receive);
}

function sessions(host, { t }) {
  const account = el('select', { 'aria-label': t('教学账号') }, ['A', 'B'].map(id => el('option', { value: id }, id)));
  const output = el('output', { class: 'lab-value' });
  const feedback = el('p', { role: 'status' });
  function read() {
    try {
      const value = Number(localStorage.getItem(storagePrefix + 'account.' + account.value));
      return Number.isSafeInteger(value) ? value : 0;
    } catch { feedback.textContent = t('读取失败'); return 0; }
  }
  function update() {
    output.value = String(read());
  }
  function write(value) {
    if (!Number.isSafeInteger(value)) return;
    try { localStorage.setItem(storagePrefix + 'account.' + account.value, String(value)); }
    catch { feedback.textContent = t('写入本地存储失败'); }
    update();
  }
  account.addEventListener('change', update);
  panel(host, el('label', {}, t('教学账号'), account), output,
    el('div', { class: 'lab-actions' }, button(t('增加'), () => write(read() + 1)), button(t('重置'), () => write(0))), feedback);
  update();
}

function packageCatalog(host, { t }) {
  let loggedIn = false;
  const status = el('p', { role: 'status' });
  const login = button(t('登录教学账号'), () => {
    loggedIn = !loggedIn;
    login.textContent = t(loggedIn ? '退出教学账号' : '登录教学账号');
    status.textContent = loggedIn ? 'learning-user' : '';
  });
  panel(host, el('p', { class: 'route-identity' }, `${appId} · 1.0.0`), el('div', { class: 'lab-actions' }, login,
    button(t('打开注册微应用'), () => {
      if (loggedIn) location.hash = 'demo/JobsMicroApplicationDemoVC';
      else status.textContent = t('请先登录教学账号。');
    })), status);
}

function drafts(host, { t }) {
  const namespace = el('select', { 'aria-label': t('模块') }, ['module-a', 'module-b'].map(id => el('option', { value: id }, id)));
  const filename = el('input', { type: 'text', value: 'draft.txt', maxlength: 48 });
  const contents = el('textarea', { maxlength: 1024 });
  const output = el('p', { role: 'status' });
  function action(write) {
    if (!/^[\p{L}\d_-]+(?:\.[\p{L}\d_-]+)?$/u.test(filename.value)) {
      output.textContent = t('文件名包含不支持的路径字符。');
      return;
    }
    const key = `${storagePrefix}draft.${namespace.value}/${filename.value}`;
    try {
      if (write) {
        localStorage.setItem(key, contents.value);
        output.textContent = t('已保存');
      } else {
        const value = localStorage.getItem(key);
        contents.value = value ?? '';
        output.textContent = value === null ? t('暂无数据') : t('已读取');
      }
    } catch { output.textContent = t(write ? '写入本地存储失败' : '读取失败'); }
  }
  panel(host, el('label', {}, t('模块'), namespace), el('label', {}, t('文件名'), filename), el('label', {}, t('草稿内容'), contents),
    el('div', { class: 'lab-actions' }, button(t('保存草稿'), () => action(true)), button(t('读取草稿'), () => action(false))), output);
}

function offline(host, { t }) {
  const scope = new URL(asset('jobs-container/offline/'), document.baseURI);
  const worker = new URL('worker.js', scope);
  const status = el('pre', { role: 'status' });
  if (window.webkit?.messageHandlers?.jobsNative || window.JobsNative) {
    status.textContent = t('请在系统浏览器中打开此页，体验 Service Worker 离线缓存。');
    panel(host, status);
    return;
  }
  const canRegister = 'serviceWorker' in navigator && 'caches' in window;
  function action(fn) {
    return async () => {
      if (!canRegister) { status.textContent = t('请在 HTTPS 或 localhost 中使用离线演示。'); return; }
      try { status.textContent = await fn(); }
      catch (error) { status.textContent = error.message; }
    };
  }
  const register = action(async () => {
    const registration = await navigator.serviceWorker.register(worker, { scope: scope.href });
    await registration.update();
    return registration.scope;
  });
  const inspect = action(async () => {
    const key = cachePrefix + scope.href;
    if (!(await caches.has(key))) return t('暂无数据');
    return (await (await caches.open(key)).keys()).map(entry => new URL(entry.url).pathname).join('\n');
  });
  const clear = action(async () => {
    const registration = await navigator.serviceWorker.getRegistration(scope.href);
    if (registration?.scope === scope.href) await registration.unregister();
    await caches.delete(cachePrefix + scope.href);
    return t('已清除离线缓存');
  });
  panel(host, el('div', { class: 'lab-actions' }, button(t('登记离线服务'), register), button(t('查看缓存资源'), inspect), button(t('清除离线缓存'), clear)),
    el('a', { href: new URL('index.html', scope), target: '_blank', rel: 'noopener' }, t('打开离线页面')), status);
}

export const containerLabs = {
  JobsMicroApplicationDemoVC: { mount: microApp, status: 'supported' },
  JobsMultiSessionDemoVC: { mount: sessions, status: 'partial' },
  JobsMPaaSDemoVC: { mount: packageCatalog, status: 'partial' },
  JobsSandboxDemoVC: { mount: drafts, status: 'supported' },
  JobsPWADemoVC: { mount: offline, status: 'browser-only' },
};
