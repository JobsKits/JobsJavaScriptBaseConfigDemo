import { button, el } from '../../dom.js';

let androidRequestID = 0;

function androidTransport(channel, onEvent) {
  const pending = new Map();

  channel.onmessage = ({ data }) => {
    let message;
    try {
      message = JSON.parse(data);
    } catch {
      return;
    }
    if (message?.type === 'event') {
      onEvent(message.detail);
    } else if (message?.type === 'response') {
      const reply = pending.get(message.id);
      if (!reply) return;
      pending.delete(message.id);
      clearTimeout(reply.timer);
      if (typeof message.error === 'string') reply.reject(new Error(message.error));
      else reply.resolve(message.result);
    }
  };

  return {
    request(method, params) {
      const id = String(++androidRequestID);
      return new Promise((resolve, reject) => {
        const timer = window.setTimeout(() => {
          pending.delete(id);
          reject(new Error('Android bridge reply timed out'));
        }, 60_000);
        pending.set(id, { resolve, reject, timer });
        try {
          channel.postMessage(JSON.stringify({ id, method, params }));
        } catch (error) {
          clearTimeout(timer);
          pending.delete(id);
          reject(error);
        }
      });
    },
    close() {
      channel.onmessage = null;
      for (const reply of pending.values()) {
        clearTimeout(reply.timer);
        reply.reject(new Error('Android bridge page closed'));
      }
      pending.clear();
    },
  };
}

function connect(onEvent) {
  const ios = window.webkit?.messageHandlers?.jobsNative;
  if (typeof ios?.postMessage === 'function') {
    const receive = event => onEvent(event.detail);
    window.addEventListener('jobs-native-event', receive);
    return {
      request: (method, params) => ios.postMessage({ method, params }),
      close: () => window.removeEventListener('jobs-native-event', receive),
    };
  }
  const android = window.JobsNative;
  if (typeof android?.postMessage === 'function') return androidTransport(android, onEvent);
}

function mount(host, { t }) {
  let active = true;
  const status = el('p', { role: 'status', 'data-bridge-status': '' });
  const output = el('pre', { tabindex: '0', 'data-bridge-response': '', 'aria-label': t('原生响应') });
  const events = el('pre', { role: 'status', 'data-bridge-event': '' }, t('等待原生事件'));
  const connection = connect(detail => {
    if (active && detail?.type === 'nativeButton') events.textContent = JSON.stringify(detail, null, 2);
  });
  if (!connection) {
    status.textContent = t('当前在浏览器中。请在 iOS 或 Android Demo App 中打开此页体验原生 SDK 调用。');
    host.append(el('section', { class: 'lab-panel native-bridge' }, status));
    return;
  }

  async function call(method, params) {
    try {
      const result = await connection.request(method, params ?? {});
      if (active) output.textContent = JSON.stringify(result, null, 2);
    } catch (error) {
      if (active) output.textContent = `${t('原生调用失败')} · ${error.message ?? error}`;
    }
  }

  const device = button(t('读取设备信息'), () => call('getDeviceInfo'), { disabled: true, 'data-native-device': '' });
  const alert = button(t('显示原生对话框'), () => call('showAlert', { message: t('此对话框由原生 SDK 显示。') }),
    { disabled: true, 'data-native-alert': '' });
  host.append(el('section', { class: 'lab-panel native-bridge' }, status,
    el('div', { class: 'lab-actions' }, device, alert), output,
    el('h3', {}, t('原生事件')), events));
  status.textContent = t('正在连接原生宿主');
  connection.request('ready', { title: t('发送原生事件') }).then(result => {
    if (!active) return;
    status.textContent = result.platform === 'ios' ? 'iOS · WKWebView' : 'Android · WebView';
    device.disabled = false;
    alert.disabled = false;
  }).catch(error => {
    if (active) status.textContent = `${t('原生调用失败')} · ${error.message ?? error}`;
  });

  return () => {
    active = false;
    connection.request('detach', {}).catch(() => {});
    connection.close();
  };
}

export const nativeBridgeLabs = { NativeSDKBridgeDemo: { mount, status: 'native-host' } };
