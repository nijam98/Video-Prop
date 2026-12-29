'use strict';

const $ = (id) => document.getElementById(id);
const { LANGS, DEFAULT_LANG } = window.I18N;
const TOKEN_KEY = 'replicateToken';
const LANG_KEY = 'lang';
const POLL_MS = 4000;
const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const ACTIVE = new Set(['starting', 'processing']);
const MAX_PROMPTS = 6;
const MAX_TOTAL = 12;

// Contoh prompt (English, supaya terus jalan walaupun terjemahan dimatikan).
const IDEA_PROMPTS = [
  'Slow aerial drone shot over green rice paddies in Malaysia at sunrise, thin morning mist, golden light, cinematic',
  'Handheld shot walking through a busy Malaysian night market, glowing food stalls, smoke rising from a satay grill, warm lights',
  'A fluffy orange cat in a tiny astronaut suit floating inside a spaceship, looking out the window at Earth, soft lighting, playful',
  'Studio product shot of a cold iced coffee can with condensation, slowly rotating on a turntable, ice cubes splashing, commercial lighting',
  'Rainy city street at night, neon reflections on wet asphalt, a person with a red umbrella crossing slowly, shallow depth of field',
];

// Prompt siap untuk ejen property: satu prompt bagi setiap babak.
const PROPERTY_PROMPTS = {
  projek: [
    'Drone naik perlahan menghampiri bangunan, cahaya petang keemasan. Bentuk bangunan kekal sama.',
    'Kamera bergerak perlahan di tepi kolam, air beralun lembut. Susun atur kekal sama.',
    'Kamera masuk perlahan ke ruang tamu, cahaya semula jadi. Perabot kekal sama.',
    'Kamera undur perlahan, langit senja, lampu bangunan menyala.',
  ],
  subsale: [
    'Kamera menghampiri pintu masuk perlahan-lahan, cahaya siang.',
    'Kamera bergerak perlahan dari kiri ke kanan. Semua perabot dan dinding kekal sama.',
    'Kamera masuk perlahan ke arah kabinet. Susun atur kekal sama.',
    'Kamera bergerak perlahan dari pintu ke arah tingkap. Saiz bilik kekal sama.',
  ],
};

let lang = localStorage.getItem(LANG_KEY);
let models = [];
let serverHasToken = false;
let authRequired = false;
let imageDataUrl = null;
let videoCount = 1; // variations of each prompt
let lastPromptBox = null; // where the idea chips write
let started = false;
const jobs = new Map(); // id -> job (newest first by insertion order handled in render)
const cards = new Map(); // id -> { el, key }
const polling = new Set();

const tr = (key, vars) => window.I18N.t(lang || DEFAULT_LANG, key, vars);

// ---------- API ----------

function token() {
  return localStorage.getItem(TOKEN_KEY) || '';
}

async function api(path, options = {}) {
  const headers = { 'X-Lang': lang || DEFAULT_LANG, ...(options.headers || {}) };
  if (token()) headers['X-Replicate-Token'] = token();
  if (options.body) headers['Content-Type'] = 'application/json';
  const res = await fetch(path, { ...options, headers, credentials: 'same-origin' });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && data.code === 'e_unauthorized') showLogin();
  if (!res.ok) throw new Error(data.error || `Error ${res.status}`);
  return data;
}

// ---------- language ----------

function applyI18n() {
  document.documentElement.lang = 'ms';
  for (const el of document.querySelectorAll('[data-i18n]')) el.textContent = tr(el.dataset.i18n);
  for (const el of document.querySelectorAll('[data-i18n-html]')) el.innerHTML = tr(el.dataset.i18nHtml);
  for (const el of document.querySelectorAll('[data-i18n-placeholder]')) el.placeholder = tr(el.dataset.i18nPlaceholder);
  $('settingsBtn').setAttribute('aria-label', tr('settings'));

  const ideas = $('ideas');
  ideas.innerHTML = '';
  tr('ideas').forEach((label, i) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip';
    chip.textContent = label;
    chip.onclick = () => {
      const box = lastPromptBox && lastPromptBox.isConnected ? lastPromptBox : promptBoxes()[0];
      box.value = IDEA_PROMPTS[i];
      updateTotal();
    };
    ideas.append(chip);
  });

  if (models.length) {
    const m = currentModel();
    $('modelDesc').textContent = tr('models')[m.id] || '';
    fillSelect($('duration'), m.durations, (d) => `${d} ${tr('seconds')}`);
  }
  refreshPromptList();
  updateTotal();
  renderInstallCard();
  // Redraw cards so status words follow the dialect.
  for (const [id, card] of cards) {
    card.key = null;
    upsertJob(jobs.get(id));
  }
  updateEmpty();
}

function setLang(value) {
  lang = LANGS[value] ? value : DEFAULT_LANG;
  localStorage.setItem(LANG_KEY, lang);
  applyI18n();
}

function showLangPicker() {
  return new Promise((resolve) => {
    const box = $('langChoices');
    box.innerHTML = '';
    for (const [code, dict] of Object.entries(LANGS)) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'lang-choice';
      b.innerHTML = '<strong></strong><span></span>';
      b.querySelector('strong').textContent = dict.langName;
      b.querySelector('span').textContent = dict.langRegion;
      b.onclick = () => {
        setLang(code);
        $('langView').hidden = true;
        resolve();
      };
      box.append(b);
    }
    $('loginView').hidden = true;
    $('appView').hidden = true;
    $('langView').hidden = false;
  });
}

// ---------- PIN ----------

let loginResolve = null;

function showLogin() {
  $('appView').hidden = true;
  $('langView').hidden = true;
  $('loginView').hidden = false;
  $('loginError').hidden = true;
  setTimeout(() => $('pin').focus(), 50);
  return new Promise((resolve) => (loginResolve = resolve));
}

async function onLogin(event) {
  event.preventDefault();
  $('loginError').hidden = true;
  try {
    await api('/api/login', { method: 'POST', body: JSON.stringify({ pin: $('pin').value }) });
    $('pin').value = '';
    $('loginView').hidden = true;
    if (loginResolve) loginResolve();
    loginResolve = null;
    if (started) $('appView').hidden = false;
  } catch (err) {
    $('loginError').textContent = err.message;
    $('loginError').hidden = false;
    $('pin').select();
  }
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
  $('modelDesc').textContent = tr('models')[m.id] || '';
  fillSelect($('aspectRatio'), m.aspectRatios);
  fillSelect($('duration'), m.durations, (d) => `${d} ${tr('seconds')}`);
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
  if (!file.type.startsWith('image/')) return showError(tr('errImageType'));
  if (file.size > MAX_IMAGE_BYTES) return showError(tr('errImageSize'));
  const reader = new FileReader();
  reader.onload = () => {
    imageDataUrl = reader.result;
    $('imagePreview').src = imageDataUrl;
    $('imagePreview').hidden = false;
    $('dropText').hidden = true;
    $('imageTools').hidden = false;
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
  $('imageTools').hidden = true;
}

// ---------- many prompts ----------

function promptBoxes() {
  return [...$('promptList').querySelectorAll('textarea')];
}

function getPrompts() {
  return promptBoxes().map((t) => t.value.trim()).filter(Boolean);
}

function addPromptBox(text = '', focus = false) {
  if (promptBoxes().length >= MAX_PROMPTS) return null;
  const item = document.createElement('div');
  item.className = 'prompt-item';
  item.innerHTML = '<div class="prompt-head"><span></span><button type="button"></button></div>';
  const box = document.createElement('textarea');
  box.rows = 3;
  box.maxLength = 4000;
  box.value = text;
  box.placeholder = tr('promptPlaceholder');
  box.addEventListener('input', updateTotal);
  box.addEventListener('focus', () => (lastPromptBox = box));
  item.querySelector('button').onclick = () => {
    item.remove();
    if (!promptBoxes().length) addPromptBox();
    refreshPromptList();
    updateTotal();
  };
  item.append(box);
  $('promptList').append(item);
  refreshPromptList();
  if (focus) box.focus();
  return box;
}

function setPrompts(list) {
  $('promptList').innerHTML = '';
  for (const text of list.length ? list : ['']) addPromptBox(text);
  updateTotal();
}

function refreshPromptList() {
  const items = [...$('promptList').querySelectorAll('.prompt-item')];
  items.forEach((item, i) => {
    item.querySelector('.prompt-head span').textContent = tr('promptN', { n: i + 1 });
    item.querySelector('.prompt-head button').textContent = tr('removePrompt');
    item.querySelector('textarea').placeholder = tr('promptPlaceholder');
  });
  $('promptList').classList.toggle('single', items.length <= 1);
  $('addPrompt').hidden = items.length >= MAX_PROMPTS;
}

function totalVideos() {
  return Math.max(1, getPrompts().length) * videoCount;
}

function updateTotal() {
  const total = totalVideos();
  $('totalLine').textContent = tr('totalVideos', { n: total });
  $('totalLine').hidden = total <= 1;
  const btn = $('generateBtn');
  if (!btn.disabled) btn.textContent = total > 1 ? tr('generateMany', { n: total }) : tr('generate');
  // Keep the total within the server's limit.
  for (const b of $('countPicker').querySelectorAll('button')) {
    b.disabled = Math.max(1, getPrompts().length) * Number(b.dataset.count) > MAX_TOTAL;
  }
}

function setCount(n) {
  videoCount = n;
  for (const b of $('countPicker').querySelectorAll('button')) {
    b.classList.toggle('on', Number(b.dataset.count) === n);
    b.setAttribute('aria-checked', String(Number(b.dataset.count) === n));
  }
  updateTotal();
}

function usePropertyPrompts(kind) {
  // Ask first if this would wipe something the user wrote or edited.
  const ready = Object.values(PROPERTY_PROMPTS).flat();
  if (getPrompts().some((p) => !ready.includes(p)) && !confirm(tr('confirmReplacePrompts'))) return;
  setPrompts(PROPERTY_PROMPTS[kind]);
  if (videoCount * getPrompts().length > MAX_TOTAL) setCount(1);
  $('translate').checked = true;
}

async function suggestFromImage() {
  if (!imageDataUrl) return showError(tr('needImage'));
  if (!serverHasToken && !token()) {
    openSettings();
    return showError(tr('errNoToken'));
  }
  showError('');
  const btn = $('suggestBtn');
  btn.disabled = true;
  btn.textContent = tr('suggesting');
  try {
    const existing = getPrompts();
    const room = MAX_PROMPTS - existing.length;
    const { prompts } = await api('/api/suggest', {
      method: 'POST',
      body: JSON.stringify({ image: imageDataUrl, count: Math.min(room || MAX_PROMPTS, 4) }),
    });
    // Fill empty boxes first, then add new ones; if all are full, replace them.
    setPrompts(room > 0 ? [...existing, ...prompts].slice(0, MAX_PROMPTS) : prompts);
    if (videoCount * getPrompts().length > MAX_TOTAL) setCount(1);
    $('translate').checked = true;
  } catch (err) {
    showError(err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = tr('suggestBtn');
  }
}

async function onSubmit(event) {
  event.preventDefault();
  showError('');
  const m = currentModel();
  const prompts = getPrompts();
  if (!prompts.length) return showError(tr('errNoPrompt'));
  if (!serverHasToken && !token()) {
    openSettings();
    return showError(tr('errNoToken'));
  }

  const btn = $('generateBtn');
  btn.disabled = true;
  btn.textContent = tr('sending');
  try {
    const result = await api('/api/jobs', {
      method: 'POST',
      body: JSON.stringify({
        model: m.id,
        prompts,
        count: videoCount,
        translate: $('translate').checked,
        aspectRatio: $('aspectRatio').value,
        duration: $('duration').value,
        resolution: $('resolution').value,
        negativePrompt: m.negativePrompt ? $('negativePrompt').value : '',
        seed: m.seed ? $('seed').value : '',
        audio: $('audio').checked,
        image: m.startImage ? imageDataUrl : null,
      }),
    });
    for (const job of result.jobs.slice().reverse()) upsertJob(job, true);
    for (const job of result.jobs) poll(job.id);
    if (result.failed) {
      alert(tr('partialFail', { ok: result.jobs.length, fail: result.failed, msg: result.failMessage || '' }));
    }
    switchTab('videosView');
    window.scrollTo({ top: 0 });
  } catch (err) {
    showError(err.message);
  } finally {
    btn.disabled = false;
    updateTotal();
  }
}

// ---------- tabs ----------

function switchTab(viewId) {
  for (const tab of document.querySelectorAll('.tab')) tab.classList.toggle('active', tab.dataset.tab === viewId);
  $('createView').hidden = viewId !== 'createView';
  $('videosView').hidden = viewId !== 'videosView';
}

function updateActiveBadge() {
  const n = [...jobs.values()].filter((j) => ACTIVE.has(j.status)).length;
  $('activeBadge').textContent = n;
  $('activeBadge').hidden = n === 0;
}

function toast(message) {
  const el = $('toast');
  el.textContent = message;
  el.hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => (el.hidden = true), 3500);
  if (navigator.vibrate) navigator.vibrate(120);
}

// ---------- results ----------

function elapsed(job) {
  const end = job.completedAt ? new Date(job.completedAt) : new Date();
  const s = Math.max(0, Math.round((end - new Date(job.createdAt)) / 1000));
  return s < 60 ? `${s}s` : `${Math.floor(s / 60)}m ${s % 60}s`;
}

function aspectCss(job) {
  const ar = job.input?.aspect_ratio || (job.input?.size ? job.input.size.replace('*', ':') : '16:9');
  const [w, h] = ar.split(':').map(Number);
  return w && h ? `${w} / ${h}` : '16 / 9';
}

function jobError(job) {
  if (job.errorCode) return [tr(job.errorCode), job.errorDetail].filter(Boolean).join(' ');
  return job.error || '';
}

function statusWord(status) {
  return tr(`status_${status}`) || status;
}

async function shareVideo(job, src) {
  try {
    const blob = await (await fetch(src, { credentials: 'same-origin' })).blob();
    const file = new File([blob], `video-${job.id.slice(0, 8)}.mp4`, { type: blob.type || 'video/mp4' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file] });
    } else {
      await navigator.share({ url: new URL(src, location.href).href });
    }
  } catch (err) {
    if (err.name !== 'AbortError') alert(err.message);
  }
}

function button(label, className, onClick) {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = label;
  if (className) b.className = className;
  b.onclick = onClick;
  return b;
}

function renderJob(job) {
  const el = document.createElement('article');
  el.className = 'job';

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
      t.textContent = `${statusWord(job.status)}… ${elapsed(job)}`;
      status.append(t);
    } else {
      status.textContent = statusWord(job.status);
    }
    media.append(status);
  }

  const body = document.createElement('div');
  body.className = 'body';

  const meta = document.createElement('div');
  meta.className = 'meta';
  const badge = document.createElement('span');
  badge.className = `badge ${job.status}`;
  badge.textContent = statusWord(job.status);
  const details = [
    job.modelLabel,
    job.input?.duration && `${job.input.duration}s`,
    job.input?.aspect_ratio || job.input?.size,
    job.input?.resolution,
    job.hasImage && tr('fromImage'),
  ].filter(Boolean).join(' · ');
  meta.append(badge, ` ${details}`);

  const prompt = document.createElement('p');
  prompt.className = 'prompt';
  prompt.textContent = job.originalPrompt || job.prompt;
  body.append(meta, prompt);

  if (job.originalPrompt) {
    const en = document.createElement('p');
    en.className = 'english';
    en.textContent = `${tr('englishPrompt')}: ${job.prompt}`;
    body.append(en);
  }

  const errorText = jobError(job);
  if (errorText && job.status !== 'canceled') {
    const err = document.createElement('p');
    err.className = 'err';
    err.textContent = errorText;
    body.append(err);
  }

  const actions = document.createElement('div');
  actions.className = 'actions';
  if (job.status === 'succeeded' && src) {
    const dl = document.createElement('a');
    dl.href = src;
    dl.download = `video-${job.id.slice(0, 8)}.mp4`;
    dl.textContent = `⬇ ${tr('download')}`;
    actions.append(dl);
    if (navigator.share) actions.append(button(`↗ ${tr('share')}`, '', () => shareVideo(job, src)));
  }
  actions.append(
    button(`↺ ${tr('reuse')}`, '', () => {
      setPrompts([job.originalPrompt || job.prompt]);
      $('translate').checked = Boolean(job.originalPrompt);
      if (models.some((m) => m.id === job.model)) {
        $('model').value = job.model;
        applyModel();
      }
      switchTab('createView');
      window.scrollTo({ top: 0 });
    }),
  );

  if (ACTIVE.has(job.status)) {
    const cancel = button(tr('cancel'), 'danger', async () => {
      cancel.disabled = true;
      try {
        const { job: updated } = await api(`/api/jobs/${job.id}/cancel`, { method: 'POST' });
        upsertJob(updated);
      } catch (err) {
        alert(err.message);
        cancel.disabled = false;
      }
    });
    actions.append(cancel);
  } else {
    actions.append(
      button(tr('delete'), 'danger', async () => {
        if (!confirm(tr('confirmDelete'))) return;
        try {
          await api(`/api/jobs/${job.id}`, { method: 'DELETE' });
          cards.get(job.id)?.el.remove();
          cards.delete(job.id);
          jobs.delete(job.id);
          updateEmpty();
        } catch (err) {
          alert(err.message);
        }
      }),
    );
  }
  body.append(actions);

  el.append(media, body);
  return el;
}

function upsertJob(job, prepend = false) {
  if (!job) return;
  jobs.set(job.id, job);
  const existing = cards.get(job.id);
  const key = `${job.status}|${job.video || job.remoteUrl || ''}|${job.errorCode || job.error || ''}`;
  if (existing && existing.key === key) {
    // Only the timer changes; rebuilding would restart a playing video.
    const t = existing.el.querySelector('.elapsed');
    if (t) t.textContent = `${statusWord(job.status)}… ${elapsed(job)}`;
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
  $('jobCount').textContent = cards.size ? tr('count', { n: cards.size }) : '';
  updateActiveBadge();
}

async function poll(id) {
  if (polling.has(id)) return;
  polling.add(id);
  let failures = 0;
  while (cards.has(id)) {
    await new Promise((r) => setTimeout(r, POLL_MS));
    try {
      const before = jobs.get(id)?.status;
      const { job } = await api(`/api/jobs/${id}`);
      failures = 0;
      upsertJob(job);
      if (job.status === 'succeeded' && job.video && before !== 'succeeded') toast(tr('doneToast'));
      if (!ACTIVE.has(job.status) && (job.status !== 'succeeded' || job.video)) break;
    } catch (err) {
      failures += 1;
      if (failures >= 5) {
        const p = document.createElement('p');
        p.className = 'err';
        p.textContent = tr('pollError', { msg: err.message });
        cards.get(id)?.el.querySelector('.body')?.append(p);
        break;
      }
    }
  }
  polling.delete(id);
}

// ---------- home screen shortcut ----------

const INSTALL_DISMISSED = 'installDismissed';
let installPrompt = null; // Chrome/Android's own install dialog, kept for the Pasang button
let installMode = null; // 'prompt' | 'ios' | 'android'
let installReady = false;

// Chrome can fire this before the app has finished loading, so listen straight away.
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  installPrompt = e;
  if (installReady && (!$('installCard').hidden || !localStorage.getItem(INSTALL_DISMISSED))) showInstallCard();
});

function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
}

function isIos() {
  return /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

function renderInstallCard() {
  if (!installMode) return;
  const steps = { prompt: 'installAndroid', ios: 'installIos', android: 'installAndroidManual' }[installMode];
  $('installSteps').textContent = tr(steps);
  $('installBtn').hidden = installMode !== 'prompt';
}

function showInstallCard(force = false) {
  if (isStandalone()) return;
  if (!force && localStorage.getItem(INSTALL_DISMISSED)) return;
  installMode = installPrompt ? 'prompt' : isIos() ? 'ios' : 'android';
  renderInstallCard();
  $('installCard').hidden = false;
}

function hideInstallCard() {
  $('installCard').hidden = true;
  localStorage.setItem(INSTALL_DISMISSED, '1');
}

function setupInstall() {
  installReady = true;
  if (installPrompt) showInstallCard();
  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    hideInstallCard();
  });
  $('installBtn').addEventListener('click', async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    installPrompt = null;
    if (outcome === 'accepted') hideInstallCard();
    else showInstallCard(true);
  });
  $('installClose').addEventListener('click', hideInstallCard);
  $('installHowBtn').addEventListener('click', () => {
    $('settings').close();
    switchTab('createView');
    showInstallCard(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  // iPhone has no install event; Android over plain http may not fire one either.
  if (isIos()) showInstallCard();
  else setTimeout(() => { if (!installPrompt && /Android/.test(navigator.userAgent)) showInstallCard(); }, 3000);
}

// ---------- settings ----------

function openSettings() {
  $('langSelect').value = lang;
  $('tokenInput').value = token();
  $('tokenHint').textContent = serverHasToken ? tr('tokenHintServer') : tr('tokenHintLocal');
  $('logoutBtn').hidden = !authRequired;
  $('installHowBtn').hidden = isStandalone();
  $('settings').showModal();
}

function updateBanner() {
  $('tokenBanner').hidden = serverHasToken || Boolean(token());
}


// ---------- start ----------

function wireEvents() {
  $('loginForm').addEventListener('submit', onLogin);
  $('addPrompt').addEventListener('click', () => {
    addPromptBox('', true);
    updateTotal();
  });
  $('suggestBtn').addEventListener('click', suggestFromImage);
  for (const b of document.querySelectorAll('[data-property]')) {
    b.addEventListener('click', () => usePropertyPrompts(b.dataset.property));
  }
  for (const b of $('countPicker').querySelectorAll('button')) {
    b.addEventListener('click', () => setCount(Number(b.dataset.count)));
  }
  $('model').addEventListener('change', applyModel);
  $('genForm').addEventListener('submit', onSubmit);
  $('image').addEventListener('change', (e) => setImage(e.target.files[0]));
  $('clearImage').addEventListener('click', clearImage);
  $('settingsBtn').addEventListener('click', openSettings);
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-open-settings]')) openSettings();
  });
  for (const tab of document.querySelectorAll('.tab')) {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
  }

  for (const [code, dict] of Object.entries(LANGS)) {
    const opt = document.createElement('option');
    opt.value = code;
    opt.textContent = `${dict.langName} (${dict.langRegion})`;
    $('langSelect').append(opt);
  }
  $('settings').addEventListener('close', () => {
    if ($('settings').returnValue !== 'save') return;
    const value = $('tokenInput').value.trim();
    if (value) localStorage.setItem(TOKEN_KEY, value);
    else localStorage.removeItem(TOKEN_KEY);
    if ($('langSelect').value !== lang) setLang($('langSelect').value);
    updateBanner();
  });
  $('logoutBtn').addEventListener('click', async () => {
    $('settings').close();
    await fetch('/api/logout', { method: 'POST' });
    showLogin();
  });
}

async function init() {
  wireEvents();
  setPrompts(['']);
  applyI18n();

  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }

  try {
    const session = await api('/api/session');
    authRequired = session.authRequired;
    if (authRequired && !session.authed) await showLogin();
    if (!lang) await showLangPicker();

    const config = await api('/api/config');
    models = config.models;
    serverHasToken = config.serverHasToken;
    fillSelect($('model'), models.map((m) => m.id), (id) => models.find((m) => m.id === id).label, localStorage.getItem('model'));
    applyModel();
    applyI18n();
    updateBanner();
    $('appView').hidden = false;
    started = true;
    setupInstall();

    const { jobs: list } = await api('/api/jobs');
    for (const job of list) upsertJob(job);
    for (const job of list) {
      if (ACTIVE.has(job.status) || (job.status === 'succeeded' && !job.video)) poll(job.id);
    }
  } catch (err) {
    $('appView').hidden = false;
    showError(tr('errLoad', { msg: err.message }));
  }
  updateEmpty();
}

init();
