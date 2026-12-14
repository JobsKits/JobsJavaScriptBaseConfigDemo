import assert from 'node:assert/strict';
import { readFileSync, realpathSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { catalog, records } from '@jobs-web/lab';
import { allLabs } from '../../src/demo-labs.js';

const root = new URL('../../', import.meta.url);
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
const mediaGridPath = 'JobsByWebPackages/JobsWebMediaGrid/';
const mediaGrid = read(mediaGridPath + 'package.json');
assert.equal(mediaGrid.private, true);
assert.equal(app.dependencies[mediaGrid.name], mediaGrid.version);
assert.equal(realpathSync(fileURLToPath(import.meta.resolve(mediaGrid.name))), realpathSync(new URL(mediaGridPath + 'index.js', root)));
assert(catalog.length > 0 && catalog.every(group => group.children.length > 0));
assert.deepEqual(records.map(route => route.id).sort(), Object.keys(allLabs).sort());
const assets = [
  'jobs.png', 'splash.jpg', 'splash.gif', 'splash.mp4', 'home-fuse.wav', 'network-response.json', 'jobs-container/microapp.html',
  'jobs-container/offline/index.html', 'jobs-container/offline/note.txt', 'jobs-container/offline/worker.js',
];
for (const file of ['index.html', 'src/main.js', ...assets.map(asset => `public/assets/${asset}`)]) {
  assert(statSync(new URL(file, root)).size > 0, file);
}
console.log(`JavaScript postinstall verified the local workspaces, ${records.length} runnable routes and startup resources.`);
