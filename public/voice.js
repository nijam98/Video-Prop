'use strict';

// Tab Suara: skrip Melayu -> MP3 dengan ElevenLabs Eleven v4.
// Uses $, tr, api, button, toast and shareFile from app.js, which loads after this file.
const Voice = (() => {
  const VOICE_KEY = 'voice';
  // Eleven v4 reads emotions written in square brackets. Same order as voiceTags in i18n.js.
  const TAGS = ['[excited]', '[whispering]', '[laughing]', '[sigh]', '[sad]', '[angry]'];
  const STABILITY = [0.3, 0.5, 0.8]; // same order as styles in i18n.js

  // Voice descriptions work best in English. Same order as labIdeas in i18n.js.
  const LAB_IDEAS = [
    'A warm Malay woman in her late 20s with a friendly, natural conversational tone and clear studio audio.',
    'A confident Malay man in his 30s with a deep, smooth voice for advertisements, steady pace, studio quality.',
    'A gentle Malay grandmother in her 70s with a soft, slightly raspy voice, telling a story slowly and lovingly.',
    'An energetic Malay man in his early 20s, fast and playful, like a social media creator talking to fans.',
    'A calm Malay male news reader in his 40s with a formal, authoritative voice and precise pronunciation.',
  ];

  let voices = [];
  let slotsLeft = null;
  let labSample = ''; // the sample text we filled in, so the owner's own text is never replaced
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

    const lab = [tr('labCost', { n: $('labText').value.trim().length })];
    if (creditsLeft !== null) lab.push(tr('creditsLeft', { n: creditsLeft }));
    if (slotsLeft !== null) lab.push(tr('labSlotsLeft', { n: slotsLeft }));
    $('labCost').textContent = lab.join(' · ');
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
    $('deleteVoice').hidden = !currentVoice()?.own;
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

    const ideas = $('labIdeas');
    ideas.innerHTML = '';
    tr('labIdeas').forEach((label, i) => ideas.append(button(label, 'chip', () => ($('labDesc').value = LAB_IDEAS[i]))));
    if ($('labText').value === labSample) {
      labSample = tr('labSample');
      $('labText').value = labSample;
    }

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
    ({ voices, creditsLeft, slotsLeft } = await api('/api/voices'));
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

  // ---------- VoiceLab ----------

  function showLabError(message) {
    $('labError').textContent = message || '';
    $('labError').hidden = !message;
  }

  async function onDesign(event) {
    event.preventDefault();
    if ($('labBtn').disabled) return;
    showLabError('');
    const description = $('labDesc').value.trim();
    const text = $('labText').value.trim();
    if (description.length < 10) return showLabError(tr('e_labDescription'));
    if (text.length < 100) return showLabError(tr('e_labText', { min: 100, max: 1000 }));
    $('labBtn').disabled = true;
    $('labBtn').textContent = tr('labWorking');
    try {
      const { previews } = await api('/api/voices/design', { method: 'POST', body: JSON.stringify({ description, text }) });
      $('labPreviews').replaceChildren(...previews.map((p, i) => renderPreview(p, i, description)));
      $('labResults').hidden = false;
      $('labResults').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      loadVoices().catch(() => {}); // refresh the credits
    } catch (err) {
      showLabError(err.message);
    } finally {
      $('labBtn').disabled = false;
      $('labBtn').textContent = tr('labBtn');
    }
  }

  function renderPreview(sample, i, description) {
    const el = document.createElement('div');
    el.className = 'lab-preview';
    const audio = document.createElement('audio');
    audio.controls = true;
    audio.src = sample.audio;
    const save = button(tr('labSave', { n: i + 1 }), 'secondary', async () => {
      const name = $('labName').value.trim();
      if (!name) {
        $('labName').focus();
        return alert(tr('e_labName'));
      }
      save.disabled = true;
      try {
        const { voice } = await api('/api/voices', {
          method: 'POST',
          body: JSON.stringify({ id: sample.id, name, description }),
        });
        await loadVoices().catch(() => {});
        // ElevenLabs may take a moment to list a new voice.
        if (!voices.some((v) => v.id === voice.id)) voices.unshift(voice);
        renderVoices();
        selectVoice(voice.id);
        $('labResults').hidden = true;
        $('labName').value = '';
        $('lab').open = false;
        toast(tr('labSaved', { name }));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (err) {
        alert(err.message);
        save.disabled = false;
      }
    });
    el.append(audio, save);
    return el;
  }

  function selectVoice(id) {
    $('voice').value = id;
    localStorage.setItem(VOICE_KEY, id);
    updatePreview();
  }

  async function onDeleteVoice() {
    const voice = currentVoice();
    if (!voice?.own || !confirm(tr('confirmDeleteOwnVoice', { name: voice.name }))) return;
    try {
      await api(`/api/voices/${voice.id}`, { method: 'DELETE' });
      voices = voices.filter((v) => v !== voice);
      renderVoices();
      loadVoices().catch(() => {});
    } catch (err) {
      showError(err.message);
    }
  }

  function wire() {
    $('labForm').addEventListener('submit', onDesign);
    $('labText').addEventListener('input', updateCount);
    $('deleteVoice').addEventListener('click', onDeleteVoice);
    $('voiceForm').addEventListener('submit', onSubmit);
    $('script').addEventListener('input', updateCount);
    $('voice').addEventListener('change', () => selectVoice($('voice').value));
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
