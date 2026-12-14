import { getRoute } from '@jobs-web/lab';
import { button, el } from '../../dom.js';

const storagePrefix = 'jobs.javascript.storage.v1.';
const databaseName = 'jobs.javascript.indexeddb';
const storeName = 'people';
const nameIndex = 'name';
const normalizeName = name => name.trim().normalize('NFKC').toLowerCase();

function labeled(t, label, control) {
  return el('label', {}, t(label), control);
}

function mountWebStorage(host, { t }, id) {
  const local = id === 'LocalStorageDemo';
  const storageName = local ? 'localStorage' : 'sessionStorage';
  const key = el('input', { type: 'text', required: true, maxlength: 80, pattern: '.*\\S.*' });
  const value = el('textarea', { rows: 3, maxlength: 2000 });
  const entries = el('ul', { class: 'lab-records' });
  const status = el('p', { role: 'status' });

  function render(storage) {
    const items = Object.keys(storage).filter(key => key.startsWith(storagePrefix)).sort();
    entries.replaceChildren(...items.map(item => el('li', { class: 'lab-record' },
      button(item.slice(storagePrefix.length), () => {
        key.value = item.slice(storagePrefix.length);
        apply(read);
      }),
      el('span', {}, storage.getItem(item)))),
    ...(!items.length ? [el('li', { class: 'muted' }, t('没有记录'))] : []));
  }

  function read(storage, item) {
    const stored = storage.getItem(item);
    value.value = stored ?? '';
    status.textContent = t(stored === null ? '找不到此键' : '已读取');
  }

  function apply(action) {
    if (!key.value.trim()) {
      key.focus();
      key.reportValidity();
      return;
    }
    try {
      const storage = window[storageName];
      if (action(storage, storagePrefix + key.value.trim())) render(storage);
    } catch {
      status.textContent = t('存储操作失败');
    }
  }

  function synchronize(event) {
    try {
      const storage = window[storageName];
      if (!event || (event.storageArea === storage && (event.key === null || event.key.startsWith(storagePrefix)))) render(storage);
    } catch {
      status.textContent = t('存储操作失败');
    }
  }

  const form = el('form', { onSubmit: event => {
    event.preventDefault();
    apply((storage, item) => {
      storage.setItem(item, value.value);
      status.textContent = t('已写入');
      return true;
    });
  } }, labeled(t, '键', key), labeled(t, '值', value),
  el('div', { class: 'lab-actions' }, el('button', { type: 'submit', class: 'primary' }, t('写入')),
    button(t('读取'), () => apply(read)),
    button(t('删除'), () => apply((storage, item) => {
      if (storage.getItem(item) === null) {
        status.textContent = t('找不到此键');
        return;
      }
      storage.removeItem(item);
      value.value = '';
      status.textContent = t('已删除');
      return true;
    }))));

  host.append(el('section', { class: 'lab-panel' },
    el('p', { class: 'muted' }, t(getRoute(id).subtitle)), form, status, entries));
  window.addEventListener('storage', synchronize);
  synchronize();
  return () => window.removeEventListener('storage', synchronize);
}

function importLegacyRecords(store) {
  for (const route of getRoute('IndexedDBDemo').aliases) {
    let records;
    try {
      records = JSON.parse(window.localStorage.getItem(`jobs.javascript.db.v1.${route}`) ?? '[]');
    } catch {
      continue;
    }
    if (!Array.isArray(records)) continue;
    for (const record of records) {
      if (typeof record?.id !== 'string' || typeof record.name !== 'string' || !Number.isInteger(record.age)) continue;
      store.put({
        id: `${route}:${record.id}`,
        name: record.name,
        nameKey: normalizeName(record.name),
        age: record.age,
      });
    }
  }
}

function openDatabase(onBlocked) {
  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(databaseName, 1);
    request.onupgradeneeded = () => {
      const store = request.result.createObjectStore(storeName, { keyPath: 'id', autoIncrement: true });
      store.createIndex(nameIndex, 'nameKey');
      importLegacyRecords(store);
    };
    request.onblocked = onBlocked;
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
  });
}

function transact(database, mode, work) {
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(storeName, mode);
    transaction.oncomplete = () => resolve(result);
    transaction.onabort = () => reject(transaction.error);
    const result = work(transaction.objectStore(storeName));
  });
}

function findPeople(database, prefix) {
  return transact(database, 'readonly', store => {
    const people = [];
    const range = prefix ? IDBKeyRange.lowerBound(prefix) : null;
    const request = store.index(nameIndex).openCursor(range);
    request.onsuccess = () => {
      const cursor = request.result;
      if (!cursor || !cursor.key.startsWith(prefix)) return;
      people.push(cursor.value);
      cursor.continue();
    };
    return people;
  });
}

function mountIndexedDB(host, { t }) {
  const name = el('input', { type: 'text', required: true, maxlength: 80, pattern: '.*\\S.*' });
  const age = el('input', { type: 'number', required: true, min: 0, max: 150, step: 1 });
  const search = el('input', { type: 'search', onInput: refresh });
  const records = el('ul', { class: 'lab-records' });
  const status = el('p', { role: 'status' }, t('正在打开数据库'));
  const submit = el('button', { type: 'submit', class: 'primary', disabled: true }, t('新增记录'));
  const cancel = button(t('取消编辑'), clearEditor, { hidden: true });
  const form = el('form', { onSubmit: save }, labeled(t, '姓名', name), labeled(t, '年龄', age),
    el('div', { class: 'lab-actions' }, submit, cancel));
  let database;
  let disposed = false;
  let writing = false;
  let selected;
  let queryVersion = 0;

  function clearEditor() {
    if (writing) return;
    selected = undefined;
    form.reset();
    submit.textContent = t('新增记录');
    cancel.hidden = true;
  }

  function edit(person) {
    if (writing) return;
    selected = person.id;
    name.value = person.name;
    age.value = person.age;
    submit.textContent = t('保存记录');
    cancel.hidden = false;
    name.focus();
  }

  async function refresh() {
    if (!database || disposed || writing) return;
    const version = ++queryVersion;
    try {
      const people = await findPeople(database, normalizeName(search.value));
      if (disposed || version !== queryVersion) return;
      records.replaceChildren(...people.map(person => el('li', { class: 'lab-record' },
        el('strong', {}, person.name), el('span', {}, String(person.age)),
        el('div', { class: 'lab-actions' },
          button(t('编辑'), () => edit(person)),
          button(t('删除'), () => change(store => store.delete(person.id), '已删除', person.id === selected))))),
      ...(!people.length ? [el('li', { class: 'muted' }, t('没有记录'))] : []));
    } catch {
      if (!disposed && version === queryVersion) status.textContent = t('存储操作失败');
    }
  }

  async function change(work, successMessage, resetEditor) {
    if (!database || disposed || writing) return;
    writing = true;
    queryVersion += 1;
    submit.disabled = true;
    try {
      await transact(database, 'readwrite', work);
      if (!disposed) status.textContent = t(successMessage);
    } catch {
      if (!disposed) status.textContent = t('存储操作失败');
      resetEditor = false;
    } finally {
      writing = false;
      if (!disposed) {
        submit.disabled = !database;
        if (resetEditor) clearEditor();
        await refresh();
      }
    }
  }

  function save(event) {
    event.preventDefault();
    const person = { name: name.value.trim(), nameKey: normalizeName(name.value), age: age.valueAsNumber };
    if (!person.name || !Number.isInteger(person.age) || person.age < 0 || person.age > 150) return;
    change(store => {
      if (selected === undefined) store.add(person);
      else store.put({ ...person, id: selected });
    }, '已写入', true);
  }

  host.append(el('section', { class: 'lab-panel' },
    el('p', { class: 'muted' }, t(getRoute('IndexedDBDemo').subtitle)),
    form, labeled(t, '按姓名前缀查询', search), status, records));
  openDatabase(() => {
    if (!disposed) status.textContent = t('关闭占用数据库的其他标签页后重试。');
  }).then(connection => {
    if (disposed) {
      connection.close();
      return;
    }
    database = connection;
    connection.onversionchange = () => {
      connection.close();
      database = undefined;
      queryVersion += 1;
      submit.disabled = true;
      status.textContent = t('存储操作失败');
    };
    status.textContent = '';
    submit.disabled = false;
    return refresh();
  }).catch(() => {
    if (!disposed) status.textContent = t('存储操作失败');
  });

  return () => {
    disposed = true;
    database?.close();
  };
}

export const databaseLabs = {
  IndexedDBDemo: { mount: mountIndexedDB, status: 'supported' },
  LocalStorageDemo: { mount: mountWebStorage, status: 'supported' },
  SessionStorageDemo: { mount: mountWebStorage, status: 'supported' },
};
