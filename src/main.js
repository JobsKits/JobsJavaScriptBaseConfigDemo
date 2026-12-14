import { activeLocale, catalog, getRoute, languages, loadPreferences, orderedGroups, savePreferences, searchCatalog, themes, translate } from '@jobs-web/lab';
import { asset, button, el } from './dom.js';
import { createErrorLog, mountErrorLog, userInfoView } from './app-diagnostics.js';
import { renderIcon } from './icons.js';
import { allLabs } from './demo-labs.js';
import { createHomeFloatingControls } from './home-floating-controls.js';
import { mountWorldClock } from './world-clock.js';
import { mountRouteText } from './route-text.js';
import { formatSetting, settingsView } from './settings-view.js';
import { splashMedia } from './splash-media.js';
import '@jobs-web/advanced-list/style.css';
import '@jobs-web/media-grid/style.css';
import './style.css';
import './app-diagnostics.css';
import './home-floating-controls.css';
import './world-clock.css';
import './settings.css';

let storage;
try { storage = window.localStorage; } catch { storage = undefined; }
const errorLog = createErrorLog(storage);
const prefs = loadPreferences(storage);
const colorScheme = window.matchMedia('(prefers-color-scheme: dark)');
let locale = activeLocale(prefs.language, navigator.languages);
const t = text => translate(locale, text);
const expanded = new Set([catalog[0].id]);
const settingsExpanded = new Set();
let query = '';
let cleanup;
let unmountRouteText;
let lastRoute;
let settingsBackHref = '#home';
let reorder = false;
let homeScrollTop = 0;
let floatingFeedbackTimer;

const root = document.querySelector('#app');
const routeAnchor = (id, label, options) => el('a', { href: `#demo/${encodeURIComponent(id)}`, ...options }, label);
const renderPreferenceStatus = el('div', { class: 'sr-only', role: 'status' });
const headerTitle = el('span', { class: 'brand-title' });
const brand = el('a', { class: 'brand', href: '#home' },
  el('span', { class: 'brand-line' }, el('img', { class: 'brand-icon', src: asset('jobs.png'), alt: '' }), headerTitle),
  el('span', { class: 'brand-project' }, 'JobsJavaScriptBaseConfigDemo'));
const openMenu = button(el('span', { class: 'catalog-icon', 'aria-hidden': 'true' }), () => {
  drawer.dataset.mode = prefs.drawerMode ?? 'following';
  drawer.showModal();
  updateFloatingControls();
},
  { class: 'header-control menu-trigger', 'aria-haspopup': 'dialog', 'aria-controls': 'catalog-drawer' });
const moreButton = el('button',
  { type: 'button', class: 'header-control more-trigger', popovertarget: 'more-menu' },
  el('span', { class: 'more-icon', 'aria-hidden': 'true' }));
const search = el('input', { class: 'search-input', type: 'search', autocomplete: 'off', placeholder: t('搜索 Demo'), 'aria-label': t('搜索 Demo') });
const searchBox = el('form', { class: 'search-box', role: 'search', hidden: true, onSubmit: event => {
  event.preventDefault();
  showSearch();
} }, el('div', { class: 'search-field' }, el('span', { class: 'search-deco', 'aria-hidden': 'true' }), search));
const cancelSearchButton = button('', closeSearch, { class: 'search-cancel' });
searchBox.append(cancelSearchButton);
const preferences = el('div', { class: 'preferences' });
const moreActions = el('div', { class: 'more-actions' });
const moreMenu = el('div', { id: 'more-menu', class: 'more-menu', popover: 'auto' }, moreActions, preferences);
const header = el('header', { class: 'app-header' },
  el('div', { class: 'header-bar' }, openMenu, brand, moreButton), searchBox, moreMenu);
const main = el('main', { id: 'main', class: 'main', tabindex: '-1' });
const appEntryTabs = el('nav', { class: 'app-entry-tabs', hidden: true });
const drawerPanel = el('div', { class: 'drawer-panel' });
const drawerShade = el('div', { class: 'drawer-shade', 'aria-hidden': 'true', onClick: event => {
  const { left, right } = event.currentTarget.getBoundingClientRect();
  if (event.clientX >= left && event.clientX < right) drawer.close();
} });
const drawer = el('dialog', { id: 'catalog-drawer', class: 'drawer', 'aria-labelledby': 'drawer-title' },
  drawerPanel, drawerShade);
const splash = el('dialog', { class: 'splash', 'aria-label': 'Jobs' });
const appTip = el('div', { class: 'app-tip', role: 'status' });
let appTipTimer;
const floatingFeedback = el('div', { class: 'home-floating-feedback', role: 'status' });
const floating = createHomeFloatingControls({ t, locale: () => locale, openWorldClock: () => navigate('world-clock'),
  hideClock: () => changeSetting('showFloatingClock', false),
  announce(message) {
    window.clearTimeout(floatingFeedbackTimer);
    floatingFeedback.textContent = message;
    floatingFeedbackTimer = window.setTimeout(() => { floatingFeedback.textContent = ''; }, 2000);
  },
});
root.append(header, el('div', { class: 'workspace' }, main), appEntryTabs, renderPreferenceStatus,
  floating.element, floatingFeedback, appTip, drawer, splash);

function showAppTip(message) {
  window.clearTimeout(appTipTimer);
  appTip.textContent = message;
  appTipTimer = window.setTimeout(() => { appTip.textContent = ''; }, 2200);
}

function updateFloatingControls() {
  const visible = root.dataset.page === 'home' && !drawer.open && !splash.open && !moreMenu.matches(':popover-open');
  floating.update({ visible, showClock: prefs.showFloatingClock });
  if (!visible) {
    window.clearTimeout(floatingFeedbackTimer);
    floatingFeedback.textContent = '';
  }
}

drawer.addEventListener('close', updateFloatingControls);
splash.addEventListener('close', updateFloatingControls);
moreMenu.addEventListener('toggle', updateFloatingControls);

function readPage() {
  const hash = location.hash.slice(1);
  if (hash.startsWith('demo/')) {
    try { return { page: 'demo', id: decodeURIComponent(hash.slice(5)) }; } catch { return { page: 'missing' }; }
  }
  return { page: ['search', 'recent', 'settings', 'about', 'world-clock', 'user-info', 'error-log'].includes(hash) ? hash : 'home' };
}

function setPref(key, value) {
  prefs[key] = value;
  if (!savePreferences(storage, prefs)) renderPreferenceStatus.textContent = t('设置保存失败');
}

function updatePalette() {
  const dark = prefs.theme === 'dark' || (prefs.theme === 'system' && colorScheme.matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
}

function select(label, value, options, onChange) {
  const input = el('select', { 'aria-label': label, onChange: event => onChange(event.currentTarget.value) });
  for (const [id, name] of options) input.append(el('option', { value: id }, name));
  input.value = value;
  return el('label', { class: 'select-control' }, el('span', {}, label), input);
}

function changeTheme(value) {
  setPref('theme', value);
  updatePalette();
}

function changeLocale() {
  const next = activeLocale(prefs.language, navigator.languages);
  if (next === locale) return;
  locale = next;
  floating.refreshLanguage();
  renderTop();
  if (readPage().page === 'demo') {
    const page = readPage();
    const title = heading(page);
    main.querySelector('h1').textContent = title;
    const subtitle = main.querySelector('.route-identity');
    if (subtitle) subtitle.textContent = routeSubtitle(getRoute(page.id), title);
  } else {
    renderMain();
  }
}

function renderTop() {
  document.documentElement.lang = locale;
  document.title = `Jobs ${t('功能实验室')}`;
  headerTitle.textContent = t('功能实验室');
  openMenu.setAttribute('aria-label', t('打开菜单'));
  moreButton.setAttribute('aria-label', t('功能菜单'));
  moreMenu.setAttribute('aria-label', t('功能菜单'));
  search.setAttribute('aria-label', t('搜索 Demo'));
  search.placeholder = t('搜索 Demo');
  cancelSearchButton.textContent = t('取消');
  const page = readPage().page;
  root.dataset.page = page;
  moreButton.hidden = page === 'settings';
  searchBox.hidden = page !== 'search';
  if (moreMenu.matches(':popover-open')) renderMoreActions();
  const selectedPreference = Array.from(preferences.querySelectorAll('select')).indexOf(document.activeElement);
  preferences.replaceChildren(
    select(t('主题'), prefs.theme, themes.map(([id, name]) => [id, t(name)]), changeTheme),
    select(t('语言'), prefs.language, languages.map(([id, flag, name]) => [id, `${flag} ${id === 'system' ? t(name) : name}`]), value => {
      setPref('language', value);
      changeLocale();
    }),
  );
  if (selectedPreference >= 0) preferences.querySelectorAll('select')[selectedPreference].focus();
  renderAppEntry();
  renderDrawer();
}

function renderAppEntry() {
  const { page, id } = readPage();
  const current = page === 'demo' ? id : page;
  const tabs = [
    ['home', '#home', 'Demo', 'list.bullet.indent'],
    ['MessageListDemoVC', '#demo/MessageListDemoVC', '消息', 'envelope'],
    ['user-info', '#user-info', '我的', 'person.text.rectangle'],
  ];
  appEntryTabs.hidden = prefs.appEntry !== 'tabs' || !tabs.some(([route]) => route === current);
  if (appEntryTabs.hidden) return;
  appEntryTabs.setAttribute('aria-label', t('应用导航'));
  appEntryTabs.replaceChildren(...tabs.map(([route, href, label, icon]) => el('a', {
    href, 'aria-current': route === current ? 'page' : undefined,
  }, renderIcon(icon, 'app-entry-icon'), t(label))));
}

function renderDrawer() {
  const current = readPage();
  const row = (title, icon) => [renderIcon(icon, 'drawer-icon'), t(title), el('span', { class: 'drawer-arrow', 'aria-hidden': 'true' })];
  const links = [
    ['user-info', '用户信息', 'person.text.rectangle'], ['error-log', '异常日志', 'exclamationmark.triangle'],
    ['recent', '最近浏览', 'clock.arrow.circlepath'], ['settings', '设置', 'gearshape'],
  ].map(([page, title, icon]) => el('a', {
    href: `#${page}`, class: 'drawer-link', 'aria-current': current.page === page ? 'page' : undefined,
    onClick: () => drawer.close(),
  }, row(title, icon)));
  const about = button(row('关于', 'info.circle'), () => {
    drawer.close();
    showAppTip(t('关于'));
  }, { class: 'drawer-link' });
  drawerPanel.replaceChildren(
    el('div', { class: 'drawer-header' }, el('h2', { id: 'drawer-title', class: 'sr-only' }, t('侧滑菜单')),
      el('img', { class: 'drawer-brand', src: asset('jobs.png'), alt: '' }),
      button('×', () => drawer.close(), { class: 'drawer-close', 'aria-label': t('关闭菜单') })),
    el('nav', { 'aria-labelledby': 'drawer-title' }, links, about),
  );
}

function changeAllGroups() {
  const wasExpanded = expanded.size > 0;
  expanded.clear();
  if (!wasExpanded) for (const group of catalog) expanded.add(group.id);
  renderMain();
}

function renderMoreActions() {
  const action = (label, icon, callback) => button([
    el('span', { class: `action-icon ${icon}`, 'aria-hidden': 'true' }), t(label),
  ], () => { moreMenu.hidePopover(); callback(); });
  const onHome = readPage().page === 'home';
  moreActions.replaceChildren(...[
    action('搜索 Demo', 'search-deco', () => { navigate('search'); search.focus(); }),
    onHome && action(expanded.size ? '全部收缩' : '全部展开', expanded.size ? 'fold-up' : 'fold-down', changeAllGroups),
    el('a', { href: '#settings', onClick: () => moreMenu.hidePopover() }, el('span', { class: 'action-icon', 'aria-hidden': 'true' }, '⚙'), t('设置')),
    onHome && action(reorder ? '完成' : '排序分组', 'sort-icon', () => { reorder = !reorder; renderMain(); }),
    onHome && reorder && prefs.order.length && action('恢复默认顺序', 'reset-icon', () => {
      setPref('order', []);
      renderDrawer();
      renderMain();
    }),
  ].filter(Boolean));
}

moreMenu.addEventListener('beforetoggle', event => {
  if (event.newState === 'open') renderMoreActions();
});

function navigate(route) {
  const hash = `#${route}`;
  if (location.hash !== hash) history.pushState(null, '', hash);
  onRoute();
}

function showSearch() {
  query = search.value;
  if (readPage().page !== 'search') navigate('search');
  else renderMain();
}

function closeSearch() {
  query = '';
  search.value = '';
  navigate('home');
}

search.addEventListener('input', showSearch);
search.addEventListener('keydown', event => {
  if (event.key === 'Escape' && readPage().page === 'search') {
    event.preventDefault();
    closeSearch();
  }
});

function heading({ page, id }) {
  return t({ home: '功能实验室', search: '筛选结果', recent: '最近浏览', settings: '设置', about: '关于',
    'world-clock': '世界时钟', 'user-info': '用户信息', 'error-log': '异常日志', missing: '暂无数据' }[page] ?? getRoute(id)?.title ?? '暂无数据');
}

function onRoute() {
  const next = readPage();
  const entry = next.page === 'demo' ? getRoute(next.id) : undefined;
  if (entry && entry.id !== next.id) {
    next.id = entry.id;
    history.replaceState(history.state, '', `#demo/${encodeURIComponent(entry.id)}`);
  }
  const previous = lastRoute;
  if (previous?.page === next.page && previous.id === next.id) return;
  if (previous?.page === 'home') homeScrollTop = window.scrollY;
  if (next.page === 'settings') {
    settingsExpanded.clear();
    settingsBackHref = previous?.page === 'demo' ? `#demo/${encodeURIComponent(previous.id)}` : `#${previous?.page ?? 'home'}`;
  }
  const returningHome = next.page === 'home';
  const returningFromDemo = returningHome && previous?.page === 'demo';
  if (returningFromDemo && prefs.collapseOnDemoReturn) expanded.clear();
  const restoreHomeScroll = returningHome && (returningFromDemo
    ? !prefs.collapseOnDemoReturn || !prefs.returnToTop
    : ['world-clock', 'search', 'settings'].includes(previous?.page));
  if (next.page === 'demo') {
    if (previous?.page === 'search' && query.trim()) {
      const text = query.trim();
      setPref('history', [text, ...prefs.history.filter(value => value !== text)].slice(0, 16));
    }
    if (entry) setPref('recent', [next.id, ...prefs.recent.filter(id => id !== next.id)].slice(0, 20));
  }
  lastRoute = next;
  if (moreMenu.matches(':popover-open')) moreMenu.hidePopover();
  renderTop();
  renderMain();
  updateFloatingControls();
  if (previous?.page === 'demo' && prefs.deinitTips) showAppTip(formatSetting(t, '页面已销毁：%@', heading(previous)));
  window.scrollTo({ top: restoreHomeScroll ? homeScrollTop : 0, behavior: 'instant' });
  if (next.page !== 'search' && !splash.open) main.focus({ preventScroll: true });
}

function routeSubtitle(entry, title) {
  const subtitle = entry.subtitle;
  if (!subtitle || subtitle === entry.id || subtitle === entry.swiftType) return '';
  const localized = t(subtitle);
  return localized === title ? '' : localized;
}

function routeRow(entry, showGroup = false) {
  const isPinned = prefs.saved.includes(entry.id);
  const name = t(entry.title);
  const secondaryText = [showGroup ? t(entry.group.title) : '', routeSubtitle(entry, name)].filter(Boolean).join(' · ');
  return el('li', { class: 'route-row' },
    routeAnchor(entry.id, [
      renderIcon(entry.icon, 'route-icon'),
      el('span', { class: 'route-copy' }, el('span', { class: 'route-title' }, name),
        secondaryText ? el('span', { class: 'route-subtitle' }, secondaryText) : null),
      el('span', { class: 'route-arrow', 'aria-hidden': 'true' }),
    ], { class: 'route-link' }),
    button(isPinned ? '★' : '☆', () => {
      setPref('saved', isPinned ? prefs.saved.filter(id => id !== entry.id) : [...prefs.saved, entry.id]);
      renderMain();
    }, { class: 'pin-button', 'aria-label': t(isPinned ? '清除置顶' : '置顶'), title: t(isPinned ? '清除置顶' : '置顶') }),
  );
}

function routeList(entries, includeGroups = false) {
  return el('ul', { class: 'route-list' }, entries.map(entry => routeRow(entry, includeGroups)));
}

function moveGroup(index, delta) {
  const groups = orderedGroups(prefs.order).filter(group => group.id !== 'other').map(group => group.id);
  [groups[index], groups[index + delta]] = [groups[index + delta], groups[index]];
  setPref('order', groups);
  renderDrawer();
  renderMain();
  const group = document.getElementById(`group-${groups[index + delta]}`);
  const control = group.querySelectorAll('.group-actions button')[delta < 0 ? 0 : 1];
  (control.disabled ? group.querySelector('.group-toggle') : control).focus({ preventScroll: true });
}

function catalogView() {
  const allGroups = orderedGroups(prefs.order);
  const movable = allGroups.filter(group => group.id !== 'other');
  const groups = allGroups.map((group, index) => {
    const open = expanded.has(group.id);
    const groupName = t(group.title);
    const count = group.children.length;
    const control = button([
      el('span', { class: 'group-number', 'aria-hidden': 'true' }, String(index + 1)),
      el('span', { class: 'group-copy' },
        el('span', { class: 'group-name' }, groupName, el('span', { class: 'group-count' }, `(${count})`)),
        el('span', { class: 'group-status' }, `${count} Demo · ${t(open ? '已展开' : '点击展开')}`)),
      el('span', { class: 'group-arrow', 'aria-hidden': 'true' }),
    ], () => {
      if (open) expanded.delete(group.id);
      else expanded.add(group.id);
      renderMain();
      document.getElementById(`toggle-${group.id}`)?.focus({ preventScroll: true });
    }, { id: `toggle-${group.id}`, class: 'group-toggle', 'aria-expanded': String(open), 'aria-controls': `body-${group.id}` });
    const moves = reorder && group.id !== 'other' ? el('div', { class: 'group-actions' },
      button('↑', () => moveGroup(index, -1), { 'aria-label': `${t('上移')} ${groupName}`, disabled: index === 0 }),
      button('↓', () => moveGroup(index, 1), { 'aria-label': `${t('下移')} ${groupName}`, disabled: index === movable.length - 1 })) : null;
    const entries = group.children.filter(entry => !prefs.saved.includes(entry.id));
    return el('section', { id: `group-${group.id}`, class: 'catalog-section' },
      el('div', { class: 'group-heading' }, control, moves),
      el('div', { id: `body-${group.id}`, hidden: !open }, entries.length ? routeList(entries) : el('p', { class: 'muted' }, t('暂无数据'))));
  });
  const pinned = prefs.saved.map(getRoute).filter(Boolean);
  return [
    pinned.length ? el('section', { class: 'catalog-section' }, el('h2', { class: 'small-heading' }, t('置顶')), routeList(pinned, true)) : null,
    el('div', { class: 'catalog' }, groups),
  ];
}

function searchView() {
  if (!query.trim()) {
    return [el('p', { class: 'muted' }, t('请输入查询内容')), prefs.history.length ? el('div', { class: 'search-history' },
      ...prefs.history.map(item => el('div', { class: 'search-history-item' },
        button(item, () => { search.value = item; showSearch(); }),
        button('×', () => {
          setPref('history', prefs.history.filter(term => term !== item));
          renderMain();
        }, { class: 'icon-button', 'aria-label': t('删除') + ' ' + item }))),
      button(t('清除历史'), confirmClearHistory)) : null];
  }
  const entries = searchCatalog(query, locale);
  return entries.length ? [routeList(entries)] : [el('p', { class: 'empty', role: 'status' }, t('没有匹配的结果'))];
}

function confirmClearHistory() {
  const label = t('清除历史');
  const dialog = el('dialog', { class: 'lab-dialog', 'aria-label': label });
  const clear = button(t('清空'), () => {
    dialog.close();
    setPref('history', []);
    renderMain();
  });
  const cancel = button(t('取消'), () => dialog.close(), { autofocus: true });
  dialog.append(el('h2', {}, label), el('div', { class: 'lab-actions' }, clear, cancel));
  dialog.addEventListener('close', () => dialog.remove(), { once: true });
  root.append(dialog);
  dialog.showModal();
}

function changeSetting(key, value) {
  if (key === 'theme') {
    changeTheme(value);
    return;
  }
  setPref(key, value);
  if (key === 'language') changeLocale();
  if (key === 'showFloatingClock') updateFloatingControls();
  if (key === 'cellText') root.dataset.routeText = value;
}

function renderMain() {
  cleanup?.();
  cleanup = undefined;
  unmountRouteText?.();
  unmountRouteText = undefined;
  const current = readPage();
  root.dataset.routeText = prefs.cellText;
  if (current.page === 'settings') {
    const focused = document.activeElement?.dataset.settingControl;
    main.replaceChildren(...settingsView({
      t, prefs, locale: () => locale, expanded: settingsExpanded, backHref: settingsBackHref, onChange: changeSetting,
    }));
    if (focused) main.querySelector(`[data-setting-control="${CSS.escape(focused)}"]`)?.focus({ preventScroll: true });
    return;
  }
  const entry = getRoute(current.id);
  const title = el('h1', {}, heading(current));
  const back = ['home', 'search'].includes(current.page) ? null : el('a', { class: 'back-link', href: '#home' }, `‹ ${t('返回')}`);
  main.replaceChildren(...[back, el('div', { class: current.page === 'home' ? 'sr-only' : 'page-heading' }, title)].filter(Boolean));
  const content = el('div', { class: 'page-content' });
  main.append(content);
  switch (current.page) {
    case 'home': content.append(...catalogView().filter(Boolean)); break;
    case 'search': content.append(...searchView().filter(Boolean)); break;
    case 'recent': {
      const recent = prefs.recent.map(getRoute).filter(Boolean);
      content.append(recent.length ? routeList(recent, true) : el('p', { class: 'empty' }, t('暂无数据')));
      break;
    }
    case 'world-clock': cleanup = mountWorldClock(content, { t, locale: () => locale }); break;
    case 'user-info': content.append(userInfoView(t, locale)); break;
    case 'error-log': cleanup = mountErrorLog(content, { log: errorLog, t, locale }); break;
    case 'about': content.append(el('section', { class: 'lab-panel' }, el('img', { class: 'about-mark', src: asset('jobs.png'), alt: '' }), el('p', {}, 'Jobs JavaScript Demo'))); break;
    default: {
      if (!entry) { content.append(el('p', { class: 'empty' }, t('暂无数据'))); break; }
      const subtitle = routeSubtitle(entry, title.textContent);
      if (subtitle) content.append(el('p', { class: 'route-identity' }, subtitle));
      const lab = Object.hasOwn(allLabs, entry.id) ? allLabs[entry.id] : undefined;
      if (lab) cleanup = lab.mount(content, { t, el }, entry.id);
      else if (entry.children?.length) content.append(routeList(entry.children));
      else content.append(el('p', { class: 'empty' }, t('浏览器不能直接使用此原生实现。')));
    }
  }
  unmountRouteText = mountRouteText(content, prefs.cellText);
}

function showSplash() {
  const seconds = 5;
  const label = t('跳过');
  const image = el('img', { src: asset('splash.jpg'), alt: '' });
  const media = splashMedia(prefs.splashContent);
  const countdown = el('span', { 'aria-hidden': 'true' }, String(seconds));
  const skip = button(`${label} `, () => splash.close(), { class: 'splash-skip', 'aria-label': label });
  skip.append(countdown);
  splash.replaceChildren(...[image, media, skip].filter(Boolean));
  splash.showModal();
  if (media?.tagName === 'VIDEO') media.play().catch(() => {});
  updateFloatingControls();

  const deadline = performance.now() + seconds * 1000;
  const timer = window.setInterval(() => {
    const remaining = Math.ceil((deadline - performance.now()) / 1000);
    if (remaining <= 0) {
      splash.close();
      return;
    }
    countdown.textContent = String(remaining);
  }, 100);
  splash.addEventListener('close', () => {
    window.clearInterval(timer);
    if (media?.tagName === 'VIDEO') media.pause();
    media?.removeAttribute('src');
    if (media?.tagName === 'VIDEO') media.load();
    media?.remove();
  }, { once: true });
}

history.scrollRestoration = 'manual';
window.addEventListener('hashchange', onRoute);
window.addEventListener('popstate', onRoute);
window.addEventListener('languagechange', () => { if (prefs.language === 'system') changeLocale(); });
colorScheme.addEventListener('change', updatePalette);
for (const key of ['saved', 'recent']) {
  const canonical = [...new Set(prefs[key].map(id => getRoute(id)?.id ?? id))];
  if (canonical.length !== prefs[key].length || canonical.some((id, index) => id !== prefs[key][index])) setPref(key, canonical);
}
updatePalette();
onRoute();
if (readPage().page === 'home' && prefs.splash) showSplash();
