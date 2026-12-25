// Publishing copy is metadata, not the project name, Hook Text, or part of the render.
export const TITLE_LIMIT = 100;
const oneLine = text => typeof text === 'string' ? text.replace(/\s+/gu, ' ').trim() : '';
const key = text => text.normalize('NFKC').toLowerCase().replace(/[\p{P}\p{Z}]/gu, '');
const size = text => [...text].length;

export function validTitleIdeas(value) {
  if (!Array.isArray(value) || value.length !== 3) return null;
  const titles = value.map(oneLine);
  const keys = titles.map(key);
  return keys.every(Boolean) && new Set(keys).size === 3 &&
    titles.every(title => size(title) <= TITLE_LIMIT && !/[\p{Cc}]/u.test(title)) ? titles : null;
}

function fit(text, max) {
  if (size(text) <= max) return text;
  const cut = [...text].slice(0, max - 1).join('');
  return (cut.replace(/\s+\S*$/u, '') || cut).trimEnd() + '…';
}

export function titleSuggestions({ saved, title, phrases = [] }) {
  const authored = validTitleIdeas(saved);
  if (authored) return { titles: authored, source: 'saved' };
  const candidate = fit(oneLine(title).replace(/[\p{Cc}]/gu, ''), 80);
  const base = key(candidate) ? candidate : 'Untitled video';
  const titles = [], seen = new Set();
  const add = value => {
    const k = key(value);
    if (k && !seen.has(k) && size(value) <= TITLE_LIMIT && titles.length < 3) {
      seen.add(k);
      titles.push(value);
    }
  };
  add(base);
  // Use exact, complete spoken hooks when available. Don't invent claims about the film.
  const hooks = phrases.slice(0, 12).map(x => oneLine(x?.[2]))
    .filter(x => x.split(' ').length >= 4 && size(x) <= TITLE_LIMIT && /[.!?…][”"’']?$/u.test(x))
    .sort((a, b) => Number(b.endsWith('?')) - Number(a.endsWith('?')));
  for (const hook of hooks) add(hook.replace(/\.$/u, ''));
  // Never pad an unfamiliar film with reskins of its filename. The agent writes the final three.
  return { titles, source: hooks.some(hook => titles.includes(hook.replace(/\.$/u, ''))) ? 'transcript' : 'project' };
}

export const X_POST_LIMIT = 280;
// Keep intentional line breaks for copy-and-paste. No auto-generated filler for unknown films.
export function validPostIdeas(value) {
  if (!Array.isArray(value) || value.length !== 2 || value.some(v => typeof v !== 'string')) return null;
  const posts = value.map(v => v.replace(/\r\n?/g, '\n').trim());
  const keys = posts.map(key);
  return keys.every(Boolean) && new Set(keys).size === 2 &&
    posts.every(p => size(p) <= X_POST_LIMIT && !/[\u0000-\u0009\u000B-\u001F\u007F]/u.test(p)) ? posts : null;
}