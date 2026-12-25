import test from 'node:test';
import assert from 'node:assert/strict';
import { titleIdeasPanel, xPostsPanel } from './title-ideas.js';

test('each Copy button copies its own exact title', async () => {
  const h = (tag, attrs, ...kids) => ({ tag, attrs, kids });
  const titles = ['One & two', 'Another title?', 'A third <title>'];
  const copied = [], messages = [];
  const dom = titleIdeasPanel({ titles, source: 'saved' }, { h, toast: t => messages.push(t), copy: async t => copied.push(t) });
  for (const row of dom.kids[2].kids[0]) await row.kids[1].attrs.onclick();
  assert.deepEqual(copied, titles);
  assert.deepEqual(messages, ['Title copied', 'Title copied', 'Title copied']);
});

test('X post Copy buttons keep exact multiline drafts, independent of title copy', async () => {
  const h = (tag, attrs, ...kids) => ({ tag, attrs, kids });
  const posts = ['First line\n\nReply PS2.', 'Second angle.\nLearn more at arclockin.com'];
  const copied = [], messages = [];
  const dom = xPostsPanel(posts, { h, toast: t => messages.push(t), copy: async t => copied.push(t) });
  for (const row of dom.kids[2].kids[0]) await row.kids[1].attrs.onclick();
  assert.deepEqual(copied, posts);
  assert.deepEqual(messages, ['Post copied', 'Post copied']);
  assert.equal(xPostsPanel([], { h, toast: () => {} }).kids[2], null);
});