import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { installedRuntime, assertInstalledRuntime } from './installed-runtime.js';

const resources = path.resolve('test app resources');
const state = path.resolve('app data');
const at = (...parts) => path.join(resources, 'runtime', ...parts);
const files = (...names) => f => names.includes(f);
const node = at('node', 'node');
const bundledWhisper = at('whisper', 'whisper-cli');

for (const platform of ['darwin', 'linux']) {
  test(platform + ' packaged runtime can start independently of external media tools', () => {
    const runtime = installedRuntime(resources, state, { PATH:'/example', VIDEOHUB_MEDIA_SETUP:'member' }, files(node), platform);
    assert.equal(runtime.node, node);
    assert.equal(runtime.profile, state);
    assert.equal(runtime.env.VIDEOHUB_DATA_DIR, path.join(state, 'hub'));
    assert.equal(runtime.env.VIDEOHUB_PORT, '7790');
    assert.equal(runtime.env.VIDEOHUB_SHARED_RELEASE, '1');
    assert.equal(runtime.env.VIDEOHUB_MEDIA_SETUP, undefined);
    assert.equal(runtime.env.WHISPER_CLI, undefined);
    assert.equal(runtime.env.PATH.split(path.delimiter)[0], path.dirname(node));
    assert.deepEqual(runtime.required, [node]);
    assert.doesNotThrow(() => assertInstalledRuntime(runtime, files(node)));
    assert.throws(() => assertInstalledRuntime(runtime, files()), /missing node/);
  });
}

test('a macOS Finder launch can discover Homebrew tools without overwriting an explicit configuration', () => {
  const runtime = installedRuntime(resources, state, { WHISPER_CLI:'/example/bin/configured', VIDEOHUB_DATA_DIR:'/example/data', VIDEOHUB_PORT:'4321' }, files(node, bundledWhisper), 'darwin');
  assert.equal(runtime.env.WHISPER_CLI, '/example/bin/configured');
  assert.equal(runtime.env.VIDEOHUB_DATA_DIR, '/example/data');
  assert.equal(runtime.env.VIDEOHUB_PORT, '4321');
  assert.ok(runtime.env.PATH.split(path.delimiter).includes('/opt/homebrew/bin'));
});

test('the Windows packaged runtime still honors the legacy Community profile and executable layout', () => {
  const legacy = state + ' Community';
  const runtime = installedRuntime(resources, state, {}, files(at('setup-on-demand'), path.join(legacy, 'hub', 'config.json')), 'win32');
  assert.equal(runtime.node, at('node', 'node.exe'));
  assert.equal(runtime.env.WHISPER_CLI, at('whisper', 'whisper-cli.exe'));
  assert.equal(runtime.env.VIDEOHUB_PORT, '7791');
  assert.equal(runtime.env.VIDEOHUB_MEDIA_SETUP, 'member');
  assert.equal(runtime.profile, legacy);
  assert.deepEqual(runtime.required, [runtime.node, runtime.env.WHISPER_CLI]);
});
