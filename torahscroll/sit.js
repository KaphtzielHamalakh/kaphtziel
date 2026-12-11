/* TorahScroll: card-based, local-only guided practice. Optional sound is synthesized here without samples. */
(() => {
  'use strict';
  const d = document;
  const modes = new Set(['Torah', 'Teaching', 'Commentary', 'Art']);
  const prompts = [
    'Read this once, slowly. Let one word or phrase catch your attention.',
    'Return to that phrase. Notice what it brings up in your body or your life.',
    'Read the phrase once more. What might it mean in one actual moment of your day?'
  ];
  const trim = (v, limit) => typeof v === 'string' ? v.trim().slice(0, limit) : '';
  const now = () => window.performance.now();
  const element = (tag, className, text) => {
    const node = d.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const button = (text, className) => {
    const b = element('button', className, text);
    b.type = 'button';
    return b;
  };
  const publicSource = (value) => {
    try {
      const url = new URL(value);
      if (url.protocol === 'https:' && !url.username && !url.password) return url.href;
    } catch {}
    return '';
  };
  const normalize = (row) => {
    if (!row) return null;
    const item = Array.isArray(row) ? {
      kind: row[1], title: row[2], text: row[3], source: row[4], url: row[5],
      teacher: row[7]?.teacher || row[7]?.attribution, library: row[7]?.library
    } : row;
    const text = trim(item.text || item.excerpt || item.body, 2000);
    const title = trim(item.title, 240);
    if (!text || !title || item.library || !modes.has(trim(item.kind, 35))) return null;
    const source = trim(item.source || item.sourceRef || item.credit, 260);
    const teacher = trim(item.teacher || item.attribution, 160);
    return { title, text, source: [teacher !== source ? teacher : '', source].filter(Boolean).join(' · '),
      url: publicSource(item.url || item.sourceUrl) };
  };
  const announceOpen = (open) => {
    d.dispatchEvent(new CustomEvent('torahscroll:sit-change', { detail: { open } }));
  };
  let active = null, dialog = null;

  function softBowl(onError) {
    let context = null, timer = 0, audioRun = 0;
    const voices = new Set();
    function silence() {
      audioRun++;
      clearInterval(timer);
      timer = 0;
      for (const voice of voices) { try { voice.stop(); } catch {} }
      voices.clear();
    }
    function ring() {
      if (!context || context.state !== 'running') return;
      const start = context.currentTime + .03;
      for (const [hz, gain, tail] of [[173.7, .031, 5.4], [437.6, .009, 3.8], [826.2, .0035, 2.8]]) {
        const voice = context.createOscillator(), volume = context.createGain();
        voice.frequency.setValueAtTime(hz, start);
        volume.gain.setValueAtTime(.0001, start);
        volume.gain.exponentialRampToValueAtTime(gain, start + .35);
        volume.gain.exponentialRampToValueAtTime(.0001, start + tail);
        voice.connect(volume);
        volume.connect(context.destination);
        voices.add(voice);
        voice.onended = () => { voices.delete(voice); voice.disconnect(); volume.disconnect(); };
        voice.start(start);
        voice.stop(start + tail + .03);
      }
    }
    function start() {
      silence();
      const token = audioRun;
      try {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) throw new Error('No local audio');
        if (!context || context.state === 'closed') context = new Audio();
        const ready = context.state === 'running' ? Promise.resolve() : context.resume();
        ready.then(() => {
          if (token !== audioRun) return;
          ring();
          timer = setInterval(ring, 13000);
        }).catch(() => { if (token === audioRun) onError(); });
      } catch { if (token === audioRun) onError(); }
    }
    function dispose() {
      silence();
      try { context?.close()?.catch(() => {}); } catch {}
      context = null;
    }
    return { start, silence, dispose };
  }

  function finishClose(s) {
    if (active !== s) return;
    active = null;
    s.dispose();
    announceOpen(false);
    if (s.reflecting) queueMicrotask(() => s.onReflect(s.row));
    else if (s.trigger?.isConnected) s.trigger.focus({ preventScroll: true });
  }

  function ensureDialog() {
    if (dialog) return dialog;
    const dlg = element('dialog', 'ts-sit');
    if (typeof dlg.showModal !== 'function') return null;
    dlg.id = 'torahscroll-sit';
    dlg.setAttribute('aria-labelledby', 'torahscroll-sit-heading');
    dlg.setAttribute('aria-modal', 'true');
    dlg.addEventListener('close', () => { if (active) finishClose(active); });
    d.body.append(dlg);
    dialog = dlg;
    return dialog;
  }

  function open(row, options = {}) {
    const card = normalize(row);
    if (!card || active || d.querySelector('dialog[open]')) return false;
    const dlg = ensureDialog();
    if (!dlg) return false;
    const trigger = options.trigger || d.activeElement;
    const heading = element('h2', '', 'Sit with this');
    heading.id = 'torahscroll-sit-heading';
    const close = button('×', 'ts-sit__close');
    close.setAttribute('aria-label', 'Close practice');
    const header = element('div', 'ts-sit__header');
    header.append(heading, close);

    const passage = element('section', 'ts-sit__passage');
    passage.append(element('h3', 'ts-sit__title', card.title), element('p', 'ts-sit__excerpt', card.text));
    if (card.source) {
      const credit = card.url ? element('a', 'ts-sit__source', card.source) : element('p', 'ts-sit__source', card.source);
      if (card.url) { credit.href = card.url; credit.target = '_blank'; credit.rel = 'noopener noreferrer'; }
      passage.append(credit);
    }

    const setup = element('div', 'ts-sit__setup');
    const lengths = element('fieldset', 'ts-sit__lengths');
    lengths.append(element('legend', '', 'How long?'));
    const choices = element('div', 'ts-sit__choices');
    const inputs = [1, 2, 3].map(minute => {
      const label = element('label', 'ts-sit__choice');
      const input = element('input');
      input.name = 'torahscroll-sit-duration';
      input.type = 'radio';
      input.value = String(minute);
      input.checked = minute === 1;
      label.append(input, element('span', '', minute + ' min'));
      choices.append(label);
      return input;
    });
    lengths.append(choices);
    const sound = element('label', 'ts-sit__sound');
    const soundChoice = element('input');
    soundChoice.type = 'checkbox';
    sound.append(soundChoice, element('span', '', 'Soft bowl sound'));
    setup.append(lengths, sound);

    const instruction = element('p', 'ts-sit__instruction', 'Make enough room to read one line without rushing.');
    instruction.setAttribute('aria-live', 'polite');
    instruction.setAttribute('aria-atomic', 'true');
    const countdown = element('p', 'ts-sit__clock');
    countdown.hidden = true;
    countdown.setAttribute('role', 'timer');
    countdown.setAttribute('aria-live', 'off');
    const soundStatus = element('p', 'ts-sit__sound-status');
    soundStatus.hidden = true;
    soundStatus.setAttribute('role', 'status');
    const action = button('Begin practice', 'ts-sit__primary');
    const end = button('End practice', 'ts-sit__secondary');
    const reflect = button('Write a reflection', 'ts-sit__secondary');
    end.hidden = reflect.hidden = true;
    const actions = element('div', 'ts-sit__actions');
    actions.append(action, end, reflect);
    const body = element('div', 'ts-sit__body');
    body.append(passage, setup, instruction, countdown, soundStatus, actions);
    dlg.replaceChildren(header, body);

    let mode = 'ready', interval = 0, total = 0, remaining = 0, startedAt = 0, phase = -1, previousClock = '';
    const onReflect = typeof options.onReflect === 'function' ? options.onReflect : null;
    const bowl = softBowl(() => {
      if (mode !== 'running') return;
      soundStatus.hidden = false;
      soundStatus.textContent = 'The bowl sound couldn’t start. You can continue in silence.';
    });
    const stopTick = () => { clearInterval(interval); interval = 0; };
    const setPrompt = message => { if (instruction.textContent !== message) instruction.textContent = message; };
    const showClock = left => {
      const secs = Math.ceil(left / 1000);
      const stamp = Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0') + ' remaining';
      if (previousClock !== stamp) { previousClock = stamp; countdown.textContent = stamp; }
    };
    function state(next) {
      mode = next;
      const editable = mode === 'ready' || mode === 'done';
      for (const i of inputs) i.disabled = !editable;
      soundChoice.disabled = !editable;
      action.textContent = { ready:'Begin practice', running:'Pause', paused:'Resume', done:'Sit again' }[mode];
      end.hidden = mode !== 'running' && mode !== 'paused';
      reflect.hidden = mode !== 'done' || !onReflect;
      countdown.hidden = mode !== 'running' && mode !== 'paused';
    }
    function complete(early = false) {
      stopTick();
      bowl.silence();
      state('done');
      setPrompt(early ? 'Practice ended. Take one more breath before you return to the feed.' :
        'Practice complete. Take one more easy breath before you move on.');
    }
    function tick() {
      if (mode !== 'running') return;
      const left = Math.max(0, remaining - (now() - startedAt));
      if (!left) { complete(); return; }
      showClock(left);
      const part = 1 - left / total;
      const next = part < .23 ? 0 : part < .72 ? 1 : 2;
      if (next !== phase) { phase = next; setPrompt(prompts[phase]); }
    }
    function resume() {
      if (d.hidden || (mode !== 'ready' && mode !== 'paused' && mode !== 'done')) return;
      stopTick();
      state('running');
      startedAt = now();
      if (soundChoice.checked) bowl.start();
      tick();
      if (mode === 'running') interval = setInterval(tick, 250);
    }
    function begin() {
      const minutes = Number(inputs.find(i => i.checked)?.value);
      total = remaining = ([1,2,3].includes(minutes) ? minutes : 1) * 60000;
      previousClock = '';
      phase = -1;
      soundStatus.hidden = true;
      soundStatus.textContent = '';
      resume();
    }
    function pause(background = false) {
      if (mode !== 'running') return;
      remaining = Math.max(0, remaining - (now() - startedAt));
      if (!remaining) { complete(); return; }
      stopTick();
      bowl.silence();
      state('paused');
      showClock(remaining);
      setPrompt(background ? 'Paused while you were away. Resume whenever you’re ready.' : 'Paused. Resume whenever you’re ready.');
      phase = -1;
    }

    const visibility = () => { if (d.hidden) pause(true); };
    const pageHidden = () => { if (dlg.open) dlg.close(); };
    const session = {
      row, trigger, onReflect, reflecting: false,
      dispose() {
        mode = 'closed';
        stopTick(); bowl.dispose();
        d.removeEventListener('visibilitychange', visibility);
        window.removeEventListener('pagehide', pageHidden);
        dlg.replaceChildren();
      }
    };
    action.addEventListener('click', () => {
      if (mode === 'ready' || mode === 'done') begin();
      else if (mode === 'running') pause();
      else if (mode === 'paused') resume();
    });
    end.addEventListener('click', () => { complete(true); action.focus({ preventScroll: true }); });
    close.addEventListener('click', () => dlg.close());
    reflect.addEventListener('click', () => {
      if (mode !== 'done' || !onReflect) return;
      session.reflecting = true;
      dlg.close();
    });
    active = session;
    try { dlg.showModal(); }
    catch { active = null; session.dispose(); return false; }
    d.addEventListener('visibilitychange', visibility);
    window.addEventListener('pagehide', pageHidden);
    announceOpen(true);
    action.focus({ preventScroll: true });
    return true;
  }

  window.TorahScrollSit = { open, canOpen: row => Boolean(normalize(row)) };
})();
