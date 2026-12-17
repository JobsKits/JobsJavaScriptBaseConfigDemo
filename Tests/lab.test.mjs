import assert from 'node:assert/strict';
import { test } from 'node:test';
import { activeLocale, catalog, createTimer, getRoute, loadPreferences, orderedGroups, records, savePreferences, searchCatalog, summarizeText } from '@jobs-web/lab';
import { allLabs } from '../src/demo-labs.js';
import { worldClockEntries } from '../src/world-clock.js';

test('exposes only working Web labs and identifies labs that need a particular host', () => {
  assert.deepEqual(records.map(route => route.id).sort(), Object.keys(allLabs).sort());
  for (const lab of Object.values(allLabs)) {
    assert.equal(typeof lab.mount, 'function');
    assert(['supported', 'partial', 'native-host', 'browser-only'].includes(lab.status));
  }
  assert.equal(allLabs.NativeSDKBridgeDemo.status, 'native-host');
  assert.equal(allLabs.JobsPWADemoVC.status, 'browser-only');
});

test('uses JavaScript storage titles and resolves legacy bookmarks to the actual equivalents', () => {
  const database = catalog.find(group => group.id === 'database');
  assert.deepEqual(database.children.map(entry => entry.title), ['IndexedDB', 'localStorage', 'sessionStorage', 'JobsMobileDB']);
  assert.equal(allLabs.JobsMobileDBDemo.status, 'browser-only');
  assert.equal(getRoute('FMDBDemoVC').id, 'IndexedDBDemo');
  assert.equal(getRoute('YTKNetworkDemoVC.CONNECT').id, 'JobsNetworkingDemoVC');
  assert.equal(getRoute('JobsARKitDemoVC'), undefined);
  assert.deepEqual(searchCatalog('FMDB', 'en'), []);
});

test('ranks exact controller IDs first and searches both localized and source labels', () => {
  assert.equal(searchCatalog('jobscountdowndemovc', 'en')[0].id, 'JobsCountdownDemoVC');
  assert(searchCatalog('倒计时', 'en').some(route => route.id === 'JobsCountdownDemoVC'));
  assert(searchCatalog('database', 'en').some(route => route.id === 'IndexedDBDemo'));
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
  assert.equal(prefs.showFloatingClock, true);
  assert.equal(prefs.theme, 'system');
  assert(savePreferences(storage, { ...prefs, theme: 'dark', splash: false, showFloatingClock: false, language: 'en', history: ['demo', 'demo', 3] }));
  assert.deepEqual(loadPreferences(storage).history, ['demo']);
  assert.equal(loadPreferences(storage).theme, 'dark');
  assert.equal(loadPreferences(storage).splash, false);
  assert.equal(loadPreferences(storage).showFloatingClock, false);
  assert.equal(loadPreferences(storage).language, 'en');
  assert(!savePreferences(undefined, prefs));
  assert.equal(loadPreferences(undefined).theme, 'system');
});

test('restores group order and keeps the last group at the bottom', () => {
  const group = orderedGroups(['other', 'database', 'missing', 'database']);
  assert.equal(group.length, catalog.length);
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

test('selects one world-clock zone per effective UTC offset and accounts for DST', () => {
  const winter = worldClockEntries(new Date('2025-01-15T12:00:00Z'));
  const summer = worldClockEntries(new Date('2025-07-15T12:00:00Z'));
  assert.equal(new Set(winter.map(entry => entry.offset)).size, winter.length);
  assert.equal(winter.find(entry => entry.zone === 'Europe/Paris').offset, 60);
  assert.equal(summer.find(entry => entry.zone === 'Europe/Paris').offset, 120);
  assert.equal(winter.find(entry => entry.zone === 'America/New_York').offset, -300);
  assert.equal(summer.find(entry => entry.zone === 'America/New_York').offset, -240);
  assert(winter.some(entry => entry.offset === 330) && winter.some(entry => entry.offset === 345));
});

test('measures Unicode text and normalizes Windows line breaks', () => {
  assert.deepEqual(summarizeText('👋 Jobs\r\n功能'), { characters: 9, words: 3, lines: 2 });
  assert.deepEqual(summarizeText(''), { characters: 0, words: 0, lines: 0 });
});

test('JobsMobileDB ships its worker and compiled database ABI', async () => {
  const root = new URL('./Assets/', import.meta.resolve('@jobs/mobile-db'));
  const { openDatabase, loadDemo } = await import('@jobs/mobile-db');
  assert.equal(typeof openDatabase, 'function');
  assert.equal(typeof loadDemo, 'function');
  const { readFile } = await import('node:fs/promises');
  const demo = await import(new URL('Demo.mjs', root));
  assert.equal(typeof demo.mount, 'function');
  assert.equal(typeof demo.runDemo, 'function');
  for (const file of ['Worker.mjs', 'Mobile.mjs']) {
    assert.ok((await readFile(new URL(file, root))).length > 0, file);
  }
  const wasm = new WebAssembly.Module(await readFile(new URL('Mobile.wasm', root)));
  const names = WebAssembly.Module.exports(wasm).map(item => item.name);
  for (const symbol of ['mount_db', 'call_db', 'release_db']) assert.ok(names.includes(symbol), symbol);
});
