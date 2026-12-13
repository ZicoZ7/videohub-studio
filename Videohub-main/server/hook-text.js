import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { z } from 'zod';
import { isInside } from './util.js';
import { HOOK_SIZE, HOOK_TEXT_LIMIT } from '../ui/review/hook-layout.js';

const seconds = z.number().min(0).max(86400);
const fraction = z.number().min(0).max(1);
const format = z.object({
  text: z.string().max(HOOK_TEXT_LIMIT).refine(text => !text.includes('\0')).transform(text => text.replace(/\r\n?/g, '\n').trim()),
  enabled: z.boolean(),
  start: seconds,
  end: seconds,
  x: fraction,
  y: fraction,
  size: z.number().int().min(HOOK_SIZE.min).max(HOOK_SIZE.max).default(HOOK_SIZE.default),
}).refine(hook => hook.end > hook.start);

export function parseHookText(value) {
  const result = format.safeParse(value);
  if (!result.success) throw Object.assign(new Error('Use valid start and end times, a position within the frame, a size of 50–200%, and up to 240 characters.'), { code: 400 });
  return result.data;
}

function hookPath(project, create = false) {
  const dir = path.join(project.path, '.videohub');
  const file = path.join(dir, 'hook-text.json');
  if (!isInside(dir, project.path) || !isInside(file, dir)) throw Object.assign(new Error('Invalid Hook Text settings path.'), { code: 409 });
  if (create) fs.mkdirSync(dir, { recursive: true });
  return file;
}

export function readHookText(project) {
  const file = hookPath(project);
  let raw;
  try { raw = fs.readFileSync(file, 'utf8'); }
  catch (error) { if (error.code === 'ENOENT') return null; throw error; }
  return parseHookText(JSON.parse(raw));
}

export function saveHookText(project, value) {
  const hook = parseHookText(value);
  const file = hookPath(project, true);
  const temp = file + '.' + randomUUID() + '.tmp';
  fs.writeFileSync(temp, JSON.stringify(hook, null, 2) + '\n', { flag: 'wx' });
  try { fs.renameSync(temp, file); }
  finally { if (fs.existsSync(temp)) fs.unlinkSync(temp); }
  return hook;
}
