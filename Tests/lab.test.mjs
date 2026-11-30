import assert from 'node:assert/strict';
import { test } from 'node:test';
import { activeLocale, catalog, createTimer, loadPreferences, orderedGroups, records, savePreferences, searchCatalog, summarizeText } from '@jobs-web/lab';
import { labs } from '../src/labs.js';
import { extendedLabs } from '../src/extended-labs.js';
import { containerLabs } from '../src/container-labs.js';

test('starts from the same Swift inventory and gives every mounted demo one owner', () => {
  assert.equal(catalog.length, 18);
  assert.equal(records.length, 168);
  const ids = new Set(records.map(route => route.id));
  assert.equal(ids.size, 168);
  const implemented = new Set();
  for (const group of [labs, extendedLabs, containerLabs]) {
    for (const [route, lab] of Object.entries(group)) {
      assert(ids.has(route), route);
      assert.equal(typeof lab.mount, 'function');
      assert(['supported', 'partial'].includes(lab.status));
      assert(!implemented.has(route), route);
      implemented.add(route);
    }
  }
});

test('ranks exact controller IDs first and searches both localized and source labels', () => {
  assert.equal(searchCatalog('jobscountdowndemovc', 'en')[0].id, 'JobsCountdownDemoVC');
  assert(searchCatalog('倒计时', 'en').some(route => route.id === 'JobsCountdownDemoVC'));
  assert(searchCatalog('database', 'en').some(route => route.id === 'FMDBDemoVC'));
  assert.deepEqual(searchCatalog('  ', 'en'), []);
});

test('normalizes browser language preferences and saves valid options', () => {
  const cache = new Map();
  const storage = { getItem: key => cache.get(key), setItem: (key, value) => cache.set(key, value) };
  assert.equal(activeLocale('system', ['nl-NL', 'zh-MO']), 'zh-Hant');
  assert.equal(activeLocale('system', ['fil-PH']), 'tl');
  assert.equal(activeLocale('system', ['nl-NL']), 'en');
  assert.equal(activeLocale('bo', ['en-US']), 'bo');
  const prefs = loadPreferences(storage);
  assert.equal(prefs.splash, true);
  assert.equal(prefs.theme, 'system');
  assert(savePreferences(storage, { ...prefs, theme: 'dark', splash: false, language: 'en', history: ['demo', 'demo', 3] }));
  assert.deepEqual(loadPreferences(storage).history, ['demo']);
  assert.equal(loadPreferences(storage).theme, 'dark');
  assert.equal(loadPreferences(storage).splash, false);
  assert.equal(loadPreferences(storage).language, 'en');
  assert(!savePreferences(undefined, prefs));
  assert.equal(loadPreferences(undefined).theme, 'system');
});

test('restores group order and keeps the last group at the bottom', () => {
  const group = orderedGroups(['other', 'database', 'missing', 'database']);
  assert.equal(group.length, 18);
  assert.equal(group[0].id, 'database');
  assert.equal(group.at(-1).id, 'other');
});

test('uses an absolute elapsed clock through start, pause, resume, completion and reset', () => {
  let clock = 1000;
  const timer = createTimer({ clock: () => clock });
  assert.equal(timer.start().milliseconds, 7000);
  clock += 2000;
  assert.equal(timer.pause().milliseconds, 5000);
  clock += 10000;
  assert.equal(timer.snapshot().milliseconds, 5000);
  timer.start();
  clock += 5000;
  assert.deepEqual(timer.snapshot(), { running: false, finished: true, milliseconds: 0 });
  assert.equal(timer.reset().milliseconds, 7000);
});

test('measures Unicode text and normalizes Windows line breaks', () => {
  assert.deepEqual(summarizeText('👋 Jobs\r\n功能'), { characters: 9, words: 3, lines: 2 });
  assert.deepEqual(summarizeText(''), { characters: 0, words: 0, lines: 0 });
});
