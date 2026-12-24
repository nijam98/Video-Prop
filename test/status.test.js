'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { LANGS } = require('../public/i18n.js');

const plan = import('../public/status-plan.mjs');
const PUBLIC = path.join(__dirname, '..', 'public');

test('original keeps the shape, follows orientation and never enlarges', async () => {
  const { outputSize, VIDEO_BOX, PHOTO_BOX } = await plan;
  assert.deepEqual(outputSize('original', 2160, 3840, VIDEO_BOX), { width: 720, height: 1280 });
  assert.deepEqual(outputSize('original', 3840, 2160, VIDEO_BOX), { width: 1280, height: 720 });
  assert.deepEqual(outputSize('original', 3000, 3000, PHOTO_BOX), { width: 1080, height: 1080 });
  assert.deepEqual(outputSize('original', 480, 360, VIDEO_BOX), { width: 480, height: 360 });
  const odd = outputSize('original', 1179, 2556, VIDEO_BOX);
  assert.ok(odd.width % 2 === 0 && odd.height % 2 === 0, 'H.264 needs even sizes');
});

test('blur and fill always give the full 9:16 screen', async () => {
  const { outputSize, placement, VIDEO_BOX } = await plan;
  for (const mode of ['blur', 'fill']) {
    assert.deepEqual(outputSize(mode, 640, 480, VIDEO_BOX), { width: 720, height: 1280 });
  }
  assert.deepEqual(placement('contain', 1280, 720, 720, 1280), { x: 0, y: 437.5, w: 720, h: 405 });
  assert.ok(placement('cover', 1280, 720, 720, 1280).x < 0);
});

test('long videos are cut into parts without gaps or a tiny leftover', async () => {
  const { splitParts } = await plan;
  assert.deepEqual(splitParts(12, 90), [{ start: 0, end: 12 }]);
  assert.deepEqual(splitParts(90.03, 90), [{ start: 0, end: 90 }]);
  assert.deepEqual(splitParts(200, 90), [{ start: 0, end: 90 }, { start: 90, end: 180 }, { start: 180, end: 200 }]);
  assert.equal(splitParts(0.2, 90).length, 1);
});

test('only a video that already fits is left untouched', async () => {
  const { canKeepVideo } = await plan;
  const good = { mode: 'original', parts: 1, codec: 'avc', hdr: false, rotation: 0, width: 720, height: 1280, fps: 30, bitrate: 3e6 };
  assert.equal(canKeepVideo(good), true);
  for (const change of [{ parts: 2 }, { codec: 'hevc' }, { hdr: true }, { rotation: 90 }, { width: 1080, height: 1920 }, { fps: 60 }, { bitrate: 2e7 }]) {
    assert.equal(canKeepVideo({ ...good, ...change }), false, JSON.stringify(change));
  }
});

test('every dialect has every Status Clear text', () => {
  const keys = Object.keys(LANGS.ms).filter((k) => /^sc[A-Z]/.test(k));
  assert.ok(keys.length > 30);
  for (const [code, dict] of Object.entries(LANGS)) {
    for (const key of keys) assert.ok(dict[key]?.length, `${code}.${key}`);
    assert.equal(dict.scTips.length, LANGS.ms.scTips.length);
  }
});

test('files the service worker and the page list all exist', () => {
  const sw = fs.readFileSync(path.join(PUBLIC, 'sw.js'), 'utf8');
  const shell = [.../SHELL = \[([^\]]*)\]/.exec(sw)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]).filter((p) => p !== '/');
  const html = fs.readFileSync(path.join(PUBLIC, 'status.html'), 'utf8');
  const linked = [...html.matchAll(/(?:src|href)="([\w./-]+\.\w+)"/g)].map((m) => m[1]);
  assert.ok(shell.length > 5 && linked.length > 5);
  for (const file of [...shell, ...linked]) assert.ok(fs.existsSync(path.join(PUBLIC, file)), file);
});
