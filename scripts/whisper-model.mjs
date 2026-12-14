import {createHash, randomUUID} from 'node:crypto';
import {createReadStream, createWriteStream} from 'node:fs';
import {mkdir, rename, unlink} from 'node:fs/promises';
import path from 'node:path';
import {Readable, Transform} from 'node:stream';
import {pipeline} from 'node:stream/promises';
import {setTimeout as delay} from 'node:timers/promises';

export const BASE_MODEL = Object.freeze({
  name: 'ggml-base-q5_1.bin',
  size: 59_707_625,
  sha256: '422f1ae452ade6f30a004d7e5c6a43195e4433bc370bf23fac9cc591f01a8898',
  url: 'https://huggingface.co/ggerganov/whisper.cpp/resolve/c521a4b02f422512d734391fdf08bb08c0862f68/ggml-base-q5_1.bin',
});

async function valid(file, spec) {
  const hash = createHash('sha256'); let bytes = 0;
  try {
    for await (const chunk of createReadStream(file)) {
      bytes += chunk.length;
      if (bytes > spec.size) return false;
      hash.update(chunk);
    }
    return bytes === spec.size && hash.digest('hex') === spec.sha256;
  } catch (error) { if (error.code === 'ENOENT') return false; throw error; }
}

const isTransient = status => status === 408 || status === 429 || (status >= 500 && status <= 599);

async function openModel(url, fetcher, retryDelays) {
  // One deadline covers retries and the successful response body, not ten minutes per attempt.
  const signal = AbortSignal.timeout(10 * 60_000);
  for (let attempt = 0; ; attempt++) {
    let response;
    try {
      response = await fetcher(url, {signal});
    } catch (error) {
      if (!(error instanceof TypeError) || signal.aborted || attempt >= retryDelays.length) throw error;
    }
    if (response?.ok && response.body) return response;
    if (response) {
      await response.body?.cancel().catch(() => {});
      if (!isTransient(response.status) || attempt >= retryDelays.length) {
        throw new Error('Whisper model download failed (' + response.status + ').');
      }
    }
    await delay(retryDelays[attempt], undefined, {signal});
  }
}

export async function ensureWhisperModel(cache, {
  spec = BASE_MODEL,
  fetcher = fetch,
  onProgress = () => {},
  retryDelays = process.platform === 'darwin' ? [1000, 3000, 8000] : [],
} = {}) {
  await mkdir(cache, {recursive:true});
  const file = path.join(cache, spec.name);
  if (await valid(file, spec)) return file;
  const temp = path.join(cache, '.' + randomUUID() + '.download');
  onProgress({phase:'download', bytes:0, total:spec.size});
  try {
    const response = await openModel(spec.url, fetcher, retryDelays);
    let bytes = 0;
    const limit = new Transform({transform(chunk, _, done) {
      bytes += chunk.length;
      if (bytes > spec.size) return done(new Error('Whisper model download exceeded its expected size.'));
      onProgress({phase:'download', bytes, total:spec.size});
      done(null, chunk);
    }});
    await pipeline(Readable.fromWeb(response.body), limit, createWriteStream(temp, {flags:'wx'}));
    onProgress({phase:'verify'});
    if (!await valid(temp, spec)) throw new Error('Whisper model failed verification.');
    await rename(temp, file);
    return file;
  } finally {
    await unlink(temp).catch(error => { if (error.code !== 'ENOENT') throw error; });
  }
}
