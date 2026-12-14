import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mkdtemp, readFile, readdir, rm} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {ensureWhisperModel} from './whisper-model.mjs';

const contents = 'test fixture, not a speech model';
const spec = {name:'model.bin', size:Buffer.byteLength(contents),
  sha256:createHash('sha256').update(contents).digest('hex'), url:'https://example.invalid/model'};

async function workspace(t) {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'videohub-whisper-'));
  t.after(() => rm(dir, {recursive:true,force:true}));
  return dir;
}

test('transient HTTP failure retries the same pinned URL, then caches verified bytes', async t => {
  const dir = await workspace(t);
  let calls = 0;
  let signal;
  const fetcher = async (url, options) => {
    assert.equal(url, spec.url);
    if (!signal) signal = options.signal;
    else assert.equal(options.signal, signal);
    calls++;
    return calls === 1 ? new Response('unavailable', {status:503}) : new Response(contents);
  };
  const cacheFile = await ensureWhisperModel(dir, {spec, fetcher, retryDelays:[0]});
  assert.equal(await readFile(cacheFile, 'utf8'), contents);
  assert.equal(await ensureWhisperModel(dir, {spec, fetcher, retryDelays:[0]}), cacheFile);
  assert.equal(calls, 2);
  assert.deepEqual(await readdir(dir), [spec.name]);
});

test('permanent status and invalid bytes are not retried or retained', async t => {
  const dir = await workspace(t);
  let calls = 0;
  const options = {spec, retryDelays:[0,0], fetcher:async () => {
    calls++;
    return new Response('not found', {status:404});
  }};
  await assert.rejects(ensureWhisperModel(dir, options), /404/);
  assert.equal(calls, 1);
  options.fetcher = async () => {
    calls++;
    return new Response('x'.repeat(spec.size));
  };
  await assert.rejects(ensureWhisperModel(dir, options), /failed verification/);
  assert.equal(calls, 2);
  assert.deepEqual(await readdir(dir), []);
});

test('transient retry budget is bounded', async t => {
  const dir = await workspace(t);
  let calls = 0;
  await assert.rejects(ensureWhisperModel(dir, {spec, retryDelays:[0,0], fetcher:async () => {
    calls++;
    if (calls === 1) throw new TypeError('fetch failed');
    return new Response(null, {status:429});
  }}), /429/);
  assert.equal(calls, 3);
  assert.deepEqual(await readdir(dir), []);
});
