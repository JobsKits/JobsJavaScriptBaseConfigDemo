import { createTimer, searchCatalog, summarizeText } from '@jobs-web/lab';
import { asset, button, el } from './dom.js';

function addPanel(host, ...children) {
  const panel = el('section', { class: 'lab-panel' }, ...children);
  host.append(panel);
  return panel;
}

function labeled(t, label, control) {
  return el('label', {}, t(label), control);
}

function timerLab(host, { t }, id) {
  const countdown = id.startsWith('JobsCountdown');
  const output = el('output', { class: 'lab-value', 'aria-live': 'off' });
  const status = el('p', { role: 'status' });
  let timer = createTimer({ reverse: countdown });
  let interval;
  let phase = 'ready';
  let first = 7;
  let last = 0;
  const min = el('input', { type: 'number', min: 0, max: 3600, value: 7 });
  const max = el('input', { type: 'number', min: 0, max: 3600, value: 0 });
  const progress = id === 'JobsCountdownLayerDemoVC' ? el('progress', { max: 100, value: 0 }) : null;
  const run = button(t(countdown ? '开始倒计时' : '开始'), toggle, { class: 'primary' });
  const reset = button(t('重置'), () => {
    timer.reset();
    phase = 'ready';
    refresh();
  });

  function refresh() {
    const current = timer.snapshot();
    if (!current.running) {
      window.clearInterval(interval);
      interval = undefined;
      if (current.finished) phase = 'finished';
    }
    if (countdown) {
      const remaining = Math.ceil(current.milliseconds / 1000);
      const value = last + Math.sign(first - last) * remaining;
      output.value = `${value} s`;
      if (progress) progress.value = 100 - remaining * 100 / Math.abs(first - last);
    } else {
      const seconds = Math.floor(current.milliseconds / 1000);
      output.value = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
    }
    min.disabled = current.running || phase === 'paused';
    max.disabled = min.disabled;
    run.textContent = t(current.running ? (countdown ? '暂停倒计时' : '暂停') : phase === 'paused' ? (countdown ? '继续倒计时' : '继续') : (countdown ? '开始倒计时' : '开始'));
    status.textContent = current.finished ? t('倒计时结束') : '';
  }

  function toggle() {
    if (timer.snapshot().running) {
      phase = 'paused';
      timer.pause();
      refresh();
      return;
    }
    if (countdown && phase !== 'paused') {
      const from = min.valueAsNumber;
      const to = max.valueAsNumber;
      const distance = Math.abs(from - to);
      if (!Number.isInteger(from) || !Number.isInteger(to) || from < 0 || to < 0 || distance < 1 || distance > 600) {
        status.textContent = t('请输入不同的非负整数，范围相差不超过 600 秒。');
        return;
      }
      first = from;
      last = to;
      timer = createTimer({ duration: distance * 1000 });
    }
    phase = 'running';
    timer.start();
    interval = window.setInterval(refresh, 90);
    refresh();
  }

  const options = countdown ? el('div', { class: 'lab-actions' }, labeled(t, '起始秒数', min), labeled(t, '结束秒数', max)) : null;
  addPanel(host, output, options, progress, el('div', { class: 'lab-actions' }, run, reset), status);
  refresh();
  return () => window.clearInterval(interval);
}

function clockLab(host, { t }, id) {
  const output = el('time', { class: 'lab-value' });
  const needles = ['↟', '↟'].map(text => el('span', { class: 'clock-needle', 'aria-hidden': 'true' }, text));
  addPanel(host, el('p', {}, t('当前本地时间')), output, id === 'JobsImageRotationDemoVC' ? el('div', { class: 'lab-actions clock-needles' }, needles) : null);
  function tick() {
    const date = new Date();
    output.dateTime = date.toISOString();
    output.textContent = new Intl.DateTimeFormat(document.documentElement.lang, { timeStyle: 'medium' }).format(date);
    needles[0].style.rotate = `${date.getSeconds() * 6}deg`;
    needles[1].style.rotate = `${date.getSeconds() * -12}deg`;
  }
  tick();
  const interval = window.setInterval(tick, 1000);
  return () => window.clearInterval(interval);
}

function progressLab(host, { t }) {
  const input = el('input', { type: 'range', min: 0, max: 100, value: 0 });
  const output = el('output', { class: 'lab-value' }, '0%');
  const progress = el('progress', { max: 100, value: 0, 'aria-label': t('进度') });
  let reverse = false;
  function tick() {
    output.value = `${input.value}%`;
    progress.value = reverse ? 100 - input.valueAsNumber : input.valueAsNumber;
  }
  input.addEventListener('input', tick);
  addPanel(host, output, progress, labeled(t, '进度', input), button(t('反转方向'), () => { reverse = !reverse; tick(); }));
}

function workerLab(host, { t }) {
  const input = el('input', { type: 'text' });
  const output = el('output', { class: 'lab-worker' });
  let actions = 0;
  let throttled = 0;
  let stamp = -Infinity;
  let timer;
  let delayed = '';
  function tick() {
    output.value = `${t('输入次数')} ${actions} · ${t('节流触发')} ${throttled} · ${t('防抖输出')} ${delayed}`;
  }
  input.addEventListener('input', () => {
    actions += 1;
    const now = performance.now();
    if (now - stamp >= 600) { stamp = now; throttled += 1; }
    clearTimeout(timer);
    timer = setTimeout(() => { delayed = input.value; tick(); }, 600);
    tick();
  });
  tick();
  addPanel(host, labeled(t, '文本输入', input), output);
  return () => clearTimeout(timer);
}

function textLab(host, { t }) {
  const input = el('textarea', { placeholder: t('预置文本') });
  const result = el('p', { role: 'status' });
  function refresh() {
    const counts = summarizeText(input.value);
    result.textContent = `${t('字符')} ${counts.characters} · ${t('词')} ${counts.words} · ${t('行')} ${counts.lines}`;
  }
  input.addEventListener('input', refresh);
  refresh();
  addPanel(host, labeled(t, '文本输入', input), result, button(t('清空'), () => { input.value = ''; refresh(); input.focus(); }));
}

function storageLab(host, { t }, id) {
  const key = `jobs.javascript.db.v1.${id}`;
  const status = el('p', { role: 'status' });
  let rows = [];
  let selected = null;
  try {
    const data = JSON.parse(localStorage.getItem(key) ?? '[]');
    if (Array.isArray(data)) rows = data.filter(row => typeof row?.id === 'string' && typeof row.name === 'string' && Number.isInteger(row.age));
  } catch { status.textContent = t('读取失败'); }
  const name = el('input', { type: 'text', maxlength: 80, required: true, placeholder: t('输入姓名'), 'aria-label': t('输入姓名') });
  const age = el('input', { type: 'number', min: 0, max: 150, required: true, placeholder: t('输入年龄'), 'aria-label': t('输入年龄') });
  const query = el('input', { type: 'search', onInput: render, 'aria-label': t('查询记录') });
  const list = el('ul', { class: 'lab-records' });
  const submit = el('button', { type: 'submit', class: 'primary' }, t('新增记录'));
  const form = el('form', { onSubmit: save }, labeled(t, '名称', name), labeled(t, '年龄', age), el('div', { class: 'lab-actions' }, submit, button(t('取消编辑'), clearForm)));
  function clearForm() {
    selected = null;
    form.reset();
    submit.textContent = t('新增记录');
  }
  function persist(next) {
    try { localStorage.setItem(key, JSON.stringify(next)); }
    catch { status.textContent = t('写入本地存储失败'); return false; }
    rows = next;
    render();
    return true;
  }
  function save(event) {
    event.preventDefault();
    if (!name.value.trim() || !Number.isInteger(age.valueAsNumber)) return;
    const row = { id: selected ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`, name: name.value.trim(), age: age.valueAsNumber };
    if (persist(selected ? rows.map(item => item.id === selected ? row : item) : [...rows, row])) {
      status.textContent = `${t('已保存记录')} ${row.name}`;
      clearForm();
    }
  }
  function render() {
    const matches = rows.filter(row => row.name.toLowerCase().includes(query.value.trim().toLowerCase()));
    list.replaceChildren(...matches.map(row => el('li', { class: 'lab-record' }, el('strong', {}, row.name), String(row.age),
      el('div', { class: 'lab-actions' }, button(t('编辑'), () => { selected = row.id; name.value = row.name; age.value = row.age; submit.textContent = t('保存记录'); name.focus(); }),
        button(t('删除'), () => { if (persist(rows.filter(item => item.id !== row.id)) && selected === row.id) clearForm(); })))),
    ...(!matches.length ? [el('li', { class: 'muted' }, t('没有记录'))] : []));
  }
  addPanel(host, el('p', { class: 'muted' }, t('数据库交互适配为本地浏览器存储。')), form, labeled(t, '查询记录', query), list, status);
  render();
}

function networkLab(host, { t }, id) {
  const short = id.split('.')[1];
  let controller;
  const methods = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'OPTIONS', 'CONNECT', 'TRACE'];
  const chosen = el('select', {}, methods.map(name => el('option', { value: name }, name)));
  chosen.value = methods.includes(short) ? short : 'GET';
  chosen.disabled = methods.includes(short);
  const output = el('pre', {}, '');
  const status = el('p', { role: 'status' });
  const run = button(t('发送请求'), async () => {
    controller?.abort();
    const request = new AbortController();
    controller = request;
    run.disabled = true;
    cancel.disabled = false;
    output.textContent = '';
    status.textContent = t('正在请求');
    try {
      const response = await fetch(asset('network-response.json'), { signal: request.signal });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      output.textContent = JSON.stringify({ method: chosen.value, status: response.status, fixture: data }, null, 2);
      status.textContent = t('请求完成');
    } catch (error) {
      status.textContent = request.signal.aborted ? t('请求已取消') : error.message;
    } finally {
      if (controller === request) { controller = undefined; run.disabled = false; cancel.disabled = true; }
    }
  }, { class: 'primary' });
  const cancel = button(t('取消'), () => controller?.abort(), { disabled: true });
  addPanel(host, el('p', { class: 'muted' }, t('使用应用自带 HTTP 样例响应，方法选择用于演示。')), labeled(t, '请求方法', chosen), el('div', { class: 'lab-actions' }, run, cancel), status, output);
  return () => controller?.abort();
}

function eventLab(host, { t }) {
  const status = el('p', { role: 'status' }, t('暂无数据'));
  let lastAction = 0;
  const control = button(t('点击按钮'), () => { status.textContent = `${t('点击次数')} ${++lastAction}`; });
  control.addEventListener('pointerenter', () => { status.textContent = t('指针进入'); });
  control.addEventListener('keydown', event => { status.textContent = `${t('键盘')} ${event.key}`; });
  const favorite = button('☆', () => {
    const pressed = favorite.getAttribute('aria-pressed') === 'true';
    favorite.setAttribute('aria-pressed', String(!pressed));
    favorite.textContent = pressed ? '☆' : '★';
  }, { 'aria-pressed': 'false', 'aria-label': t('切换选中状态') });
  addPanel(host, el('div', { class: 'lab-actions' }, control, favorite), status);
}

function stepperLab(host, { t }) {
  const output = el('output', { class: 'lab-value' }, '0');
  let count = 0;
  function adjust(delta) {
    count += delta;
    output.value = String(count);
  }
  addPanel(host, output, el('div', { class: 'lab-actions' },
    button('−', () => adjust(-1), { 'aria-label': t('减少') }), button('+', () => adjust(1), { 'aria-label': t('增加') }), button(t('重置'), () => adjust(-count))));
}

function pickerLab(host, { t }) {
  const date = el('input', { type: 'date' });
  const today = new Date();
  date.value = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const output = el('output');
  function refresh() {
    const value = date.valueAsDate;
    output.value = value ? new Intl.DateTimeFormat(document.documentElement.lang, { dateStyle: 'full', timeZone: 'UTC' }).format(value) : '';
  }
  date.addEventListener('change', refresh);
  refresh();
  addPanel(host, labeled(t, '选择日期', date), output);
}

function messageLab(host, { t }, id) {
  const status = el('p', { role: 'status' });
  const dialog = el('dialog', { class: 'lab-dialog', 'aria-label': t('消息提示') });
  const toast = id === 'ToastDemoVC';
  let interval;
  dialog.append(el('p', {}, t('消息提示')), el('div', { class: 'lab-actions' },
    button(t('确定'), () => { dialog.close(); status.textContent = t('已确认'); }), button(t('取消'), () => dialog.close())));
  addPanel(host, button(t(toast ? '显示提示' : '打开弹窗'), () => {
    if (!toast) { dialog.showModal(); return; }
    clearTimeout(interval);
    status.textContent = t('消息提示');
    interval = setTimeout(() => { status.textContent = ''; }, 2200);
  }), dialog, status);
  return () => {
    clearTimeout(interval);
    if (dialog.open) dialog.close();
  };
}

function searchLab(host, { t }) {
  const search = el('input', { type: 'search' });
  const list = el('ul', { class: 'lab-records' });
  search.addEventListener('input', () => {
    const locale = document.documentElement.lang;
    const entries = searchCatalog(search.value, locale).slice(0, 8);
    list.replaceChildren(...entries.map(entry => el('li', {}, el('a', { href: `#demo/${encodeURIComponent(entry.id)}` }, t(entry.title)))));
  });
  addPanel(host, labeled(t, '目录查询', search), list);
}

const routeGroups = [
  [timerLab, 'supported', ['JobsCountdownDemoVC', 'JobsCountdownLayerDemoVC', 'TimerDemoVC', 'JobsTimerMgrDemoVC']],
  [clockLab, 'supported', ['ClockDemoVC', 'JobsImageRotationDemoVC']],
  [progressLab, 'partial', ['JobsSysProgressDemoVC', 'JobsProgressDemoVC', 'FTDashboadDemoVC']],
  [workerLab, 'supported', ['JobsWorkerDemoVC']],
  [textLab, 'partial', ['JobsTextDemoVC']],
  [storageLab, 'partial', ['JobsCoreDataDemoVC', 'FMDBDemoVC', 'JobsRealmDemoVC', 'WCDBDemoVC', 'ObjectBoxDemoVC']],
  [networkLab, 'partial', ['JobsNetworkingDemoVC', 'MoyaDemoVC', 'AFDemoVC', 'JobsNetworkingListDemoVC.requestAPI',
    'JobsNetworkingListDemoVC.generalRequest', ...['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'OPTIONS', 'CONNECT', 'TRACE'].map(verb => `YTKNetworkDemoVC.${verb}`)]],
  [stepperLab, 'supported', ['JobsSwiftNumberStepperDemoVC']],
  [eventLab, 'partial', ['JobsControlEventsDemoVC', 'JobsButtonDemoVC', 'UIButtonDemoVC', 'UIButtonBackgroundColorDemoVC']],
  [pickerLab, 'partial', ['BRPickerDemoVC', 'JobsSwiftCalendarDemoVC']],
  [messageLab, 'supported', ['ToastDemoVC']],
  [messageLab, 'partial', ['UIAlertDemoVC', 'SafetyPresentDemoVC', 'FSPopoverDemoVC', 'SwiftEntryKitDemoVC']],
  [searchLab, 'partial', ['JobsSwiftSearcherDemoVC']],
];

export const labs = Object.fromEntries(routeGroups.flatMap(([mount, status, ids]) => ids.map(id => [id, { mount, status }])));
