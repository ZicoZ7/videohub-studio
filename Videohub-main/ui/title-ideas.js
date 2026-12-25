export function titleIdeasPanel({ titles = [], source } = {}, { h, toast, copy = text => navigator.clipboard.writeText(text) }) {
  const hint = source === 'saved' ? 'Copy a title for the YouTube upload. This does not change the video.' : titles.length < 3
    ? 'Draft only. The agent can write three YouTube titles from the actual video.' : 'Draft ideas from the video. These are for the YouTube title field, not the video itself.';
  return h('section', { class: 'panel fd-title-ideas', 'aria-labelledby': 'fd-title-ideas-heading' },
    h('h2', { id: 'fd-title-ideas-heading' }, 'YouTube titles'),
    hint ? h('p', { class: 'sub' }, hint) : null,
    h('ol', {}, titles.map((text, i) => h('li', {},
      h('span', {}, text),
      h('button', { type: 'button', class: 'ghost sm', 'aria-label': 'Copy title ' + (i + 1), onclick: async () => {
        try { await copy(text); toast('Title copied'); }
        catch { toast('Could not copy. You can select and copy the title text.'); }
      } }, 'Copy')))));
}

export function xPostsPanel(posts = [], { h, toast, copy = text => navigator.clipboard.writeText(text) }) {
  const drafts = Array.isArray(posts) ? posts : [];
  return h('section', { class: 'panel fd-title-ideas fd-x-posts', 'aria-labelledby': 'fd-x-posts-heading' },
    h('h2', { id: 'fd-x-posts-heading' }, 'X / Twitter posts'),
    h('p', { class: 'sub' }, drafts.length ? 'Choose a caption to post with this video. Includes a relevant call to action.' : 'No post drafts saved yet. The agent writes two versions from the actual film.'),
    drafts.length ? h('ol', {}, drafts.map((text, i) => h('li', {},
      h('div', { class: 'fd-x-post-copy' },
        h('b', { class: 'sub' }, 'Version ' + (i + 1)),
        h('span', { class: 'fd-x-post-body' }, text)),
      h('button', { type: 'button', class: 'ghost sm', 'aria-label': 'Copy X post ' + (i + 1), onclick: async () => {
        try { await copy(text); toast('Post copied'); }
        catch { toast('Could not copy. You can select and copy the post text.'); }
      } }, 'Copy')))) : null);
}