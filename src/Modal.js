import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { FiX } from 'react-icons/fi';

/**
 * Accessible popup with enter/exit animation. Rendered in a portal so it is not
 * clipped or re-positioned by parent `backdrop-filter` / `overflow` rules.
 * Closes on Esc, backdrop click and the close button; locks page scroll while open.
 */
export default function Modal({ open, onClose, labelledBy, children }) {
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(false);
  const closeRef = useRef(null);
  const lastFocus = useRef(null);

  useEffect(() => {
    let t1;
    let t2;
    if (open) {
      lastFocus.current = document.activeElement;
      setMounted(true);
      t1 = requestAnimationFrame(() => {
        t2 = requestAnimationFrame(() => setVisible(true));
      });
    } else if (mounted) {
      setVisible(false);
      t1 = setTimeout(() => {
        setMounted(false);
        if (lastFocus.current && lastFocus.current.focus) lastFocus.current.focus();
      }, 280);
    }
    return () => {
      if (t1) {
        cancelAnimationFrame(t1);
        clearTimeout(t1);
      }
      if (t2) cancelAnimationFrame(t2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!mounted) return undefined;
    const prevOverflow = document.body.style.overflow;
    const prevPad = document.body.style.paddingRight;
    const sbw = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (sbw > 0) document.body.style.paddingRight = `${sbw}px`;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        const root = document.querySelector('.modal');
        if (!root) return;
        const f = root.querySelectorAll('a[href], button:not([disabled])');
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPad;
      document.removeEventListener('keydown', onKey);
    };
  }, [mounted, onClose]);

  useEffect(() => {
    if (visible && closeRef.current) closeRef.current.focus({ preventScroll: true });
  }, [visible]);

  if (!mounted) return null;

  return createPortal(
    <div className={`modal-root ${visible ? 'in' : ''}`}>
      <div className="modal-backdrop" onClick={onClose} />
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby={labelledBy}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close" ref={closeRef}>
          <FiX />
        </button>
        <div className="modal-scroll">{children}</div>
      </div>
    </div>,
    document.body
  );
}
