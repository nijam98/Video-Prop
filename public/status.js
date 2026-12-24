// Status Clear: sediakan gambar dan video untuk status WhatsApp, terus dalam pelayar.
// Fail tidak dihantar ke pelayan.
import {
  PHOTO_BOX, VIDEO_BOX, MAX_FPS, PART_CHOICES,
  outputSize, placement, splitParts, videoBitrate, canKeepVideo,
} from './status-plan.mjs';

const $ = (id) => document.getElementById(id);
const { LANGS, DEFAULT_LANG, t } = window.I18N;
const JPEG_QUALITY = 0.92;
const SHARPEN = 0.35;
const LOW_RES = 700; // short side, in pixels
// Inside a claude.ai artifact the page is sandboxed: saving goes through Claude, sharing is blocked.
const inArtifact = Boolean(window.claude?.use);

const store = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* private mode */ } },
};

let lang = LANGS[store.get('lang')] ? store.get('lang') : DEFAULT_LANG;
let mode = ['original', 'blur', 'fill'].includes(store.get('scMode')) ? store.get('scMode') : 'original';
let partLength = PART_CHOICES.includes(Number(store.get('scPart'))) ? Number(store.get('scPart')) : PART_CHOICES[0];
let picked = []; // File[]
let results = [];
let previewUrls = [];
let running = null; // { canceled, conversion }

const tr = (key, vars) => t(lang, key, vars);

class UserError extends Error {}

// ---------- text ----------

function applyText() {
  for (const el of document.querySelectorAll('[data-i18n]')) el.textContent = tr(el.dataset.i18n);
  $('tips').replaceChildren(...tr('scTips').map((text) => {
    const li = document.createElement('li');
    li.textContent = text;
    return li;
  }));
  for (const b of $('partPicker').children) b.textContent = `${b.dataset.value} ${tr('seconds')}`;
  $('back').textContent = `← ${tr('scBack')}`;
  $('pickChange').textContent = tr('scChange', { n: picked.length });
  applyMode();
  renderResults();
}

function mark(group, value) {
  for (const b of $(group).children) {
    const on = b.dataset.value === String(value);
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', String(on));
  }
}

function applyMode() {
  mark('modePicker', mode);
  mark('partPicker', partLength);
  $('modeHint').textContent = tr({ original: 'scOriginalHint', blur: 'scBlurHint', fill: 'scFillHint' }[mode]);
}

function showError(message) {
  $('error').textContent = message || '';
  $('error').hidden = !message;
}

function toast(message) {
  $('toast').textContent = message;
  $('toast').hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => ($('toast').hidden = true), 3500);
}

// ---------- picking files ----------

function kindOf(file) {
  if (file.type.startsWith('image/')) return 'photo';
  if (file.type.startsWith('video/')) return 'video';
  if (/\.(jpe?g|png|webp|heic|heif)$/i.test(file.name)) return 'photo';
  if (/\.(mp4|mov|m4v|webm|mkv|3gp)$/i.test(file.name)) return 'video';
  return null;
}

function pick(files) {
  if (running || !files.length) return;
  const usable = files.filter(kindOf);
  showError(usable.length < files.length ? tr('scErrType') : '');
  if (!usable.length) return;
  picked = usable;
  setResults([]);

  previewUrls.forEach((url) => URL.revokeObjectURL(url));
  previewUrls = [];
  $('thumbs').replaceChildren(...picked.map((file) => {
    const url = URL.createObjectURL(file);
    previewUrls.push(url);
    const isVideo = kindOf(file) === 'video';
    const el = document.createElement(isVideo ? 'video' : 'img');
    if (isVideo) {
      el.muted = true;
      el.playsInline = true;
      el.preload = 'metadata';
      el.src = `${url}#t=0.1`; // iPhone shows a blank box without a start time
    } else {
      el.alt = '';
      el.src = url;
    }
    return el;
  }));
  $('pickEmpty').hidden = true;
  $('thumbs').hidden = false;
  $('pickChange').hidden = false;
  $('pickChange').textContent = tr('scChange', { n: picked.length });
  const kinds = new Set(picked.map(kindOf));
  $('sharpenField').hidden = !kinds.has('photo');
  $('partField').hidden = !kinds.has('video');
  $('start').disabled = false;
}

// ---------- drawing ----------

function makeCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { alpha: false });
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  return { canvas, ctx };
}

// Returns a function that paints one source frame. `draw(ctx, x, y, w, h)` paints the source itself.
function makePainter(width, height, sw, sh) {
  const out = makeCanvas(width, height);
  const main = placement(mode === 'fill' ? 'cover' : 'contain', sw, sh, width, height);
  const hasGap = main.w < width - 1 || main.h < height - 1;
  // Shrinking then enlarging in steps gives a soft blur on every browser (Safari long lacked ctx.filter).
  const steps = hasGap ? [[27, 48], [54, 96], [180, 320]].map(([w, h]) => makeCanvas(w, h)) : [];
  return (draw) => {
    if (hasGap) {
      const bg = placement('cover', sw, sh, 27, 48);
      draw(steps[0].ctx, bg.x, bg.y, bg.w, bg.h);
      steps[1].ctx.drawImage(steps[0].canvas, 0, 0, 54, 96);
      steps[2].ctx.drawImage(steps[1].canvas, 0, 0, 180, 320);
      out.ctx.drawImage(steps[2].canvas, 0, 0, width, height);
      out.ctx.fillStyle = 'rgba(0, 0, 0, .3)';
      out.ctx.fillRect(0, 0, width, height);
    }
    draw(out.ctx, main.x, main.y, main.w, main.h);
    return out;
  };
}

// ---------- photos ----------

async function loadImage(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    if (!img.naturalWidth) throw new Error('empty');
    return img;
  } catch {
    throw new UserError(tr('scErrOpen', { name: file.name }));
  } finally {
    URL.revokeObjectURL(url);
  }
}

// Halve big photos first: one large jump makes some browsers skip pixels and leaves jagged edges.
function shrinkInSteps(img, targetW, targetH) {
  let source = img;
  let w = img.naturalWidth;
  let h = img.naturalHeight;
  while (w / 2 >= targetW && h / 2 >= targetH) {
    w = Math.round(w / 2);
    h = Math.round(h / 2);
    const { canvas, ctx } = makeCanvas(w, h);
    ctx.drawImage(source, 0, 0, w, h);
    source = canvas;
  }
  return source;
}

function sharpen({ canvas, ctx }) {
  const { width, height } = canvas;
  const image = ctx.getImageData(0, 0, width, height);
  const src = new Uint8ClampedArray(image.data);
  const dst = image.data;
  const row = width * 4;
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const i = y * row + x * 4;
      for (let c = i; c < i + 3; c++) {
        dst[c] = src[c] + SHARPEN * (src[c] - (src[c - 4] + src[c + 4] + src[c - row] + src[c + row]) / 4);
      }
    }
  }
  ctx.putImageData(image, 0, 0);
}

async function convertPhoto(file) {
  const img = await loadImage(file);
  const sw = img.naturalWidth;
  const sh = img.naturalHeight;
  const { width, height } = outputSize(mode, sw, sh, PHOTO_BOX);
  const main = placement(mode === 'fill' ? 'cover' : 'contain', sw, sh, width, height);
  const source = shrinkInSteps(img, main.w, main.h);
  const out = makePainter(width, height, sw, sh)((ctx, x, y, w, h) => {
    ctx.fillStyle = '#fff'; // transparent PNGs get a white base instead of black
    ctx.fillRect(x, y, w, h);
    ctx.drawImage(source, x, y, w, h);
  });
  if ($('sharpen').checked) sharpen(out);
  const blob = await new Promise((resolve) => out.canvas.toBlob(resolve, 'image/jpeg', JPEG_QUALITY));
  if (!blob) throw new Error('toBlob');
  return [{ kind: 'photo', blob, width, height, ext: 'jpg', notes: lowResNote(sw, sh) }];
}

function lowResNote(w, h) {
  return Math.min(w, h) < LOW_RES ? [['scLowRes', { w, h }]] : [];
}

// ---------- videos ----------

let mediaReady = null;

function loadMedia() {
  mediaReady ??= (async () => {
    const M = await import('mediabunny');
    // Some phones cannot make AAC sound by themselves; only those download the extra encoder.
    if (!(await M.canEncodeAudio('aac'))) {
      const { registerAacEncoder } = await import('./vendor/mediabunny-aac-encoder.min.mjs');
      registerAacEncoder();
    }
    return M;
  })();
  mediaReady.catch(() => (mediaReady = null));
  return mediaReady;
}

async function convertVideo(file, run, onProgress) {
  if (typeof VideoEncoder === 'undefined') throw new UserError(tr('scErrVideo'));
  const M = await loadMedia();
  const input = new M.Input({ source: new M.BlobSource(file), formats: M.ALL_FORMATS });
  try {
    let track;
    try {
      track = await input.getPrimaryVideoTrack();
    } catch {
      track = null;
    }
    if (!track || !(await track.canDecode())) throw new UserError(tr('scErrOpen', { name: file.name }));

    const [sw, sh, duration, stats, codec, hdr, rotation] = await Promise.all([
      track.getDisplayWidth(), track.getDisplayHeight(), input.computeDuration(),
      track.computePacketStats(120), track.getCodec(), track.hasHighDynamicRange(), track.getRotation(),
    ]);
    const fps = stats.averagePacketRate;
    const parts = splitParts(duration, partLength);
    const { width, height } = outputSize(mode, sw, sh, VIDEO_BOX);
    const quality = new M.Quality({ bitrate: videoBitrate(width, height, fps) });
    const keep = canKeepVideo({
      mode, parts: parts.length, codec, hdr, rotation, width: sw, height: sh, fps,
      bitrate: (file.size * 8) / duration,
    });
    if (!keep && !(await M.canEncodeVideo('avc', { width, height, quality }))) throw new UserError(tr('scErrVideo'));

    const done = [];
    for (const [i, part] of parts.entries()) {
      if (run.canceled) throw new M.ConversionCanceledError();
      const paint = makePainter(width, height, sw, sh);
      const output = new M.Output({ format: new M.Mp4OutputFormat({ fastStart: 'in-memory' }), target: new M.BufferTarget() });
      const conversion = await M.Conversion.init({
        input,
        output,
        tracks: 'primary',
        tags: {}, // drop the location and device details phones put in videos
        showWarnings: false,
        ...(parts.length > 1 || part.end < duration ? { trim: part } : {}),
        ...(parts.length > 1 ? { copy: false } : {}),
        video: keep ? {} : {
          codec: 'avc',
          quality,
          forceTranscode: true,
          keyFrameInterval: 2,
          allowTransformationMetadata: false,
          ...(fps > MAX_FPS + 1 ? { frameRate: MAX_FPS } : {}),
          processedWidth: width,
          processedHeight: height,
          process: (sample) => paint((ctx, x, y, w, h) => sample.draw(ctx, x, y, w, h)).canvas,
        },
        audio: { codec: 'aac', quality: new M.Quality({ bitrate: 128_000 }) },
      });
      if (!conversion.isValid || conversion.discardedTracks.some((d) => d.track.type === 'video')) {
        throw new UserError(tr('scErrVideo'));
      }
      run.conversion = conversion;
      conversion.onProgress = (p) => onProgress((i + p) / parts.length);
      if (run.canceled) throw new M.ConversionCanceledError();
      await conversion.execute();
      run.conversion = null;

      const notes = lowResNote(sw, sh);
      if (keep) notes.push(['scKept']);
      if (conversion.discardedTracks.some((d) => d.track.type === 'audio')) notes.push(['scNoAudio']);
      done.push({
        kind: 'video', blob: new Blob([output.target.buffer], { type: 'video/mp4' }), width, height, ext: 'mp4',
        part: parts.length > 1 ? { n: i + 1, total: parts.length } : null,
        seconds: part.end - part.start, notes,
      });
    }
    return done;
  } finally {
    input.dispose();
  }
}

// ---------- run ----------

function setProgress(value) {
  const percent = Math.min(100, Math.floor(value * 100));
  $('barFill').style.width = `${percent}%`;
  $('progressText').textContent = tr('scWorking', { n: percent });
}

function setBusy(busy) {
  $('start').hidden = busy;
  $('progress').hidden = !busy;
  $('files').disabled = busy;
  $('sharpen').disabled = busy;
  for (const b of [...$('modePicker').children, ...$('partPicker').children]) b.disabled = busy;
}

async function start() {
  if (running || !picked.length) return;
  const run = { canceled: false, conversion: null };
  running = run;
  showError('');
  setResults([]);
  setProgress(0);
  setBusy(true);
  // A locked screen pauses the conversion, so ask the phone to stay awake.
  const wake = await navigator.wakeLock?.request('screen').catch(() => null);

  const made = [];
  const errors = [];
  for (const [i, file] of picked.entries()) {
    if (run.canceled) break;
    const onProgress = (p) => setProgress((i + p) / picked.length);
    try {
      const outputs = kindOf(file) === 'photo' ? await convertPhoto(file) : await convertVideo(file, run, onProgress);
      const base = file.name.replace(/\.[^.]+$/, '').slice(0, 60) || 'status';
      for (const o of outputs) {
        const name = `${base}-clear${o.part ? `-${o.part.n}` : ''}.${o.ext}`;
        o.file = new File([o.blob], name, { type: o.blob.type });
        o.sourceSize = file.size;
        made.push(o);
      }
      onProgress(1);
    } catch (err) {
      if (run.canceled) break;
      console.error(err);
      errors.push(err instanceof UserError ? err.message : tr('scErrProcess', { name: file.name, msg: err.message }));
    }
  }

  wake?.release().catch(() => {});
  running = null;
  setBusy(false);
  if (run.canceled) return;
  showError([...new Set(errors)].join('\n'));
  setResults(made);
  if (made.length) $('resultView').scrollIntoView({ block: 'start' });
}

function cancel() {
  if (!running) return;
  running.canceled = true;
  running.conversion?.cancel().catch(() => {});
}

// ---------- results ----------

function setResults(list) {
  results.forEach((r) => URL.revokeObjectURL(r.url));
  results = list.map((r) => ({ ...r, url: URL.createObjectURL(r.file) }));
  renderResults();
}

const canShare = (files) => !inArtifact && Boolean(navigator.canShare?.({ files }));

async function share(files) {
  try {
    await navigator.share({ files });
  } catch (err) {
    if (err.name !== 'AbortError') toast(tr('scErrShare'));
  }
}

async function save(result) {
  if (inArtifact) {
    try {
      const downloads = await window.claude.use('downloads');
      if (!downloads) throw new Error('unavailable');
      await downloads.save({ filename: result.file.name, data: result.file });
    } catch (err) {
      if (err.code !== 'declined') toast(tr('scErrSave'));
    }
    return;
  }
  const a = document.createElement('a');
  a.href = result.url;
  a.download = result.file.name;
  document.body.append(a);
  a.click();
  a.remove();
}

const megabytes = (bytes) => (bytes < 1e5 ? '0.1' : (bytes / 1e6).toFixed(1));

function actionButton(label, className, onClick) {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = label;
  b.className = className;
  b.onclick = onClick;
  return b;
}

function renderResult(result) {
  const card = document.createElement('article');
  card.className = 'job';

  const media = document.createElement('div');
  media.className = 'media';
  const el = document.createElement(result.kind === 'video' ? 'video' : 'img');
  if (result.kind === 'video') {
    el.controls = true;
    el.playsInline = true;
    el.preload = 'metadata';
    el.src = `${result.url}#t=0.1`;
  } else {
    el.alt = result.file.name;
    el.src = result.url;
  }
  media.append(el);

  const body = document.createElement('div');
  body.className = 'body';
  const line = document.createElement('div');
  line.className = 'meta';
  line.textContent = [
    result.part && tr('scPartN', result.part),
    result.seconds && `${Math.round(result.seconds)} ${tr('seconds')}`,
    `${result.width}×${result.height}`,
    `${megabytes(result.file.size)} MB`,
  ].filter(Boolean).join(' · ');
  body.append(line);
  for (const [key, vars] of result.notes) {
    const note = document.createElement('p');
    note.className = 'note';
    note.textContent = tr(key, vars);
    body.append(note);
  }

  const actions = document.createElement('div');
  actions.className = 'actions';
  const shareable = canShare([result.file]);
  if (shareable) actions.append(actionButton(tr('scShare'), 'main', () => share([result.file])));
  actions.append(actionButton(tr('download'), shareable ? '' : 'main', () => save(result)));
  body.append(actions);
  card.append(media, body);
  return card;
}

function renderResults() {
  $('resultView').hidden = !results.length;
  if (!results.length) return $('results').replaceChildren();
  const files = results.map((r) => r.file);
  $('shareHint').textContent = tr(canShare([files[0]]) ? 'scShareHint' : 'scSaveHint');
  $('shareAll').hidden = files.length < 2 || !canShare(files);
  $('shareAll').textContent = tr('scShareAll', { n: files.length });
  $('results').replaceChildren(...results.map(renderResult));
}

// ---------- start ----------

// "Status clear" on a finished Video Prop video opens this page with ?video=/videos/….
async function pickFromApp() {
  const src = new URLSearchParams(location.search).get('video');
  if (!src || !/^\/videos\/[\w.-]+$/.test(src)) return;
  try {
    const res = await fetch(src, { credentials: 'same-origin' });
    if (!res.ok) throw new Error(String(res.status));
    const blob = await res.blob();
    pick([new File([blob], 'video-prop.mp4', { type: 'video/mp4' })]);
  } catch {
    showError(tr('scErrApp'));
  }
}

for (const [code, dict] of Object.entries(LANGS)) $('langSelect').add(new Option(dict.langName, code));
$('langSelect').value = lang;
$('langSelect').addEventListener('change', (e) => {
  lang = e.target.value;
  store.set('lang', lang);
  applyText();
});

for (const seconds of PART_CHOICES) {
  const b = actionButton('', '', null);
  b.dataset.value = seconds;
  $('partPicker').append(b);
}
$('modePicker').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  mode = b.dataset.value;
  store.set('scMode', mode);
  applyMode();
});
$('partPicker').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  partLength = Number(b.dataset.value);
  store.set('scPart', partLength);
  applyMode();
});
$('sharpen').checked = store.get('scSharpen') !== '0';
$('sharpen').addEventListener('change', (e) => store.set('scSharpen', e.target.checked ? '1' : '0'));

$('files').addEventListener('change', (e) => {
  pick([...e.target.files]);
  e.target.value = ''; // so the same file can be picked again
});
$('drop').addEventListener('dragover', (e) => {
  e.preventDefault();
  $('drop').classList.add('over');
});
$('drop').addEventListener('dragleave', () => $('drop').classList.remove('over'));
$('drop').addEventListener('drop', (e) => {
  e.preventDefault();
  $('drop').classList.remove('over');
  pick([...e.dataTransfer.files]);
});
$('start').addEventListener('click', start);
$('cancel').addEventListener('click', cancel);
$('shareAll').addEventListener('click', () => share(results.map((r) => r.file)));
$('back').hidden = inArtifact;

applyText();
pickFromApp();
if (!inArtifact && 'serviceWorker' in navigator && window.isSecureContext) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
