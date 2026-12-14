import { button, el } from '../../dom.js';

const states = {
  idle: '空闲', connecting: '连接中', connected: '已连接',
  disconnected: '已断开', error: '连接失败',
};

export function websocketLab(host, { t }) {
  const secure = location.protocol === 'https:';
  const defaultAddress = location.protocol === 'http:' ? `ws://${location.hostname}:8765/` : '';
  const address = el('input', { value: defaultAddress, 'data-testid': 'chat-address', autocomplete: 'off' });
  const draft = el('input', { placeholder: t('发送内容'), 'data-testid': 'chat-draft', maxlength: 2000, enterkeyhint: 'send' });
  const status = el('p', { role: 'status', 'data-testid': 'chat-status' });
  const error = el('p', { role: 'alert' });
  const feed = el('div', { role: 'log', 'data-testid': 'chat-feed' });
  let active;
  let timer;
  let state = 'idle';
  const connect = button(t('连接'), open, { 'data-testid': 'chat-connect' });
  const disconnect = button(t('断开'), () => close('disconnected'), { 'data-testid': 'chat-disconnect' });
  const send = button(t('发送'), sendMessage, { 'data-testid': 'chat-send' });

  function refresh() {
    const busy = state === 'connecting' || state === 'connected';
    status.textContent = t(states[state]);
    status.dataset.state = state;
    address.disabled = busy;
    connect.disabled = busy;
    disconnect.disabled = !busy;
    send.disabled = state !== 'connected' || !draft.value.trim();
  }

  function log(label, value) {
    const line = el('p', {}, `${t(label)} ${value.slice(0, 2000)}`);
    feed.append(line);
    if (feed.children.length > 80) feed.firstElementChild.remove();
  }

  function close(next, reason = '') {
    const socket = active;
    active = undefined;
    clearTimeout(timer);
    if (socket && socket.readyState < WebSocket.CLOSING) socket.close();
    state = next;
    error.textContent = reason;
    refresh();
  }

  function open() {
    if (active) return;
    try {
      const target = new URL(address.value.trim() || defaultAddress);
      if (!['ws:', 'wss:'].includes(target.protocol) || target.hash || target.username || target.password) throw new Error();
      if (secure && target.protocol !== 'wss:') {
        close('error', t('HTTPS 页面需要 wss:// 地址。'));
        return;
      }
      const socket = new WebSocket(target);
      active = socket;
      state = 'connecting';
      error.textContent = '';
      refresh();
      timer = setTimeout(() => {
        if (active === socket) close('error', t('连接超时'));
      }, 10_000);
      socket.addEventListener('open', () => {
        if (active !== socket) return;
        clearTimeout(timer);
        state = 'connected';
        refresh();
      });
      socket.addEventListener('message', event => {
        if (active === socket && typeof event.data === 'string') log('收到：', event.data);
      });
      socket.addEventListener('error', () => {
        if (active === socket) close('error', t('请核对服务地址和运行状态。'));
      });
      socket.addEventListener('close', () => {
        if (active === socket) close('disconnected');
      });
    } catch {
      close('error', t('请输入有效的 ws:// 或 wss:// 地址。'));
    }
  }

  function sendMessage() {
    const message = draft.value.trim();
    if (active?.readyState !== WebSocket.OPEN || !message) return;
    active.send(message);
    log('已发送：', message);
    draft.value = '';
    refresh();
  }

  draft.addEventListener('input', refresh);
  draft.addEventListener('keydown', event => {
    if (event.key !== 'Enter' || event.isComposing) return;
    event.preventDefault();
    sendMessage();
  });
  refresh();
  host.append(el('section', { class: 'lab-panel' },
    el('p', { class: 'muted' }, t('先启动 websocket_chat，可填写终端显示的局域网地址。')),
    el('label', {}, t('WebSocket 地址'), address),
    el('label', {}, t('发送内容'), draft),
    el('div', { class: 'lab-actions' }, connect, disconnect, send), status, error, feed));
  return () => close('idle');
}
