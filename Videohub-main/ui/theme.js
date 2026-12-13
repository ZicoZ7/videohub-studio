(() => {
  const key = 'vh-theme';
  const root = document.documentElement;
  let preference;
  try { preference = localStorage.getItem(key); } catch { }

  function apply() {
    const dark = preference !== 'light';
    root.dataset.theme = dark ? 'dark' : 'light';
    for (const button of document.querySelectorAll('[data-theme-toggle]')) {
      button.setAttribute('aria-pressed', String(dark));
      button.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    }
  }

  // A single branded drag strip sits under Electron's native caption controls.
  // Browser tabs and embedded review frames never reserve the window space.
  const overlay = window === window.top ? navigator.windowControlsOverlay : null;
  if (overlay) {
    const strip = document.createElement('div');
    strip.className = 'vh-caption';
    strip.setAttribute('aria-hidden', 'true');
    const drag = document.createElement('div');
    drag.className = 'vh-caption-drag';
    const icon = document.createElement('img');
    icon.src = '/icon.svg?v=2';
    icon.alt = '';
    const label = document.createElement('span');
    label.className = 'vh-caption-label';
    label.textContent = 'arc LockIn Crew VideoHub';
    drag.append(icon, label);
    strip.append(drag);
    const layout = () => root.toggleAttribute('data-window-overlay', overlay.visible);
    layout();
    overlay.addEventListener('geometrychange', layout);
    document.addEventListener('DOMContentLoaded', () => document.body.prepend(strip), { once: true });
  }

  apply();
  document.addEventListener('DOMContentLoaded', apply, { once: true });
  document.addEventListener('click', event => {
    if (!event.target.closest?.('[data-theme-toggle]')) return;
    preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(key, preference); } catch { }
    apply();
  });
  window.addEventListener('storage', event => {
    if (event.key !== key && event.key !== null) return;
    preference = event.newValue;
    apply();
  });
})();
