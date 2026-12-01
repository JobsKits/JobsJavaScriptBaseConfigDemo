import { asset, button, el } from './dom.js';

const storageKey = 'jobs.javascript.demo.error-log.v1';
const errorLimit = 50;

export function createErrorLog(storage) {
  let inMemory;
  const changes = new EventTarget();

  function read() {
    if (inMemory) return inMemory;
    try {
      const entries = JSON.parse(storage?.getItem(storageKey));
      return Array.isArray(entries) ? entries.filter(entry =>
        Number.isFinite(entry?.time) && Math.abs(entry.time) <= 8.64e15 && typeof entry.message === 'string' &&
        ['error', 'rejection'].includes(entry.kind)).slice(0, errorLimit) : [];
    } catch {
      return [];
    }
  }

  function write(entries) {
    try {
      storage.setItem(storageKey, JSON.stringify(entries));
      inMemory = undefined;
    } catch {
      inMemory = entries;
    }
    changes.dispatchEvent(new Event('change'));
  }

  function append(kind, message) {
    write([{ kind, time: Date.now(), message: message.slice(0, 300) }, ...read()].slice(0, errorLimit));
  }

  window.addEventListener('error', event => {
    if (event instanceof ErrorEvent) append('error', event.message);
  });
  window.addEventListener('unhandledrejection', ({ reason }) => {
    const message = reason instanceof Error ? reason.message : reason;
    append('rejection', typeof message === 'string' ? message : '');
  });
  window.addEventListener('storage', event => {
    if (event.storageArea === storage && (event.key === storageKey || event.key === null)) {
      changes.dispatchEvent(new Event('change'));
    }
  });

  return {
    read,
    clear: () => write([]),
    subscribe(refresh) {
      changes.addEventListener('change', refresh);
      return () => changes.removeEventListener('change', refresh);
    },
  };
}

export function userInfoView(t, locale) {
  const rows = [
    ['应用语言', new Intl.DisplayNames([locale], { type: 'language' }).of(locale)],
    ['设备时区', Intl.DateTimeFormat().resolvedOptions().timeZone],
  ];
  return el('section', { class: 'shell-panel' },
    el('div', { class: 'profile-heading' }, el('img', { src: asset('jobs.png'), alt: '' }), t('访客')),
    el('dl', { class: 'profile-details' }, ...rows.map(([label, value]) =>
      el('div', {}, el('dt', {}, t(label)), el('dd', {}, value)))));
}

export function mountErrorLog(host, { log, t, locale }) {
  const empty = el('p', { class: 'empty', role: 'status' });
  const items = el('ol', { class: 'error-log-items' });
  const formatter = new Intl.DateTimeFormat(locale, { dateStyle: 'short', timeStyle: 'medium' });
  const label = t('清空异常日志？');
  const dialog = el('dialog', { class: 'lab-dialog', 'aria-label': label }, el('h2', {}, label),
    el('div', { class: 'lab-actions' },
      button(t('清空'), () => { dialog.close(); log.clear(); host.closest('main')?.focus(); }),
      button(t('取消'), () => dialog.close(), { autofocus: true })));
  const clear = button(t('清空'), () => dialog.showModal());
  host.append(el('section', { class: 'shell-panel error-log' },
    el('div', { class: 'error-log-heading' }, el('p', {}, t('记录本页捕获的 JavaScript 异常。')), clear), empty, items), dialog);

  function refresh() {
    const entries = log.read();
    clear.disabled = entries.length === 0;
    empty.hidden = entries.length > 0;
    empty.textContent = t('暂无异常记录');
    items.hidden = entries.length === 0;
    items.replaceChildren(...entries.map(entry => {
      const date = new Date(entry.time);
      return el('li', {},
        el('strong', {}, t(entry.kind === 'error' ? '脚本错误' : '未处理的 Promise 拒绝')),
        el('time', { datetime: date.toISOString() }, formatter.format(date)),
        entry.message ? el('p', {}, entry.message) : null);
    }));
  }

  refresh();
  return log.subscribe(refresh);
}
