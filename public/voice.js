'use strict';

// Tab Suara: skrip Melayu -> MP3 dengan ElevenLabs Eleven v4.
// Uses $, tr, api, button, toast and shareFile from app.js, which loads after this file.
const Voice = (() => {
  const VOICE_KEY = 'voice';
  // Eleven v4 reads emotions written in square brackets. Same order as voiceTags in i18n.js.
  const TAGS = ['[excited]', '[whispering]', '[laughing]', '[sigh]', '[sad]', '[angry]'];
  const STABILITY = [0.3, 0.5, 0.8]; // same order as styles in i18n.js

  let voices = [];
  let clips = [];
  let creditsLeft = null;
  let loaded = false;
  let loading = false;
  let busy = false;
  const preview = new Audio();

  function showError(message) {
    $('voiceError').textContent = message || '';
    $('voiceError').hidden = !message;
  }

  function updateCount() {
    const parts = [tr('scriptCount', { n: $('script').value.trim().length })];
    if (creditsLeft !== null) parts.push(tr('creditsLeft', { n: creditsLeft }));
    $('scriptCount').textContent = parts.join(' · ');
  }

  function renderVoices() {
    const select = $('voice');
    const chosen = select.value || localStorage.getItem(VOICE_KEY);
    select.innerHTML = '';
    const groups = [
      ['voiceGroupMalay', voices.filter((v) => v.malay && !v.locked)],
      ['voiceGroupOther', voices.filter((v) => !v.malay && !v.locked)],
      ['voiceGroupLocked', voices.filter((v) => v.locked)],
    ];
    for (const [label, list] of groups) {
      if (!list.length) continue;
      const group = document.createElement('optgroup');
      group.label = tr(label);
      for (const v of list) {
        const opt = document.createElement('option');
        opt.value = v.id;
        opt.textContent = v.name;
        opt.disabled = v.locked;
        group.append(opt);
      }
      select.append(group);
    }
    if (voices.some((v) => v.id === chosen && !v.locked)) select.value = chosen;
    $('voiceLocked').hidden = !voices.some((v) => v.locked);
    updatePreview();
  }

  function currentVoice() {
    return voices.find((v) => v.id === $('voice').value);
  }

  function updatePreview() {
    preview.pause();
    $('previewVoice').hidden = !currentVoice()?.preview;
  }

  function insertTag(tag) {
    const box = $('script');
    const before = box.value.slice(0, box.selectionStart);
    const gap = before && !/\s$/.test(before) ? ' ' : '';
    box.setRangeText(`${gap}${tag} `, box.selectionStart, box.selectionEnd, 'end');
    box.focus();
    updateCount();
  }

  function applyI18n() {
    const tags = $('voiceTags');
    tags.innerHTML = '';
    tr('voiceTags').forEach((label, i) => tags.append(button(label, 'chip', () => insertTag(TAGS[i]))));

    const chosen = $('stability').value || '0.5';
    $('stability').innerHTML = '';
    tr('styles').forEach((label, i) => $('stability').append(new Option(label, STABILITY[i])));
    $('stability').value = chosen;

    $('voiceBtn').textContent = tr(busy ? 'makingVoice' : 'makeVoice');
    renderVoices();
    renderClips();
    updateCount();
  }

  function renderClip(clip) {
    const el = document.createElement('article');
    el.className = 'job';
    const body = document.createElement('div');
    body.className = 'body';

    const audio = document.createElement('audio');
    audio.src = clip.audio;
    audio.controls = true;
    audio.preload = 'metadata';
    const meta = document.createElement('div');
    meta.className = 'meta';
    meta.textContent = clip.voiceName;
    const text = document.createElement('p');
    text.className = 'prompt';
    text.textContent = clip.text;

    const actions = document.createElement('div');
    actions.className = 'actions';
    const dl = document.createElement('a');
    dl.href = clip.audio;
    dl.download = `suara-${clip.id.slice(0, 8)}.mp3`;
    dl.textContent = `⬇ ${tr('download')}`;
    actions.append(dl);
    if (navigator.share) {
      actions.append(button(`↗ ${tr('share')}`, '', () => shareFile(clip.audio, dl.download, 'audio/mpeg')));
    }
    actions.append(
      button(`↺ ${tr('reuse')}`, '', () => {
        $('script').value = clip.text;
        if (voices.some((v) => v.id === clip.voiceId && !v.locked)) $('voice').value = clip.voiceId;
        $('stability').value = String(clip.stability);
        updatePreview();
        updateCount();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }),
      button(tr('delete'), 'danger', async () => {
        if (!confirm(tr('confirmDeleteVoice'))) return;
        try {
          await api(`/api/speech/${clip.id}`, { method: 'DELETE' });
          clips = clips.filter((c) => c !== clip);
          el.remove();
          $('voiceEmpty').hidden = clips.length > 0;
        } catch (err) {
          alert(err.message);
        }
      }),
    );
    body.append(audio, meta, text, actions);
    el.append(body);
    return el;
  }

  function renderClips() {
    $('clips').replaceChildren(...clips.map(renderClip));
    $('voiceEmpty').hidden = clips.length > 0;
  }

  async function loadVoices() {
    ({ voices, creditsLeft } = await api('/api/voices'));
    renderVoices();
    updateCount();
  }

  // Loaded the first time the tab is opened; a failed load is tried again next time.
  async function open() {
    if (loaded || loading) return;
    loading = true;
    showError('');
    try {
      ({ clips } = await api('/api/speech'));
      renderClips();
      await loadVoices();
      loaded = true;
    } catch (err) {
      showError(err.message);
    } finally {
      loading = false;
    }
  }

  async function onSubmit(event) {
    event.preventDefault();
    if (busy) return;
    showError('');
    const text = $('script').value.trim();
    const voice = currentVoice();
    if (!text) return showError(tr('errNoScript'));
    if (!voice) return showError(tr('e_badVoice'));
    preview.pause();
    busy = true;
    $('voiceBtn').disabled = true;
    $('voiceBtn').textContent = tr('makingVoice');
    try {
      const { clip } = await api('/api/speech', {
        method: 'POST',
        body: JSON.stringify({ text, voiceId: voice.id, voiceName: voice.name, stability: Number($('stability').value) }),
      });
      clips.unshift(clip);
      // Add only the new card, so a clip that is playing keeps playing.
      const el = renderClip(clip);
      $('clips').prepend(el);
      $('voiceEmpty').hidden = true;
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      loadVoices().catch(() => {}); // refresh the credits
    } catch (err) {
      showError(err.message);
    } finally {
      busy = false;
      $('voiceBtn').disabled = false;
      $('voiceBtn').textContent = tr('makeVoice');
    }
  }

  function wire() {
    $('voiceForm').addEventListener('submit', onSubmit);
    $('script').addEventListener('input', updateCount);
    $('voice').addEventListener('change', () => {
      localStorage.setItem(VOICE_KEY, $('voice').value);
      updatePreview();
    });
    $('previewVoice').addEventListener('click', () => {
      const voice = currentVoice();
      if (!voice?.preview) return;
      if (!preview.paused) return preview.pause();
      preview.src = voice.preview;
      preview.play().catch((err) => {
        if (err.name !== 'AbortError') showError(err.message);
      });
    });
  }

  return { applyI18n, open, wire };
})();
