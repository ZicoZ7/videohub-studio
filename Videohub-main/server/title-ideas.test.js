import test from 'node:test';
import assert from 'node:assert/strict';
import { titleSuggestions, validTitleIdeas, validPostIdeas } from './title-ideas.js';

test('three saved titles take precedence and keep Unicode', () => {
  const saved = [' Why the cable feels lighter ', 'Same weight, different pull', 'A 1:1 vs. 2:1 comparison'];
  assert.deepEqual(titleSuggestions({ saved, title: 'Cable ratios' }), {source: 'saved', titles: saved.map(t => t.trim())});
  assert.equal(validTitleIdeas(['Same!', 'same', 'Another']), null);
  assert.equal(validTitleIdeas(['One', 'Two']), null);
  assert.equal(validTitleIdeas(['One', 'Two', 'a'.repeat(101)]), null);
  assert.equal(validTitleIdeas(['One', 'Two', {}]), null);
});

test('older projects prefer real transcript hooks and ignore unfinished fragments', () => {
  const phrases = [[0, 1, 'This is a broken'], [1, 2, 'Why does the same stack feel lighter?'], [2, 3, 'Two strands share the load.']];
  assert.deepEqual(titleSuggestions({ title: 'Cable ratios', phrases }), { source: 'transcript', titles: [
    'Cable ratios', 'Why does the same stack feel lighter?', 'Two strands share the load'
  ]});
});

test('silent and imported videos do not get padded with generic title variants', () => {
  for (const title of ['The Girl at the Library', '', '...', 'Long scene name '.repeat(30), '🎬 '.repeat(90)]) {
    const { titles, source } = titleSuggestions({ title });
    assert.equal(source, 'project');
    assert.equal(titles.length, 1);
    assert.ok(titles.every(t => [...t].length <= 100));
  }
});

test('two distinct X posts preserve paragraphs, reject duplicates and invalid lengths', () => {
  const drafts = [' Hook.\r\n\r\nReply PS2 for the link. ', 'See the scene in motion.\nWhich style next?'];
  assert.deepEqual(validPostIdeas(drafts), ['Hook.\n\nReply PS2 for the link.', drafts[1]]);
  assert.equal(validPostIdeas(['Same!', 'same']), null);
  assert.equal(validPostIdeas(['One']), null);
  assert.equal(validPostIdeas(['One', 'a'.repeat(281)]), null);
  assert.equal(validPostIdeas(['One', 2]), null);
  assert.equal(validPostIdeas(['One', 'Text\u0000bad']), null);
});