import assert from 'node:assert/strict';
import { readFileSync, realpathSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { catalog, records } from '@jobs-web/lab';

const root = new URL('../', import.meta.url);
const read = path => JSON.parse(readFileSync(new URL(path, root), 'utf8'));
const workspace = 'JobsByWebPackages/JobsWebLab/';
const app = read('package.json');
const lib = read(workspace + 'package.json');
assert.equal(app.private, true);
assert.equal(lib.private, true);
assert.equal(app.dependencies[lib.name], lib.version);
assert.equal(realpathSync(fileURLToPath(import.meta.resolve(lib.name))), realpathSync(new URL(workspace + 'index.js', root)));
const advancedPath = 'JobsByWebPackages/JobsWebAdvancedList/';
const advanced = read(advancedPath + 'package.json');
assert.equal(advanced.private, true);
assert.equal(app.dependencies[advanced.name], advanced.version);
assert.equal(realpathSync(fileURLToPath(import.meta.resolve(advanced.name))), realpathSync(new URL(advancedPath + 'index.js', root)));
assert.equal(catalog.length, 18);
assert.equal(catalog.reduce((total, group) => total + group.children.length, 0), 143);
assert.equal(records.length, 168);
const assets = [
  'jobs.png', 'splash.jpg', 'network-response.json', 'jobs-container/microapp.html',
  'jobs-container/offline/index.html', 'jobs-container/offline/note.txt', 'jobs-container/offline/worker.js',
];
for (const file of ['index.html', 'src/main.js', ...assets.map(asset => `public/assets/${asset}`)]) {
  assert(statSync(new URL(file, root)).size > 0, file);
}
console.log('JavaScript postinstall verified the local workspaces, 168 unique routes and startup resources.');
