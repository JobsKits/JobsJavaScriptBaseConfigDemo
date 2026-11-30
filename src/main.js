import { activeLocale, catalog, getRoute, languages, loadPreferences, orderedGroups, savePreferences, searchCatalog, themes, translate } from '@jobs-web/lab';
import { asset, button, el } from './dom.js';
import { labs } from './labs.js';
import { extendedLabs } from './extended-labs.js';
import { containerLabs } from './container-labs.js';
import { mountMessageList } from './message-list.js';
import './style.css';

const allLabs = { ...containerLabs, ...extendedLabs, ...labs, MessageListDemoVC: { mount: mountMessageList } };
let storage;
try { storage = window.localStorage; } catch { storage = undefined; }
const prefs = loadPreferences(storage);
const colorScheme = window.matchMedia('(prefers-color-scheme: dark)');
let locale = activeLocale(prefs.language, navigator.languages);
const t = text => translate(locale, text);
const expanded = new Set([catalog[0].id]);
let query = '';
let cleanup;
let lastPage = '';
let reorder = false;
let splashTimer;

const root = document.querySelector('#app');
const routeAnchor = (id, label, options) => el('a', { href: `#demo/${encodeURIComponent(id)}`, ...options }, label);
const renderPreferenceStatus = el('div', { class: 'sr-only', role: 'status' });
const brand = el('a', { class: 'brand', href: '#home' }, el('img', { class: 'brand-icon', src: asset('jobs.png'), alt: '' }), el('span', {}, 'Jobs'));
const openMenu = button('☰', () => drawer.showModal(), { class: 'icon-button menu-trigger', 'aria-label': t('打开菜单') });
const search = el('input', { class: 'search-input', type: 'search', autocomplete: 'off', placeholder: t('搜索 Demo'), 'aria-label': t('搜索 Demo') });
const searchBox = el('form', { class: 'search-box', role: 'search', onSubmit: event => {
  event.preventDefault();
  showSearch();
} }, el('span', { class: 'search-deco', 'aria-hidden': 'true' }, '⌕'), search);
const preferences = el('div', { class: 'preferences' });
const header = el('header', { class: 'app-header' }, openMenu, brand, searchBox, preferences);
const aside = el('aside', { class: 'sidebar' });
const main = el('main', { id: 'main', class: 'main', tabindex: '-1' });
const drawer = el('dialog', { class: 'drawer', 'aria-labelledby': 'drawer-title' });
const splash = el('dialog', { class: 'splash', 'aria-label': 'Jobs' });
root.append(header, el('div', { class: 'workspace' }, aside, main), renderPreferenceStatus, drawer, splash);

function readPage() {
  const hash = location.hash.slice(1);
  if (hash.startsWith('demo/')) {
    try { return { page: 'demo', id: decodeURIComponent(hash.slice(5)) }; } catch { return { page: 'missing' }; }
  }
  return { page: ['search', 'recent', 'settings', 'about'].includes(hash) ? hash : 'home' };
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
  renderTop();
  if (readPage().page === 'settings') renderMain();
}

function changeLocale() {
  const next = activeLocale(prefs.language, navigator.languages);
  if (next === locale) return;
  locale = next;
  renderTop();
  renderSidebar();
  if (readPage().page === 'demo') {
    main.querySelector('h1').textContent = heading(readPage());
  } else {
    renderMain();
  }
}

function renderTop() {
  document.documentElement.lang = locale;
  document.title = `Jobs ${t('功能实验室')}`;
  openMenu.setAttribute('aria-label', t('打开菜单'));
  search.setAttribute('aria-label', t('搜索 Demo'));
  search.placeholder = t('搜索 Demo');
  const page = readPage().page;
  preferences.hidden = page === 'settings';
  preferences.replaceChildren(
    select(t('主题'), prefs.theme, themes.map(([id, name]) => [id, t(name)]), changeTheme),
    select(t('语言'), prefs.language, languages.map(([id, flag, name]) => [id, `${flag} ${id === 'system' ? t(name) : name}`]), value => {
      setPref('language', value);
      changeLocale();
    }),
  );
  drawer.replaceChildren(
    el('div', { class: 'drawer-header' }, el('h2', { id: 'drawer-title' }, t('目录')), button('×', () => drawer.close(), { class: 'icon-button', 'aria-label': t('关闭菜单') })),
    ...navigation().map(([page, title]) => el('a', { href: `#${page}`, onClick: () => drawer.close() }, t(title))),
  );
}

function navigation() {
  return [['home', '全量目录'], ['recent', '最近浏览'], ['settings', '设置'], ['about', '关于']];
}

function renderSidebar() {
  const current = readPage();
  const links = navigation().map(([page, title]) => el('a', { href: `#${page}`, 'aria-current': current.page === page ? 'page' : undefined }, t(title)));
  const groups = orderedGroups(prefs.order).map((group, position) => button(t(group.title), () => openGroup(group.id), { 'data-position': String(position + 1) }));
  aside.replaceChildren(el('nav', { class: 'nav-links', 'aria-label': t('目录') }, links),
    el('nav', { class: 'group-links', 'aria-label': t('目录分组') }, el('h2', {}, t('目录分组')), groups));
}

function openGroup(id) {
  expanded.add(id);
  if (readPage().page !== 'home') navigate('home');
  else renderMain();
  document.getElementById(`group-${id}`)?.scrollIntoView({ block: 'start' });
}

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

search.addEventListener('input', showSearch);
search.addEventListener('keydown', event => {
  if (event.key === 'Escape' && readPage().page === 'search') {
    query = '';
    search.value = '';
    navigate('home');
  }
});

function heading({ page, id }) {
  return t({ home: '功能实验室', search: '筛选结果', recent: '最近浏览', settings: '设置', about: '关于', missing: '暂无数据' }[page] ?? getRoute(id)?.title ?? '暂无数据');
}

function onRoute() {
  const next = readPage();
  const routeKey = next.id ?? next.page;
  if (lastPage === routeKey) return;
  if (next.page === 'demo') {
    if (lastPage === 'search' && query.trim()) {
      const text = query.trim();
      setPref('history', [text, ...prefs.history.filter(value => value !== text)].slice(0, 16));
    }
    if (getRoute(next.id)) setPref('recent', [next.id, ...prefs.recent.filter(id => id !== next.id)].slice(0, 20));
  }
  lastPage = routeKey;
  renderTop();
  renderSidebar();
  renderMain();
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (next.page !== 'search' && !splash.open) main.focus({ preventScroll: true });
}

function routeRow(entry, showGroup = false) {
  const isPinned = prefs.saved.includes(entry.id);
  return el('li', { class: 'route-row' },
    routeAnchor(entry.id, [
      el('span', { class: 'route-title' }, t(entry.title)),
      el('span', { class: 'route-subtitle' }, showGroup ? `${t(entry.group.title)} · ${entry.id}` : entry.id),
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
  renderSidebar();
  renderMain();
}

function catalogView() {
  const allGroups = orderedGroups(prefs.order);
  const movable = allGroups.filter(group => group.id !== 'other');
  const groups = allGroups.map((group, index) => {
    const open = expanded.has(group.id);
    const groupName = t(group.title);
    const control = button(groupName, () => {
      if (open) expanded.delete(group.id);
      else expanded.add(group.id);
      renderMain();
      document.getElementById(`toggle-${group.id}`)?.focus({ preventScroll: true });
    }, { id: `toggle-${group.id}`, class: 'group-toggle', 'aria-expanded': String(open), 'aria-controls': `body-${group.id}` });
    control.prepend(el('span', { class: 'group-number', 'aria-hidden': 'true' }, String(index + 1)));
    control.append(el('span', { class: 'group-arrow', 'aria-hidden': 'true' }, open ? '−' : '+'));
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
    el('div', { class: 'catalog-toolbar' }, button(t(reorder ? '完成' : '排序分组'), () => { reorder = !reorder; renderMain(); }),
      reorder && prefs.order.length ? button(t('恢复默认顺序'), () => { setPref('order', []); renderSidebar(); renderMain(); }) : null),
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

function settingsView() {
  const checkbox = el('input', { type: 'checkbox', checked: prefs.splash, onChange: event => setPref('splash', event.currentTarget.checked) });
  const mode = themes.find(([id]) => id === prefs.theme);
  return [el('section', { class: 'lab-panel settings-panel' },
    button(`${t('主题')} / ${t(mode[1])}`, () => changeTheme(themes[(themes.indexOf(mode) + 1) % themes.length][0]), { class: 'settings-theme' }),
    select(t('语言'), prefs.language, languages.map(([id, flag, name]) => [id, `${flag} ${id === 'system' ? t(name) : name}`]), value => {
      setPref('language', value);
      changeLocale();
    }),
    el('label', { class: 'checkbox-control' }, checkbox, t('启动时显示开屏')),
  )];
}

function renderMain() {
  cleanup?.();
  cleanup = undefined;
  const current = readPage();
  const entry = getRoute(current.id);
  const title = el('h1', {}, heading(current));
  const back = current.page === 'home' ? null : el('a', { class: 'back-link', href: '#home' }, `‹ ${t('返回')}`);
  main.replaceChildren(...[back, el('div', { class: 'page-heading' }, title)].filter(Boolean));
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
    case 'settings': content.append(...settingsView()); break;
    case 'about': content.append(el('section', { class: 'lab-panel' }, el('img', { class: 'about-mark', src: asset('jobs.png'), alt: '' }), el('p', {}, 'Jobs JavaScript Demo'))); break;
    default: {
      if (!entry) { content.append(el('p', { class: 'empty' }, t('暂无数据'))); break; }
      if (entry.id !== 'MessageListDemoVC') content.append(el('p', { class: 'route-identity' }, entry.id));
      const lab = Object.hasOwn(allLabs, entry.id) ? allLabs[entry.id] : undefined;
      if (lab) cleanup = lab.mount(content, { t, el }, entry.id);
      else if (entry.children?.length) content.append(routeList(entry.children));
      else content.append(el('p', { class: 'empty' }, t('浏览器不能直接使用此原生实现。')));
    }
  }
}

function showSplash() {
  const image = el('img', { src: asset('splash.jpg'), alt: '' });
  splash.replaceChildren(image, button(t('跳过'), () => splash.close(), { class: 'splash-skip' }));
  splash.addEventListener('close', () => clearTimeout(splashTimer), { once: true });
  splash.showModal();
  splashTimer = window.setTimeout(() => { if (splash.open) splash.close(); }, 5000);
}

window.addEventListener('hashchange', onRoute);
window.addEventListener('popstate', onRoute);
window.addEventListener('languagechange', () => { if (prefs.language === 'system') changeLocale(); });
colorScheme.addEventListener('change', updatePalette);
updatePalette();
onRoute();
if (readPage().page === 'home' && prefs.splash) showSplash();
