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
  return { mode, accent };
}

export function useTheme() {
  const [theme, setTheme] = useState(read);
  const first = useRef(true);

  useEffect(() => {
    const root = document.documentElement;
    if (!first.current) {
      root.classList.add('theme-anim');
      const t = setTimeout(() => root.classList.remove('theme-anim'), 600);
      root.dataset.theme = theme.mode;
      root.dataset.accent = theme.accent;
      try {
        localStorage.setItem(KEY, JSON.stringify(theme));
      } catch (e) {
        /* ignore */
      }
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', theme.mode === 'light' ? '#f3f6fb' : '#070b14');
      return () => clearTimeout(t);
    }
    first.current = false;
    root.dataset.theme = theme.mode;
    root.dataset.accent = theme.accent;
    return undefined;
  }, [theme]);

  const setMode = useCallback((mode) => setTheme((t) => ({ ...t, mode })), []);
  const setAccent = useCallback((accent) => setTheme((t) => ({ ...t, accent })), []);
  return { ...theme, setMode, setAccent };
}

export function ThemePicker({ mode, accent, setMode, setAccent }) {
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
          <button type="button" role="radio" aria-checked={mode === 'light'} className={mode === 'light' ? 'on' : ''} onClick={() => setMode('light')} tabIndex={open ? 0 : -1}>
            <FiSun /> Light
          </button>
          <button type="button" role="radio" aria-checked={mode === 'dark'} className={mode === 'dark' ? 'on' : ''} onClick={() => setMode('dark')} tabIndex={open ? 0 : -1}>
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
              aria-checked={accent === a.id}
              aria-label={a.label}
              title={a.label}
              className={`swatch ${accent === a.id ? 'on' : ''}`}
              style={{ background: `linear-gradient(135deg, ${a.from}, ${a.to})` }}
              onClick={() => setAccent(a.id)}
              tabIndex={open ? 0 : -1}
            >
              {accent === a.id && <FiCheck />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
