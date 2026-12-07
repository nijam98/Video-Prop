'use strict';

const $ = (id) => document.getElementById(id);
const TOKEN_KEY = 'replicateToken';
const POLL_MS = 4000;
const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const ACTIVE = new Set(['starting', 'processing']);

const IDEAS = [
  ['Sawah padi', 'Slow aerial drone shot over green rice paddies in Malaysia at sunrise, thin morning mist, golden light, cinematic'],
  ['Pasar malam', 'Handheld shot walking through a busy Malaysian night market, glowing food stalls, steam rising from satay grill, warm lights, people chatting'],
  ['Kucing angkasawan', 'A fluffy orange cat in a tiny astronaut suit floating inside a spaceship, looking out the window at Earth, soft lighting, playful'],
  ['Iklan produk', 'Studio product shot of a cold iced coffee can with condensation, slowly rotating on a turntable, splash of ice cubes, commercial lighting'],
  ['Hujan bandar', 'Rainy city street at night, neon reflections on wet asphalt, a person with a red umbrella crossing slowly, shallow depth of field'],
];

const STATUS_LABEL = {
  starting: 'Bermula',
  processing: 'Sedang dijana',
  succeeded: 'Siap',
  failed: 'Gagal',
  canceled: 'Dibatalkan',
};

let models = [];
let serverHasToken = false;
let imageDataUrl = null;
const cards = new Map(); // job id -> { el, status, video }
const polling = new Set();

// ---------- API ----------

function token() {
  return localStorage.getItem(TOKEN_KEY) || '';
}

async function api(path, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (token()) headers['X-Replicate-Token'] = token();
  if (options.body) headers['Content-Type'] = 'application/json';
  const res = await fetch(path, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Ralat ${res.status}`);
  return data;
}

// ---------- form ----------

function fillSelect(select, values, format, preferred) {
  const current = preferred ?? select.value;
  select.innerHTML = '';
  for (const v of values) {
    const opt = document.createElement('option');
    opt.value = v;
    opt.textContent = format ? format(v) : v;
    select.append(opt);
  }
  if (values.map(String).includes(String(current))) select.value = current;
}

function currentModel() {
  return models.find((m) => m.id === $('model').value) || models[0];
}

function applyModel() {
  const m = currentModel();
  $('modelDesc').textContent = m.description;

  fillSelect($('aspectRatio'), m.aspectRatios);
  fillSelect($('duration'), m.durations, (d) => `${d} saat`);
  fillSelect($('resolution'), m.resolutions);

  $('aspectField').hidden = !m.aspectRatios.length;
  $('durationField').hidden = !m.durations.length;
  $('resolutionField').hidden = !m.resolutions.length;
  $('imageField').hidden = !m.startImage;
  $('negativeField').hidden = !m.negativePrompt;
  $('seedField').hidden = !m.seed;
  $('audioField').hidden = !m.audio;
  localStorage.setItem('model', m.id);
}

function showError(message) {
  $('formError').textContent = message || '';
  $('formError').hidden = !message;
}

function setImage(file) {
  if (!file) return;
  if (!file.type.startsWith('image/')) return showError('Fail mesti gambar (PNG, JPG, WEBP, GIF).');
  if (file.size > MAX_IMAGE_BYTES) return showError('Gambar terlalu besar (maksimum 10 MB).');
  const reader = new FileReader();
  reader.onload = () => {
    imageDataUrl = reader.result;
    $('imagePreview').src = imageDataUrl;
    $('imagePreview').hidden = false;
    $('dropText').hidden = true;
    $('clearImage').hidden = false;
    showError('');
  };
  reader.readAsDataURL(file);
}

function clearImage() {
  imageDataUrl = null;
  $('image').value = '';
  $('imagePreview').hidden = true;
  $('imagePreview').removeAttribute('src');
  $('dropText').hidden = false;
  $('clearImage').hidden = true;
}

async function onSubmit(event) {
  event.preventDefault();
  showError('');
  const m = currentModel();
  const prompt = $('prompt').value.trim();
  if (!prompt) return showError('Sila tulis prompt dahulu.');
  if (!serverHasToken && !token()) {
    openSettings();
    return showError('Masukkan API token Replicate dahulu.');
  }

  const btn = $('generateBtn');
  btn.disabled = true;
  btn.textContent = 'Menghantar…';
  try {
    const { job } = await api('/api/jobs', {
      method: 'POST',
      body: JSON.stringify({
        model: m.id,
        prompt,
        aspectRatio: $('aspectRatio').value,
        duration: $('duration').value,
        resolution: $('resolution').value,
        negativePrompt: m.negativePrompt ? $('negativePrompt').value : '',
        seed: m.seed ? $('seed').value : '',
        audio: $('audio').checked,
        image: m.startImage ? imageDataUrl : null,
      }),
    });
    upsertJob(job, true);
    poll(job.id);
  } catch (err) {
    showError(err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = 'Jana video';
  }
}

// ---------- results ----------

function elapsed(job) {
  const end = job.completedAt ? new Date(job.completedAt) : new Date();
  const s = Math.max(0, Math.round((end - new Date(job.createdAt)) / 1000));
  return s < 60 ? `${s} saat` : `${Math.floor(s / 60)} min ${s % 60} s`;
}

function aspectCss(job) {
  const ar = job.input?.aspect_ratio || (job.input?.size ? job.input.size.replace('*', ':') : '16:9');
  const [w, h] = ar.split(':').map(Number);
  return w && h ? `${w} / ${h}` : '16 / 9';
}

function renderJob(job) {
  const el = document.createElement('article');
  el.className = 'job';
  el.dataset.id = job.id;

  const media = document.createElement('div');
  media.className = 'media';
  media.style.aspectRatio = aspectCss(job);
  const src = job.video || job.remoteUrl;
  if (job.status === 'succeeded' && src) {
    const video = document.createElement('video');
    video.src = src;
    video.controls = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'metadata';
    media.append(video);
  } else {
    const status = document.createElement('div');
    status.className = 'status';
    if (ACTIVE.has(job.status) || job.status === 'succeeded') {
      status.innerHTML = '<div class="spinner"></div>';
      const t = document.createElement('span');
      t.className = 'elapsed';
      t.textContent = `${STATUS_LABEL[job.status] || job.status}… ${elapsed(job)}`;
      status.append(t);
    } else {
      status.textContent = STATUS_LABEL[job.status] || job.status;
    }
    media.append(status);
  }

  const body = document.createElement('div');
  body.className = 'body';

  const meta = document.createElement('div');
  meta.className = 'meta';
  const badge = document.createElement('span');
  badge.className = `badge ${job.status}`;
  badge.textContent = STATUS_LABEL[job.status] || job.status;
  const details = [job.modelLabel, job.input?.duration && `${job.input.duration}s`, job.input?.aspect_ratio || job.input?.size, job.input?.resolution, job.hasImage && 'dari gambar']
    .filter(Boolean)
    .join(' · ');
  meta.append(badge, ` ${details}`);

  const prompt = document.createElement('p');
  prompt.className = 'prompt';
  prompt.textContent = job.prompt;
  prompt.title = job.prompt;

  body.append(meta, prompt);

  if (job.error) {
    const err = document.createElement('p');
    err.className = 'err';
    err.textContent = job.error;
    body.append(err);
  }

  const actions = document.createElement('div');
  actions.className = 'actions';
  if (job.status === 'succeeded' && src) {
    const dl = document.createElement('a');
    dl.href = src;
    dl.download = `video-${job.id.slice(0, 8)}.mp4`;
    dl.textContent = '⬇ Muat turun';
    actions.append(dl);
  }
  const reuse = document.createElement('button');
  reuse.type = 'button';
  reuse.textContent = '↺ Guna prompt';
  reuse.onclick = () => {
    $('prompt').value = job.prompt;
    if (models.some((m) => m.id === job.model)) {
      $('model').value = job.model;
      applyModel();
    }
    updateCount();
    $('prompt').focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  actions.append(reuse);

  if (ACTIVE.has(job.status)) {
    const cancel = document.createElement('button');
    cancel.type = 'button';
    cancel.className = 'danger';
    cancel.textContent = 'Batal';
    cancel.onclick = async () => {
      cancel.disabled = true;
      try {
        const { job: updated } = await api(`/api/jobs/${job.id}/cancel`, { method: 'POST' });
        upsertJob(updated);
      } catch (err) {
        alert(err.message);
        cancel.disabled = false;
      }
    };
    actions.append(cancel);
  } else {
    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'danger';
    del.textContent = 'Padam';
    del.onclick = async () => {
      if (!confirm('Padam video ini?')) return;
      try {
        await api(`/api/jobs/${job.id}`, { method: 'DELETE' });
        cards.get(job.id)?.el.remove();
        cards.delete(job.id);
        updateEmpty();
      } catch (err) {
        alert(err.message);
      }
    };
    actions.append(del);
  }
  body.append(actions);

  el.append(media, body);
  return el;
}

function upsertJob(job, prepend = false) {
  const existing = cards.get(job.id);
  const key = `${job.status}|${job.video || job.remoteUrl || ''}|${job.error || ''}`;
  if (existing && existing.key === key) {
    // Only the elapsed timer changes; don't rebuild (would restart video playback).
    const t = existing.el.querySelector('.elapsed');
    if (t) t.textContent = `${STATUS_LABEL[job.status] || job.status}… ${elapsed(job)}`;
    return;
  }
  const el = renderJob(job);
  if (existing) existing.el.replaceWith(el);
  else if (prepend) $('jobs').prepend(el);
  else $('jobs').append(el);
  cards.set(job.id, { el, key });
  updateEmpty();
}

function updateEmpty() {
  $('emptyState').hidden = cards.size > 0;
  $('jobCount').textContent = cards.size ? `${cards.size} video` : '';
}

async function poll(id) {
  if (polling.has(id)) return;
  polling.add(id);
  let failures = 0;
  while (cards.has(id)) {
    await new Promise((r) => setTimeout(r, POLL_MS));
    try {
      const { job } = await api(`/api/jobs/${id}`);
      failures = 0;
      upsertJob(job);
      if (!ACTIVE.has(job.status) && (job.status !== 'succeeded' || job.video)) break;
    } catch (err) {
      failures += 1;
      if (failures >= 5) {
        const card = cards.get(id);
        const p = document.createElement('p');
        p.className = 'err';
        p.textContent = `Tidak dapat menyemak status: ${err.message}. Muat semula halaman untuk cuba lagi.`;
        card?.el.querySelector('.body')?.append(p);
        break;
      }
    }
  }
  polling.delete(id);
}

// ---------- settings ----------

function openSettings() {
  $('tokenInput').value = token();
  $('tokenHint').textContent = serverHasToken
    ? 'Pelayan sudah ada token dalam .env. Token di sini (jika diisi) akan digunakan sebagai ganti.'
    : 'Disimpan dalam pelayar ini sahaja dan dihantar ke pelayan aplikasi anda.';
  $('settings').showModal();
}

function updateBanner() {
  $('tokenBanner').hidden = serverHasToken || Boolean(token());
}

function updateCount() {
  $('promptCount').textContent = $('prompt').value.length;
}

// ---------- start ----------

async function init() {
  for (const [label, text] of IDEAS) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip';
    chip.textContent = label;
    chip.onclick = () => {
      $('prompt').value = text;
      updateCount();
    };
    $('ideas').append(chip);
  }

  $('prompt').addEventListener('input', updateCount);
  $('model').addEventListener('change', applyModel);
  $('genForm').addEventListener('submit', onSubmit);
  $('image').addEventListener('change', (e) => setImage(e.target.files[0]));
  $('clearImage').addEventListener('click', clearImage);
  const drop = $('drop');
  drop.addEventListener('dragover', (e) => { e.preventDefault(); drop.classList.add('over'); });
  drop.addEventListener('dragleave', () => drop.classList.remove('over'));
  drop.addEventListener('drop', (e) => {
    e.preventDefault();
    drop.classList.remove('over');
    setImage(e.dataTransfer.files[0]);
  });
  $('settingsBtn').addEventListener('click', openSettings);
  $('bannerSettings').addEventListener('click', openSettings);
  $('settings').addEventListener('close', () => {
    if ($('settings').returnValue !== 'save') return;
    const value = $('tokenInput').value.trim();
    if (value) localStorage.setItem(TOKEN_KEY, value);
    else localStorage.removeItem(TOKEN_KEY);
    updateBanner();
  });

  try {
    const config = await api('/api/config');
    models = config.models;
    serverHasToken = config.serverHasToken;
    fillSelect($('model'), models.map((m) => m.id), (id) => models.find((m) => m.id === id).label, localStorage.getItem('model'));
    applyModel();
    updateBanner();

    const { jobs } = await api('/api/jobs');
    for (const job of jobs) upsertJob(job);
    for (const job of jobs) {
      if (ACTIVE.has(job.status) || (job.status === 'succeeded' && !job.video)) poll(job.id);
    }
  } catch (err) {
    showError(`Tidak dapat memuatkan aplikasi: ${err.message}`);
  }
  updateEmpty();
}

init();
