export const HOOK_TEXT_LIMIT = 240;
export const HOOK_SIZE = { min: 50, max: 200, default: 100 };
export const hookIsVisible = (hook, time) => !!(hook?.enabled && hook.text && time >= hook.start && time < hook.end);

// Keep this function self-contained so the queue can run the same drawing code in Chromium.
export function drawHook(canvas, hook) {
  const { width, height } = canvas;
  const ctx = canvas.getContext('2d');
  const unit = Math.min(width, height);
  const maxWidth = width * .84;
  const margin = unit * .035;
  const clamp = (value, lo, hi) => Math.max(lo, Math.min(hi, value));
  const measure = line => ctx.measureText(line).width;

  function wrap(text) {
    const lines = [];
    for (const paragraph of text.split('\n')) {
      let line = '';
      for (const word of paragraph.trim().split(/\s+/u)) {
        const joined = line ? line + ' ' + word : word;
        if (measure(joined) <= maxWidth) { line = joined; continue; }
        if (line) lines.push(line);
        line = '';
        for (const character of word) {
          if (line && measure(line + character) > maxWidth) { lines.push(line); line = ''; }
          line += character;
        }
      }
      lines.push(line);
    }
    return lines;
  }

  ctx.clearRect(0, 0, width, height);
  let size = unit * .086 * ((hook.size ?? 100) / 100);
  let lines;
  do {
    ctx.font = `900 ${size}px Arial, sans-serif`;
    lines = wrap(hook.text.trim());
    if (lines.length * size * 1.12 <= height * .78) break;
    size *= .86;
  } while (size > .5);
  const leading = size * 1.12;
  const stroke = size * .12;
  const w = Math.max(size, ...lines.map(measure)) + stroke * 2;
  const h = lines.length * leading + stroke * 2;
  const x = clamp(hook.x * width, margin + w / 2, width - margin - w / 2);
  const y = clamp(hook.y * height, margin + h / 2, height - margin - h / 2);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.lineWidth = stroke;
  ctx.strokeStyle = '#17131f';
  ctx.fillStyle = '#fff';
  lines.forEach((line, i) => {
    const center = y + (i - (lines.length - 1) / 2) * leading;
    ctx.strokeText(line, x, center);
    ctx.fillText(line, x, center);
  });
  return { x: x / width, y: y / height, w: w / width, h: h / height };
}
