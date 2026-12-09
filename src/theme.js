import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FiCheck, FiMoon, FiSun } from 'react-icons/fi';
import { BiPalette } from 'react-icons/bi';

export const ACCENTS = [
  { id: 'ocean', label: 'Ocean', from: '#3b82f6', to: '#14b8a6' },
  { id: 'violet', label: 'Violet', from: '#8b5cf6', to: '#22d3ee' },
  { id: 'emerald', label: 'Emerald', from: '#10b981', to: '#38bdf8' },
  { id: 'gold', label: 'Gold', from: '#d9a441', to: '#94a3b8' },
  { id: 'sunset', label: 'Sunset', from: '#f59e0b', to: '#f43f5e' },
];

/* Editor-style themes. Colours live in styles.css under [data-scheme='<id>'];
   the values here only drive the picker previews and the browser theme-color. */
export const SCHEMES = [
  { id: 'dracula', label: 'Dracula', mode: 'dark', bg: '#282a36', a: '#bd93f9', b: '#ff79c6' },
  { id: 'one-dark', label: 'One Dark', mode: 'dark', bg: '#282c34', a: '#61afef', b: '#98c379' },
  { id: 'tokyo-night', label: 'Tokyo Night', mode: 'dark', bg: '#1a1b26', a: '#7aa2f7', b: '#bb9af7' },
  { id: 'monokai', label: 'Monokai', mode: 'dark', bg: '#272822', a: '#f92672', b: '#fd971f' },
  { id: 'nord', label: 'Nord', mode: 'dark', bg: '#2e3440', a: '#88c0d0', b: '#a3be8c' },
  { id: 'catppuccin', label: 'Catppuccin', mode: 'dark', bg: '#1e1e2e', a: '#cba6f7', b: '#f5c2e7' },
  { id: 'github-dark', label: 'GitHub Dark', mode: 'dark', bg: '#0d1117', a: '#58a6ff', b: '#3fb950' },
  { id: 'github-light', label: 'GitHub Light', mode: 'light', bg: '#f6f8fa', a: '#0969da', b: '#1a7f37' },
  { id: 'solarized-light', label: 'Solarized Light', mode: 'light', bg: '#fdf6e3', a: '#268bd2', b: '#2aa198' },
];

const KEY = 'portfolio-theme';

function read() {
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(KEY));
  } catch (e) {
    /* ignore */
  }
  const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  const mode = saved && (saved.mode === 'light' || saved.mode === 'dark') ? saved.mode : prefersLight ? 'light' : 'dark';
  const accent = saved && ACCENTS.some((a) => a.id === saved.accent) ? saved.accent : 'ocean';
  const scheme = saved && SCHEMES.some((x) => x.id === saved.scheme) ? saved.scheme : 'default';
  return { mode, accent, scheme };
}

function apply(root, theme) {
  const sc = SCHEMES.find((x) => x.id === theme.scheme);
  root.dataset.theme = sc ? sc.mode : theme.mode;
  root.dataset.accent = theme.accent;
  if (sc) root.dataset.scheme = sc.id;
  else delete root.dataset.scheme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', sc ? sc.bg : theme.mode === 'light' ? '#f3f6fb' : '#070b14');
}

export function useTheme() {
  const [theme, setTheme] = useState(read);
  const first = useRef(true);

  useEffect(() => {
    const root = document.documentElement;
    if (first.current) {
      first.current = false;
      apply(root, theme);
      return undefined;
    }
    root.classList.add('theme-anim');
    const t = setTimeout(() => root.classList.remove('theme-anim'), 600);
    apply(root, theme);
    try {
      localStorage.setItem(KEY, JSON.stringify(theme));
    } catch (e) {
      /* ignore */
    }
    return () => clearTimeout(t);
  }, [theme]);

  // picking a plain mode or accent leaves any editor theme
  const setMode = useCallback((mode) => setTheme((t) => ({ ...t, mode, scheme: 'default' })), []);
  const setAccent = useCallback((accent) => setTheme((t) => ({ ...t, accent, scheme: 'default' })), []);
  const setScheme = useCallback((scheme) => setTheme((t) => ({ ...t, scheme })), []);
  return { ...theme, setMode, setAccent, setScheme };
}

export function ThemePicker({ mode, accent, scheme, setMode, setAccent, setScheme }) {
  const plain = scheme === 'default';
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className="theme-picker" ref={ref}>
      <button
        type="button"
        className="theme-btn"
        aria-label="Change theme"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen(!open)}
      >
        <BiPalette />
      </button>
      <div className={`theme-pop ${open ? 'open' : ''}`} role="group" aria-label="Theme settings" aria-hidden={!open}>
        <span className="kicker">Appearance</span>
        <div className="seg" role="radiogroup" aria-label="Mode">
          <button type="button" role="radio" aria-checked={plain && mode === 'light'} className={plain && mode === 'light' ? 'on' : ''} onClick={() => setMode('light')} tabIndex={open ? 0 : -1}>
            <FiSun /> Light
          </button>
          <button type="button" role="radio" aria-checked={plain && mode === 'dark'} className={plain && mode === 'dark' ? 'on' : ''} onClick={() => setMode('dark')} tabIndex={open ? 0 : -1}>
            <FiMoon /> Dark
          </button>
        </div>
        <span className="kicker">Accent</span>
        <div className="swatches" role="radiogroup" aria-label="Accent colour">
          {ACCENTS.map((a) => (
            <button
              key={a.id}
              type="button"
              role="radio"
              aria-checked={plain && accent === a.id}
              aria-label={a.label}
              title={a.label}
              className={`swatch ${plain && accent === a.id ? 'on' : ''}`}
              style={{ background: `linear-gradient(135deg, ${a.from}, ${a.to})` }}
              onClick={() => setAccent(a.id)}
              tabIndex={open ? 0 : -1}
            >
              {plain && accent === a.id && <FiCheck />}
            </button>
          ))}
        </div>
        <span className="kicker">Editor themes</span>
        <div className="schemes" role="radiogroup" aria-label="Editor theme">
          {SCHEMES.map((x) => (
            <button
              key={x.id}
              type="button"
              role="radio"
              aria-checked={scheme === x.id}
              className={`scheme ${scheme === x.id ? 'on' : ''}`}
              onClick={() => setScheme(x.id)}
              tabIndex={open ? 0 : -1}
            >
              <span className="scheme-dots" style={{ background: x.bg }} aria-hidden="true">
                <i style={{ background: x.a }} />
                <i style={{ background: x.b }} />
              </span>
              {x.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
