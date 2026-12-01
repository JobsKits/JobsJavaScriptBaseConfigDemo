import catalog from './catalog.json' with { type: 'json' };
import catalogMessages from './catalog-localizations.json' with { type: 'json' };
import shellMessages from './translations.json' with { type: 'json' };
import databaseMessages from './database-localizations.json' with { type: 'json' };
import webMessages from './web-localizations.json' with { type: 'json' };
import settingsMessages from './settings-localizations.json' with { type: 'json' };

export { catalog };

export const languages = [
  ['system', '🌐', '跟随系统'], ['zh-Hans', '🇨🇳', '简体中文'], ['zh-Hant', '🇨🇳', '繁體中文'],
  ['bo', '🇨🇳', 'བོད་ཡིག'], ['en', '🇺🇸', 'English'], ['ja', '🇯🇵', '日本語'],
  ['fr', '🇫🇷', 'Français'], ['es', '🇪🇸', 'Español'], ['de', '🇩🇪', 'Deutsch'],
  ['ru', '🇷🇺', 'Русский'], ['ko', '🇰🇷', '한국어'], ['tl', '🇵🇭', 'Tagalog'],
];

export const themes = [['system', '跟随系统'], ['light', '白天'], ['dark', '黑夜']];
export const splashContents = [
  ['localImage', '本地图片'], ['localGif', '本地 GIF'], ['remoteImage', '远程图片'],
  ['localVideo', '本地视频'], ['remoteVideo', '远程视频'],
];
export const cellTextStyles = [
  ['normal', '一般模式'], ['truncate', '省略号模式'], ['shrink', '缩小字体模式'],
  ['continuous', '连续跑马灯'], ['pingPong', '左右来回滚动'],
];
const languageIDs = new Set(languages.slice(1).map(([id]) => id));
const defaults = {
  theme: 'system', language: 'system', splash: true, showFloatingClock: true,
  returnToTop: true, drawerMode: 'following', appEntry: 'demo', deinitTips: true,
  collapseOnDemoReturn: true, splashContent: 'localImage', cellText: 'continuous',
  order: [], saved: [], recent: [], history: [],
};
const storageKey = 'jobs.javascript.demo.preferences.v1';

export function loadPreferences(storage) {
  try {
    const input = JSON.parse(storage.getItem(storageKey));
    const prefs = { ...defaults };
    if (themes.some(([id]) => id === input?.theme)) prefs.theme = input.theme;
    if (input?.language === 'system' || languageIDs.has(input?.language)) prefs.language = input.language;
    for (const key of ['splash', 'showFloatingClock', 'returnToTop', 'deinitTips', 'collapseOnDemoReturn']) {
      if (typeof input?.[key] === 'boolean') prefs[key] = input[key];
    }
    if (['following', 'fixed'].includes(input?.drawerMode)) prefs.drawerMode = input.drawerMode;
    if (['demo', 'tabs'].includes(input?.appEntry)) prefs.appEntry = input.appEntry;
    if (splashContents.some(([id]) => id === input?.splashContent)) prefs.splashContent = input.splashContent;
    if (cellTextStyles.some(([id]) => id === input?.cellText)) prefs.cellText = input.cellText;
    for (const key of ['order', 'saved', 'recent', 'history']) {
      if (Array.isArray(input?.[key])) {
        prefs[key] = [...new Set(input[key].filter(value => typeof value === 'string' && value.length <= 300))].slice(0, 50);
      }
    }
    return prefs;
  } catch {
    return { ...defaults };
  }
}

export function savePreferences(storage, values) {
  try {
    storage.setItem(storageKey, JSON.stringify(values));
    return true;
  } catch {
    return false;
  }
}

export function activeLocale(choice, preferred) {
  if (languageIDs.has(choice)) return choice;
  for (const rawTag of preferred) {
    const tag = rawTag.toLowerCase().replaceAll('_', '-');
    const code = tag.split('-')[0];
    if (code === 'zh') return /(?:^|-)(?:hant|tw|hk|mo)(?:-|$)/.test(tag) ? 'zh-Hant' : 'zh-Hans';
    if (code === 'fil') return 'tl';
    if (languageIDs.has(code)) return code;
  }
  return 'en';
}

const webEnglish = {
  '搜索 Demo': 'Search demos', '功能实验室': 'Feature Lab', '源码待移植': 'Needs a web implementation',
  '已接入': 'Available', '部分实现': 'Partial', '关闭菜单': 'Close menu', '打开菜单': 'Open menu',
  '目录分组': 'Demo groups', '目录': 'Catalog', '筛选结果': 'Search results', '全量目录': 'All demos',
  '没有匹配的结果': 'No matching demos', '从目录中选择要试用的 Demo。': 'Choose a demo from the catalog.',
  '浏览器不能直接使用此原生实现。': 'This native demo still needs a browser implementation.',
  '清除历史': 'Clear history', '当前模式': 'Current mode', '启动时显示开屏': 'Show splash on launch',
  '开始倒计时': 'Start countdown', '倒计时结束': 'Countdown ended', '暂停倒计时': 'Pause countdown',
  '继续倒计时': 'Resume countdown', '实验样例': 'Sample data', '清除置顶': 'Unpin', '置顶': 'Pin',
  '简体中文': 'Simplified Chinese', '设置保存失败': 'Could not save settings',
  '键盘导航': 'Keyboard navigation', '上移': 'Move up', '下移': 'Move down', '排序分组': 'Reorder groups',
  '恢复默认顺序': 'Reset group order', '下载响应': 'Download response', '正在请求': 'Requesting',
  '页面关闭后停止请求。': 'Requests stop when you leave this page.', '请求已取消': 'Request canceled',
  '名称': 'Name', '备注': 'Notes', '查询记录': 'Filter records', '编号': 'ID', '保存记录': 'Save record',
  '年龄': 'Age', '输入姓名': 'Enter name', '输入年龄': 'Enter age', '编辑': 'Edit', '删除': 'Delete', '关于': 'About',
  '读取失败': 'Could not load records', '写入本地存储失败': 'Could not write to browser storage',
  '发送请求': 'Send request', '请求完成': 'Request complete', '请求方法': 'Request method',
  '使用应用自带 HTTP 样例响应，方法选择用于演示。': 'Responses use the built-in HTTP fixture. Method selection is for demonstration.',
  '请输入不同的非负整数，范围相差不超过 600 秒。': 'Enter different non-negative integers no more than 600 seconds apart.',
  '起始秒数': 'Start seconds', '结束秒数': 'End seconds',
  '新增记录': 'Add record', '已保存记录': 'Saved records', '没有记录': 'No records', '取消编辑': 'Cancel edit',
  '清除全部记录': 'Delete all records', '删除全部记录？': 'Delete all records?',
  '预置文本': 'Sample text', '文本输入': 'Text input', '字符': 'Characters', '词': 'Words', '行': 'Lines',
  '重置': 'Reset', '停止': 'Stop', '开始': 'Start', '继续': 'Resume', '暂停': 'Pause', '清空': 'Clear',
  '请输入查询内容': 'Enter a title, group, or Swift ID', '复制': 'Copy', '取消': 'Cancel',
};

const preferenceLabels = {
  'zh-Hans': ['主题', '语言'], 'zh-Hant': ['主題', '語言'], bo: ['བརྗོད་གཞི།', 'སྐད་ཡིག'],
  en: ['Theme', 'Language'], ja: ['テーマ', '言語'], fr: ['Thème', 'Langue'], es: ['Tema', 'Idioma'],
  de: ['Design', 'Sprache'], ru: ['Тема', 'Язык'], ko: ['테마', '언어'], tl: ['Tema', 'Wika'],
};

export function translate(locale, key) {
  if (key === '主题' || key === '语言') return preferenceLabels[locale]?.[key === '主题' ? 0 : 1] ?? key;
  return settingsMessages[locale]?.[key] ?? webMessages[locale]?.[key] ?? databaseMessages[locale]?.[key] ?? (locale === 'en' ? webEnglish[key] : undefined)
    ?? shellMessages[locale]?.[key] ?? catalogMessages[locale]?.[key] ?? key;
}

export const records = [];
const byID = new Map();
const byAlias = new Map();
function indexEntry(entry, group) {
  if (byID.has(entry.id)) throw new Error(`Duplicate route ${entry.id}`);
  const record = { ...entry, group };
  byID.set(entry.id, record);
  for (const alias of entry.aliases ?? []) byAlias.set(alias, record);
  records.push(record);
  for (const child of entry.children ?? []) indexEntry(child, group);
}
for (const group of catalog) for (const entry of group.children) indexEntry(entry, group);

export const getRoute = id => byID.get(id) ?? byAlias.get(id);
const normalize = value => value.normalize('NFKC').toLowerCase().trim();

export function searchCatalog(query, locale) {
  const normalized = normalize(query);
  if (!normalized) return [];
  const words = normalized.split(/\s+/u);
  const matches = [];
  for (const entry of records) {
    const id = normalize(entry.id);
    const title = normalize(translate(locale, entry.title));
    const text = normalize([id, entry.swiftType, title, entry.title, translate(locale, entry.group.title), entry.group.title, entry.subtitle, entry.section].filter(Boolean).join(' '));
    if (!words.every(word => text.includes(word))) continue;
    const priority = id === normalized ? 0 : title === normalized ? 1 : id.startsWith(normalized) || title.startsWith(normalized) ? 2 : 3;
    matches.push({ entry, priority });
  }
  return matches.sort((first, second) => first.priority - second.priority).map(match => match.entry);
}

export function orderedGroups(order) {
  const valid = new Map(catalog.filter(group => group.id !== 'other').map(group => [group.id, group]));
  const matched = [];
  for (const id of order) {
    if (!valid.has(id)) continue;
    matched.push(valid.get(id));
    valid.delete(id);
  }
  const other = catalog.find(group => group.id === 'other');
  return [...matched, ...valid.values(), ...(other ? [other] : [])];
}

export function createTimer({ duration = 7000, reverse = true, clock = () => performance.now() } = {}) {
  let elapsed = 0;
  let started;
  const current = () => elapsed + (started === undefined ? 0 : Math.max(0, clock() - started));
  function snapshot() {
    const progress = current();
    if (reverse && progress >= duration) {
      elapsed = duration;
      started = undefined;
    }
    return {
      running: started !== undefined,
      finished: reverse && progress >= duration,
      milliseconds: reverse ? Math.max(0, duration - progress) : progress,
    };
  }
  return {
    snapshot,
    start() {
      const value = snapshot();
      if (value.finished) elapsed = 0;
      if (started === undefined) started = clock();
      return snapshot();
    },
    pause() {
      elapsed = current();
      started = undefined;
      return snapshot();
    },
    reset() {
      elapsed = 0;
      started = undefined;
      return snapshot();
    },
  };
}

export function summarizeText(value) {
  const text = value.replace(/\r\n?/gu, '\n');
  return {
    characters: Array.from(text).length,
    words: text.trim() ? text.trim().split(/\s+/u).length : 0,
    lines: text ? text.split('\n').length : 0,
  };
}
