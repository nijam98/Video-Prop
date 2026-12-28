'use strict';
// Tab "Post": sambung akaun, tulis post, jadualkan dan lihat statusnya.
// Dimuatkan sebelum app.js; $, tr, api, button dan lain-lain datang dari sana.

const PLATFORMS = {
  tiktok: { label: 'TikTok', vars: 'TIKTOK_CLIENT_KEY, TIKTOK_CLIENT_SECRET' },
  threads: { label: 'Threads', vars: 'THREADS_APP_ID, THREADS_APP_SECRET' },
  facebook: { label: 'Facebook Page', vars: 'FACEBOOK_APP_ID, FACEBOOK_APP_SECRET' },
};
const PICKED_KEY = 'postPlatforms';
const POSTS_POLL_MS = 4000;
const UNFINISHED = new Set(['waiting', 'sending', 'processing']);

let social = null; // reply from /api/social
let posts = [];
let postsKey = '';
let creator = null; // what the TikTok account allows right now
let creatorError = '';
let uploadedVideo = null; // { upload, video } from the phone
let picked = new Set();
let whenLater = false;
let uploadRequest = null;

// ---------- accounts ----------

async function loadSocial() {
  social = await api('/api/social');
  const saved = JSON.parse(localStorage.getItem(PICKED_KEY) || 'null');
  const connected = Object.keys(PLATFORMS).filter((p) => social.platforms[p].connected);
  picked = new Set(connected.filter((p) => !saved || saved.includes(p)));
  renderAccounts();
  renderPlatformPicker();
  if (!social.platforms.tiktok.connected) creator = null;
  else if (!creator) loadCreator();
}

async function loadCreator() {
  creatorError = '';
  try {
    creator = (await api('/api/social/tiktok/creator')).creator;
  } catch (err) {
    creator = null;
    creatorError = err.message;
  }
  renderTiktok();
}

function element(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function renderAccounts() {
  const box = $('accounts');
  const open = new Set([...box.querySelectorAll('details[open]')].map((d) => d.dataset.platform));
  box.innerHTML = '';
  if (!social) return;
  for (const [id, info] of Object.entries(PLATFORMS)) {
    const p = social.platforms[id];
    const row = element('div', 'account');
    const text = element('div', 'account-text');
    text.append(element('strong', '', info.label));
    text.append(element('small', p.connected ? 'ok' : 'muted', p.connected ? p.name : tr(p.configured ? 'notConnected' : 'notConfigured')));
    row.append(text);

    if (p.connected) row.append(button(tr('disconnect'), 'link danger-link', () => disconnectAccount(id)));
    else if (p.configured && social.hasPublicUrl) row.append(button(tr('connect'), 'primary small-btn', (e) => connectAccount(id, e.target)));
    box.append(row);

    if (p.pages && p.pages.length > 1) {
      const label = element('label', 'field');
      label.append(element('span', '', tr('pageLabel')));
      const select = document.createElement('select');
      for (const page of p.pages) select.append(new Option(page.name, page.id, false, page.id === p.pageId));
      select.onchange = async () => {
        try {
          social = await api('/api/social/facebook/page', { method: 'POST', body: JSON.stringify({ id: select.value }) });
        } catch (err) {
          alert(err.message);
        }
        renderAccounts();
      };
      label.append(select);
      box.append(label);
    }

    if (!p.connected && !(p.configured && social.hasPublicUrl)) {
      const how = element('details', 'setup');
      how.dataset.platform = id;
      how.open = open.has(id);
      how.append(element('summary', '', tr('setupHow')));
      if (!social.hasPublicUrl) how.append(element('p', '', tr('setupNoUrl')));
      how.append(element('p', '', tr('setupSteps', { p: info.label, vars: info.vars })));
      how.append(element('code', '', p.redirectUri));
      box.append(how);
    }
  }
}

async function connectAccount(id, btn) {
  btn.disabled = true;
  try {
    const { url } = await api(`/api/social/${id}/connect`, { method: 'POST' });
    location.href = url;
  } catch (err) {
    alert(err.message);
  }
  btn.disabled = false;
}

async function disconnectAccount(id) {
  if (!confirm(tr('confirmDisconnect', { p: PLATFORMS[id].label }))) return;
  try {
    await api(`/api/social/${id}`, { method: 'DELETE' });
    creator = null;
    await loadSocial();
  } catch (err) {
    alert(err.message);
  }
}

// ---------- composer ----------

function renderPlatformPicker() {
  const box = $('platformPicker');
  box.innerHTML = '';
  for (const [id, info] of Object.entries(PLATFORMS)) {
    const connected = Boolean(social && social.platforms[id].connected);
    const b = button(info.label, `chip${picked.has(id) ? ' on' : ''}`, () => {
      if (picked.has(id)) picked.delete(id);
      else picked.add(id);
      localStorage.setItem(PICKED_KEY, JSON.stringify([...picked]));
      renderPlatformPicker();
    });
    b.disabled = !connected;
    b.setAttribute('aria-pressed', String(picked.has(id)));
    box.append(b);
  }
  renderTiktok();
  updateCaptionCount();
}

function renderTiktok() {
  const show = picked.has('tiktok');
  $('tiktokBox').hidden = !show;
  if (!show) return;
  $('tiktokName').textContent = creatorError || (creator ? `TikTok: ${creator.nickname || ''}` : 'TikTok');
  $('tiktokName').classList.toggle('error', Boolean(creatorError));

  // TikTok's rules: the choices come from the account, and none is chosen in advance.
  const select = $('tiktokPrivacy');
  const current = select.value;
  select.innerHTML = '';
  const first = new Option(tr('privacyPick'), '');
  first.disabled = true;
  select.append(first);
  const paid = $('paidBrand').checked;
  for (const value of ['DRAFT', ...(creator ? creator.privacy : [])]) {
    const opt = new Option(tr(`privacy_${value}`), value);
    opt.disabled = paid && value === 'SELF_ONLY';
    select.append(opt);
  }
  const usable = [...select.options].some((o) => o.value === current && !o.disabled);
  select.value = usable ? current : '';

  const draft = select.value === 'DRAFT';
  $('draftHint').hidden = !draft;
  $('tiktokOptions').hidden = draft;
  for (const [id, off] of [['allowComment', 'commentDisabled'], ['allowDuet', 'duetDisabled'], ['allowStitch', 'stitchDisabled']]) {
    $(id).disabled = Boolean(creator && creator[off]);
    if ($(id).disabled) $(id).checked = false;
  }
  $('musicNote').innerHTML = tr(paid ? 'musicPaidHtml' : 'musicHtml');
}

function selectedJob() {
  const value = $('postVideo').value;
  return value.startsWith('job:') ? jobs.get(value.slice(4)) : null;
}

function renderVideoOptions() {
  const select = $('postVideo');
  const current = select.value;
  select.innerHTML = '';
  select.append(new Option(tr('noVideoOption'), ''));
  if (uploadedVideo) select.append(new Option(tr('uploadedOption'), 'upload'));
  const ready = [...jobs.values()]
    .filter((j) => ACTIVE.has(j.status) || j.status === 'succeeded')
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  for (const job of ready) {
    const text = (job.originalPrompt || job.prompt).slice(0, 60);
    select.append(new Option(job.video ? text : `(${tr('videoNotReady')}) ${text}`, `job:${job.id}`));
  }
  select.value = [...select.options].some((o) => o.value === current) ? current : '';
  renderVideoPreview();
}

function renderVideoPreview() {
  const job = selectedJob();
  const src = $('postVideo').value === 'upload' ? uploadedVideo.video : job && job.video;
  const video = $('postPreview');
  if (src) {
    if (video.getAttribute('src') !== src) video.src = src;
  } else video.removeAttribute('src');
  video.hidden = !src;
  $('waitsNote').hidden = !job || Boolean(job.video);
}

// Only when the person picks another video, so a choice they made is not undone.
function onVideoPicked() {
  $('aiLabel').checked = Boolean(selectedJob());
  renderVideoPreview();
}

function updateCaptionCount() {
  const text = $('caption').value.trim();
  const { CAPTION_MAX, captionLength } = window.LIMITS;
  const box = $('captionCount');
  box.innerHTML = '';
  for (const id of picked) {
    const n = captionLength(id, text);
    box.append(element('span', n > CAPTION_MAX[id] ? 'over' : '', `${PLATFORMS[id].label} ${n}/${CAPTION_MAX[id]}`));
  }
}

function setWhen(later) {
  whenLater = later;
  $('whenNow').classList.toggle('on', !later);
  $('whenLater').classList.toggle('on', later);
  $('whenNow').setAttribute('aria-checked', String(!later));
  $('whenLater').setAttribute('aria-checked', String(later));
  $('whenTime').hidden = !later;
  $('postSubmit').textContent = tr(later ? 'postLater' : 'postNow');
  if (later && !$('whenTime').value) {
    const d = new Date(Date.now() + 3600000);
    $('whenTime').value = new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  }
}

function showPostError(message) {
  $('postError').textContent = message || '';
  $('postError').hidden = !message;
}

// XMLHttpRequest because fetch cannot report upload progress.
function uploadVideo(file) {
  if (!file) return;
  showPostError('');
  const label = $('uploadLabel');
  const xhr = new XMLHttpRequest();
  uploadRequest = xhr;
  const progress = (n) => (label.textContent = tr('uploading', { n }));
  progress(0);
  $('postSubmit').disabled = true;
  xhr.open('POST', '/api/uploads');
  // Some phones leave the type empty, so fall back to the file name.
  xhr.setRequestHeader('Content-Type', file.type || (/\.mov$/i.test(file.name) ? 'video/quicktime' : 'video/mp4'));
  xhr.setRequestHeader('X-Lang', lang || DEFAULT_LANG);
  xhr.upload.onprogress = (e) => e.lengthComputable && progress(Math.round((e.loaded / e.total) * 100));
  xhr.onloadend = () => {
    if (uploadRequest !== xhr) return;
    uploadRequest = null;
    $('postSubmit').disabled = false;
    $('uploadInput').value = '';
    label.textContent = tr('uploadVideo');
    let data = {};
    try {
      data = JSON.parse(xhr.responseText);
    } catch { /* no answer: handled below */ }
    if (xhr.status !== 201) return showPostError(data.error || tr('errLoad', { msg: xhr.status || 'network' }));
    uploadedVideo = data;
    renderVideoOptions();
    $('postVideo').value = 'upload';
    onVideoPicked();
  };
  xhr.send(file);
}

async function captionWithAi() {
  const job = selectedJob();
  const about = [$('caption').value.trim(), job && (job.originalPrompt || job.prompt)].filter(Boolean).join('\n');
  showPostError('');
  if (!about) return showPostError(tr('e_captionAbout'));
  const btn = $('captionAi');
  btn.disabled = true;
  btn.textContent = tr('suggesting');
  try {
    $('caption').value = (await api('/api/caption', { method: 'POST', body: JSON.stringify({ about }) })).caption;
    updateCaptionCount();
  } catch (err) {
    showPostError(err.message);
  }
  btn.disabled = false;
  btn.textContent = tr('captionAi');
}

async function onPostSubmit(event) {
  event.preventDefault();
  showPostError('');
  const video = $('postVideo').value;
  const time = new Date($('whenTime').value);
  if (whenLater && Number.isNaN(time.getTime())) return showPostError(tr('e_badTime'));
  $('postSubmit').disabled = true;
  try {
    await api('/api/posts', {
      method: 'POST',
      body: JSON.stringify({
        platforms: [...picked],
        caption: $('caption').value,
        ai: $('aiLabel').checked,
        jobId: video.startsWith('job:') ? video.slice(4) : undefined,
        upload: video === 'upload' ? uploadedVideo.upload : undefined,
        scheduledAt: whenLater ? time.toISOString() : undefined,
        tiktok: {
          privacy: $('tiktokPrivacy').value,
          comment: $('allowComment').checked,
          duet: $('allowDuet').checked,
          stitch: $('allowStitch').checked,
          ownBrand: $('ownBrand').checked,
          paidBrand: $('paidBrand').checked,
        },
      }),
    });
    toast(tr(whenLater ? 'postScheduled' : 'postSaved'));
    resetComposer();
    await loadPosts();
    $('postsTitle').scrollIntoView({ behavior: 'smooth' });
  } catch (err) {
    showPostError(err.message);
  }
  $('postSubmit').disabled = false;
}

function resetComposer() {
  uploadedVideo = null;
  $('postForm').reset();
  $('whenTime').value = '';
  setWhen(false);
  renderVideoOptions();
  renderPlatformPicker();
}

// ---------- list of posts ----------

function targetStatus(post, target) {
  if (target.status === 'waiting' && post.scheduledAt && new Date(post.scheduledAt) > new Date()) return 'scheduled';
  return target.status;
}

function renderPost(post) {
  const el = element('article', 'post');
  const all = Object.values(post.targets);
  const when = new Date(post.scheduledAt || post.createdAt).toLocaleString('ms-MY', { dateStyle: 'medium', timeStyle: 'short' });
  el.append(element('div', 'meta', `${post.scheduledAt ? '🗓' : ''} ${when}${post.jobId || post.upload ? ' · 🎬' : ''}`.trim()));
  if (post.caption) el.append(element('p', 'prompt', post.caption));

  for (const [id, target] of Object.entries(post.targets)) {
    const status = targetStatus(post, target);
    const row = element('div', 'target');
    const name = element('span', 'target-name', PLATFORMS[id].label);
    if (target.accountName && target.accountName !== PLATFORMS[id].label) name.append(element('small', 'muted', ` ${target.accountName}`));
    row.append(name, element('span', `badge ps-${status}`, tr(`ps_${status}`)));
    if (target.url && /^https:\/\//.test(target.url)) {
      const a = element('a', '', tr('openPost'));
      a.href = target.url;
      a.target = '_blank';
      a.rel = 'noopener';
      row.append(a);
    }
    el.append(row);
    if (status === 'draft') el.append(element('p', 'hint', tr('draftHint')));
    if (target.errorKey) el.append(element('p', 'err', [tr(target.errorKey), target.errorDetail].filter(Boolean).join(' ')));
  }

  const actions = element('div', 'actions');
  if (all.some((t) => t.status === 'draft') && post.caption) {
    actions.append(
      button(tr('copyCaption'), '', async (e) => {
        try {
          await navigator.clipboard.writeText(post.caption);
          e.target.textContent = tr('copied');
        } catch (err) {
          alert(err.message);
        }
      }),
    );
  }
  const act = (path, options) => async () => {
    try {
      await api(`/api/posts/${post.id}${path}`, options);
    } catch (err) {
      alert(err.message);
    }
    loadPosts();
  };
  if (all.some((t) => t.status === 'failed')) {
    const unsure = Object.keys(post.targets).filter((id) => ['se_unsure', 'se_timeout'].includes(post.targets[id].errorKey));
    const send = act('/retry', { method: 'POST' });
    actions.append(
      button(`↺ ${tr('retry')}`, '', () => {
        if (!unsure.length || confirm(tr('confirmRetry', { p: unsure.map((id) => PLATFORMS[id].label).join(', ') }))) send();
      }),
    );
  }
  if (!all.some((t) => t.status === 'sending' || t.status === 'processing')) {
    const waiting = all.some((t) => t.status === 'waiting');
    const remove = act('', { method: 'DELETE' });
    actions.append(
      button(tr(waiting ? 'cancelPost' : 'removePost'), 'danger', () => {
        if (!waiting || confirm(tr('confirmCancelPost'))) remove();
      }),
    );
  }
  if (actions.childElementCount) el.append(actions);
  return el;
}

function renderPosts() {
  $('posts').replaceChildren(...posts.map(renderPost));
  $('postsEmpty').hidden = posts.length > 0;
}

async function loadPosts() {
  posts = (await api('/api/posts')).posts;
  // Statuses only: skip redrawing when nothing the person can see has changed.
  const key = JSON.stringify(posts.map((p) => [p.id, Object.entries(p.targets).map(([id, t]) => [id, targetStatus(p, t), t.url, t.errorKey, t.errorDetail])]));
  if (key === postsKey) return;
  postsKey = key;
  renderPosts();
}

// ---------- wiring ----------

function openComposer(jobId) {
  switchTab('postView');
  if (jobId) {
    $('postVideo').value = `job:${jobId}`;
    onVideoPicked();
  }
  window.scrollTo({ top: 0 });
}

function onPostTabShown() {
  renderVideoOptions();
  loadSocial().catch((err) => showPostError(err.message));
  loadPosts().catch(() => {});
}

function applyPostI18n() {
  renderAccounts();
  renderPlatformPicker();
  renderVideoOptions();
  setWhen(whenLater);
  renderPosts();
}

function wirePostEvents() {
  $('postForm').addEventListener('submit', onPostSubmit);
  $('postVideo').addEventListener('change', onVideoPicked);
  $('uploadInput').addEventListener('change', (e) => uploadVideo(e.target.files[0]));
  $('caption').addEventListener('input', updateCaptionCount);
  $('captionAi').addEventListener('click', captionWithAi);
  $('tiktokPrivacy').addEventListener('change', renderTiktok);
  $('paidBrand').addEventListener('change', renderTiktok);
  $('whenNow').addEventListener('click', () => setWhen(false));
  $('whenLater').addEventListener('click', () => setWhen(true));
  // Coming back from TikTok/Threads/Facebook: show the new connection.
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !$('postView').hidden && started) onPostTabShown();
  });
  setInterval(() => {
    const active = posts.some((p) => Object.values(p.targets).some((t) => UNFINISHED.has(t.status)));
    if (active && !document.hidden && !$('postView').hidden && !$('appView').hidden) loadPosts().catch(() => {});
  }, POSTS_POLL_MS);
}
