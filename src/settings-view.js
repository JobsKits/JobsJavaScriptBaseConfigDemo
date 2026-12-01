import { cellTextStyles, languages, splashContents, themes } from '@jobs-web/lab';
import { button, el } from './dom.js';

const general = [
  ['splash', [[true, '下次开屏：开'], [false, '下次开屏：关']]],
  ['returnToTop', [[true, '返回：回顶部并刷新'], [false, '返回：保持原样']]],
  ['showFloatingClock', [[true, '悬浮时间：开'], [false, '悬浮时间：关']]],
  ['theme', themes.map(([value, label]) => [value, `主题切换：${label}`])],
  ['drawerMode', [['following', '侧滑菜单：内容跟随'], ['fixed', '侧滑菜单：内容固定']]],
  ['appEntry', [['demo', '启动入口：Demo 列表'], ['tabs', '启动入口：TabBar']]],
  ['deinitTips', [[true, '销毁提示：开'], [false, '销毁提示：关']]],
];

export function formatSetting(t, key, value) {
  return t(key).replace('%@', () => value);
}

export function settingsView({ t, prefs, locale, expanded, backHref, onChange }) {
  const navigation = el('div', { class: 'settings-nav' }, el('div', { class: 'settings-nav-bar' },
    el('a', { class: 'settings-back', href: backHref },
      el('span', { class: 'settings-chevron', 'aria-hidden': 'true' }), t('返回')),
    el('h1', {}, t('设置')),
  ));

  const rows = general.map(([key, options]) => {
    const selectedIndex = () => options.findIndex(([value]) => value === prefs[key]);
    const currentTitle = () => t(options[selectedIndex()][1]);
    const label = el('span', {}, currentTitle());
    const arrow = key === 'theme' ? null : el('span', { class: 'settings-chevron', 'aria-hidden': 'true' });
    return button([label, arrow], () => {
      const index = (selectedIndex() + 1) % options.length;
      onChange(key, options[index][0]);
      label.textContent = currentTitle();
    }, { class: 'settings-row', 'data-setting-control': key });
  });

  const collapseLabel = t('返回首页时收缩分组');
  const collapse = el('input', {
    type: 'checkbox', role: 'switch', class: 'settings-switch-input', checked: prefs.collapseOnDemoReturn,
    'data-setting-control': 'collapseOnDemoReturn',
    onChange: event => onChange('collapseOnDemoReturn', event.currentTarget.checked),
  });
  rows.push(el('label', { class: 'settings-row settings-switch' },
    el('span', {}, collapseLabel), collapse, el('span', { class: 'settings-switch-track', 'aria-hidden': 'true' }),
  ));

  function choices(key, format, options, choiceName, active = () => prefs[key]) {
    const currentTitle = () => formatSetting(t, format, choiceName(options.find(([id]) => id === active())));
    const label = el('span', {}, currentTitle());
    const optionsList = el('fieldset', { class: 'settings-choices' }, el('legend', { class: 'sr-only' }, currentTitle()));
    for (const option of options) {
      const [id] = option;
      const input = el('input', {
        type: 'radio', name: key, value: id, checked: prefs[key] === id,
        class: 'settings-choice-input', 'data-setting-control': `${key}-${id}`,
        onChange: () => {
          onChange(key, id);
          label.textContent = currentTitle();
          optionsList.firstElementChild.textContent = currentTitle();
        },
      });
      optionsList.append(el('label', { class: 'settings-row settings-choice' },
        input,
        el('span', {}, key === 'language' ? el('span', { class: 'settings-flag', 'aria-hidden': 'true' }, option[1]) : null, choiceName(option)),
        el('span', { class: 'settings-check', 'aria-hidden': 'true' }, '✓'),
      ));
    }

    return el('details', { class: 'settings-card', open: expanded.has(key), onToggle: event => {
      if (event.currentTarget.open) expanded.add(key);
      else expanded.delete(key);
    } }, el('summary', { class: 'settings-row', 'data-setting-control': key },
      label, el('span', { class: 'settings-expansion', 'aria-hidden': 'true' },
        el('span', { class: 'settings-expand-label' }, t('展开')),
        el('span', { class: 'settings-collapse-label' }, t('收起')),
      )), optionsList);
  }

  return [
    navigation,
    el('div', { class: 'settings-body' },
      el('section', { class: 'settings-card', 'aria-label': t('设置') }, rows),
      choices('splashContent', '开屏内容：%@', splashContents, option => t(option[1])),
      choices('language', '应用语言：%@', languages, option => option[0] === 'system' ? t(option[2]) : option[2],
        () => prefs.language === 'system' ? locale() : prefs.language),
      choices('cellText', '列表主/副标题：%@', cellTextStyles, option => t(option[1])),
    ),
  ];
}

