import { h, api, toast } from '../app.js';
import { drawHook, hookIsVisible, HOOK_SIZE, HOOK_TEXT_LIMIT } from './hook-layout.js';

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const signature = ({ text, enabled, start, end, x, y, size }) => JSON.stringify([text, enabled, start, end, x, y, size]);

export function createHookText({ projectId, frame, panelHost, onOpen, time, duration, size, seek, pause, before }) {
  const url = `/api/project/${projectId}/hook-text`;
  const canvas = h('canvas', { class: 'hook-picture', hidden: true, 'aria-hidden': 'true' });
  const handle = h('div', { class: 'hook-handle', hidden: true, title: 'Drag to move the hook text' });
  frame.append(canvas, handle);
  const button = h('button', { class: 'ghost', type: 'button', disabled: true, onclick: () => { onOpen(); update(); } }, 'Hook Text');
  const text = h('textarea', { rows: 3, maxLength: HOOK_TEXT_LIMIT, placeholder: 'Type your hook…' });
  const start = h('input', { type: 'number', min: 0, step: 'any', required: true });
  const end = h('input', { type: 'number', min: 0, step: 'any', required: true });
  const fontSize = h('input', { type: 'range', min: HOOK_SIZE.min, max: HOOK_SIZE.max, value: HOOK_SIZE.default, 'aria-label': 'Hook text size' });
  const percent = h('output', { class: 'hook-size-percent', 'aria-hidden': 'true' });
  const adjustSize = delta => {
    fontSize.value = String(clamp(draft.size + delta, HOOK_SIZE.min, HOOK_SIZE.max));
    change('size', fontSize.valueAsNumber);
  };
  const smaller = h('button', { type: 'button', 'aria-label': 'Decrease text size', onclick: () => adjustSize(-5) }, '−');
  const larger = h('button', { type: 'button', 'aria-label': 'Increase text size', onclick: () => adjustSize(5) }, '+');
  const enabled = h('input', { type: 'checkbox' });
  const status = h('p', { class: 'dim hook-status', role: 'status' });
  const apply = h('button', { class: 'primary', type: 'submit' }, 'Save hook');
  const go = h('button', { type: 'button', onclick: () => { pause(); seek(draft.start); } }, 'Preview start');
  const pick = (key, field, label) => h('button', {
    type: 'button', class: 'ghost', title: `Set ${label.toLowerCase()} to the playhead`,
    onclick: () => { field.value = String(time()); change(key, field.valueAsNumber); },
  }, 'Use playhead');
  const timed = (key, label, field) => h('div', { class: 'hook-time' },
    h('label', {}, label + ' (s)', field), pick(key, field, label));
  const form = h('form', { class: 'hook-form', onsubmit: event => {
    event.preventDefault();
    save().catch(error => toast(error.message, true));
  } },
  h('label', {}, 'Hook text', text),
  h('div', { class: 'hook-size' },
    h('div', { class: 'hook-size-label' }, 'Text size', percent),
    h('div', { class: 'hook-size-controls' }, smaller, fontSize, larger)),
  h('div', { class: 'hook-times' }, timed('start', 'Start', start), timed('end', 'End', end)),
  h('label', { class: 'hook-visibility' }, enabled, 'Show in video'),
  h('p', { class: 'dim' }, 'Drag the text to place it in the picture.'),
  h('div', { class: 'hook-actions' }, apply, go), status);
  panelHost.append(form);

  let draft, saved, pending, paintKey, bounds, drag, destroyed = false;
  const current = () => ({ ...draft, text: draft.text.trim() });
  const dirty = () => draft && signature(current()) !== saved;
  const valid = () => Number.isFinite(draft.start) && Number.isFinite(draft.end)
    && draft.start >= 0 && draft.end > draft.start && draft.end <= (duration() || 86400) + .001;
  function update() {
    if (!draft || destroyed) return;
    const hook = current();
    const shown = !before() && valid() && hookIsVisible(hook, time());
    canvas.hidden = !shown;
    handle.hidden = !shown || !panelHost.getClientRects().length;
    if (!shown) return;
    const [w, height] = size();
    const key = JSON.stringify([w, height, hook.text, hook.x, hook.y, hook.size]);
    if (key !== paintKey) {
      if (canvas.width !== w || canvas.height !== height) { canvas.width = w; canvas.height = height; }
      bounds = drawHook(canvas, hook);
      const { x, y, w: bw, h: bh } = bounds;
      Object.assign(handle.style, { left: (x - bw / 2) * 100 + '%', top: (y - bh / 2) * 100 + '%',
        width: bw * 100 + '%', height: bh * 100 + '%' });
      paintKey = key;
    }
  }
  function refresh() {
    if (destroyed) return;
    percent.value = draft.size + '%';
    fontSize.setAttribute('aria-valuetext', percent.value);
    smaller.disabled = draft.size <= HOOK_SIZE.min;
    larger.disabled = draft.size >= HOOK_SIZE.max;
    go.disabled = !valid();
    apply.disabled = !!pending || !valid() || !dirty();
    status.textContent = pending ? 'Saving…' : !valid() ? 'Set an end time after the start, within the film.'
      : dirty() ? 'Unsaved changes' : saved ? 'Saved with this film' : '';
    update();
  }
  function change(key, value) { draft = { ...draft, [key]: value }; refresh(); }
  text.addEventListener('input', () => {
    const first = !draft.text.trim() && text.value.trim();
    change('text', text.value);
    if (first && valid() && draft.enabled && !hookIsVisible(current(), time())) {
      pause();
      seek(draft.start);
    }
  });
  start.addEventListener('input', () => change('start', start.valueAsNumber));
  end.addEventListener('input', () => change('end', end.valueAsNumber));
  fontSize.addEventListener('input', () => change('size', fontSize.valueAsNumber));
  enabled.addEventListener('change', () => change('enabled', enabled.checked));

  handle.addEventListener('pointerdown', event => {
    if (event.button !== 0 || !bounds) return;
    event.preventDefault();
    pause();
    const rect = frame.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    drag = { id: event.pointerId, left: event.clientX, top: event.clientY, x: bounds.x, y: bounds.y, rect };
    handle.setPointerCapture(event.pointerId);
  });
  handle.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    const { width, height } = drag.rect;
    const margin = Math.min(width, height) * .035;
    const xPad = bounds.w / 2 + margin / width, yPad = bounds.h / 2 + margin / height;
    draft = { ...draft,
      x: clamp(drag.x + (event.clientX - drag.left) / width, xPad, 1 - xPad),
      y: clamp(drag.y + (event.clientY - drag.top) / height, yPad, 1 - yPad) };
    refresh();
  });
  handle.addEventListener('lostpointercapture', () => { drag = null; });
  handle.addEventListener('click', event => event.stopPropagation());

  async function save() {
    if (pending) await pending;
    if (!dirty()) return;
    if (!valid()) throw new Error('Fix the Hook Text start and end times before saving.');
    const hook = current();
    pending = api(url, { method: 'PUT', body: hook });
    refresh();
    try {
      const result = await pending;
      saved = signature(result.hook);
    } finally {
      pending = null;
      refresh();
    }
  }

  api(url).then(({ hook }) => {
    if (destroyed) return;
    draft = { size: HOOK_SIZE.default, ...(hook || { text: '', enabled: true, start: 0, end: Math.min(3, duration() || 3), x: .5, y: .22 }) };
    saved = signature(draft);
    text.value = draft.text;
    start.value = String(draft.start);
    end.value = String(draft.end);
    enabled.checked = draft.enabled;
    fontSize.value = String(draft.size);
    button.disabled = false;
    refresh();
  }).catch(error => { button.title = 'Hook Text unavailable: ' + error.message; });
  const observer = new ResizeObserver(update);
  observer.observe(panelHost);
  return { button, update, save, destroy() { destroyed = true; observer.disconnect(); } };
}
