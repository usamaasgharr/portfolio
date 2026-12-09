import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { FiCornerDownLeft, FiSearch } from 'react-icons/fi';

/**
 * Ctrl/Cmd + K palette. `items`: [{ id, group, label, hint, run }]
 */
export default function CommandPalette({ open, onClose, items }) {
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(false);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const lastFocus = useRef(null);

  useEffect(() => {
    let a;
    let b;
    let c;
    if (open) {
      lastFocus.current = document.activeElement;
      setMounted(true);
      setQuery('');
      setIndex(0);
      a = requestAnimationFrame(() => {
        b = requestAnimationFrame(() => setVisible(true));
      });
    } else if (mounted) {
      setVisible(false);
      c = setTimeout(() => {
        setMounted(false);
        if (lastFocus.current && lastFocus.current.focus) lastFocus.current.focus({ preventScroll: true });
      }, 200);
    }
    return () => {
      cancelAnimationFrame(a);
      cancelAnimationFrame(b);
      clearTimeout(c);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (visible && inputRef.current) inputRef.current.focus({ preventScroll: true });
  }, [visible]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((it) => `${it.group} ${it.label} ${it.hint || ''}`.toLowerCase().includes(q));
  }, [items, query]);

  useEffect(() => setIndex(0), [query]);

  useEffect(() => {
    const el = listRef.current && listRef.current.querySelector('[data-active="true"]');
    if (el) el.scrollIntoView({ block: 'nearest' });
  }, [index, results]);

  if (!mounted) return null;

  const exec = (it) => {
    onClose();
    // let the palette close before running (scrolling, copying etc.)
    setTimeout(() => it.run(), 60);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setIndex((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (results[index]) exec(results[index]);
    }
  };

  let lastGroup = '';
  return createPortal(
    <div className={`modal-root palette-root ${visible ? 'in' : ''}`}>
      <div className="modal-backdrop" onClick={onClose} />
      <div className="palette" role="dialog" aria-modal="true" aria-label="Command palette" onKeyDown={onKeyDown}>
        <div className="palette-input">
          <FiSearch aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search…"
            spellCheck={false}
            autoComplete="off"
            aria-label="Search commands"
          />
          <kbd>esc</kbd>
        </div>
        <ul className="palette-list" ref={listRef} role="listbox">
          {results.length === 0 && <li className="palette-empty">No results for “{query}”</li>}
          {results.map((it, i) => {
            const head = it.group !== lastGroup ? it.group : null;
            lastGroup = it.group;
            return (
              <React.Fragment key={it.id}>
                {head && <li className="palette-group" role="presentation">{head}</li>}
                <li
                  role="option"
                  aria-selected={i === index}
                  data-active={i === index}
                  className="palette-item"
                  onMouseMove={() => setIndex(i)}
                  onClick={() => exec(it)}
                >
                  <span>{it.label}</span>
                  {it.hint && <em>{it.hint}</em>}
                  {i === index && <FiCornerDownLeft aria-hidden="true" />}
                </li>
              </React.Fragment>
            );
          })}
        </ul>
      </div>
    </div>,
    document.body
  );
}
