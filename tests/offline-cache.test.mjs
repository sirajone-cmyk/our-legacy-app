import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '../apps/web');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'dist/offline-assets.json'), 'utf8'));
const source = fs.readFileSync(path.join(root, 'public/sw.js'), 'utf8');

test('the offline manifest covers every generated screen chunk and stylesheet', () => {
  const assets = fs.readdirSync(path.join(root, 'dist/assets')).filter(name => /\.(js|css)$/.test(name));
  assert.deepEqual([...manifest].sort(), assets.map(name => `/assets/${name}`).sort());
  for (const screen of ['ReaderScreen-', 'GuideScreen-', 'BookDetail-', 'LibraryHome-', 'readerContent-', 'lessonEnrichmentData-']) {
    assert.ok(manifest.some(name => name.includes(screen)), screen);
  }
  assert.ok(assets.filter(name => name.endsWith('.js')).every(name => fs.statSync(path.join(root, 'dist/assets', name)).size < 500_000));
});

async function install(manifestAvailable) {
  const handlers = {};
  let cached = [];
  let activated = false;
  let pending;
  vm.runInNewContext(source, {
    self: { addEventListener: (name, callback) => { handlers[name] = callback; }, skipWaiting: () => { activated = true; } },
    caches: { open: async () => ({ addAll: async urls => { cached = urls; } }) },
    fetch: async url => { assert.equal(url, '/offline-assets.json'); return { ok: manifestAvailable, json: async () => manifest }; },
  });
  handlers.install({ waitUntil: promise => { pending = promise; } });
  return { done: pending, getCached: () => cached, didActivate: () => activated };
}

test('installation caches every screen without replacing an open session', async () => {
  const run = await install(true);
  await run.done;
  assert.deepEqual(Array.from(run.getCached()), ['/', '/index.html', ...manifest]);
  assert.equal(run.didActivate(), false);
});

test('an incomplete offline manifest does not activate an incomplete new worker', async () => {
  const run = await install(false);
  await assert.rejects(run.done, /manifest unavailable/);
  assert.equal(run.didActivate(), false);
});
