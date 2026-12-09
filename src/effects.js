import React, { useEffect, useRef, useState } from 'react';

const reduceMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Adds `.in` to every `.reveal` / `.reveal-line` element once it scrolls into view. */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal, .reveal-line');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/** Scroll progress bar, background parallax variable and back-to-top visibility. */
export function useScrollFx() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const root = document.documentElement.style;
      root.setProperty('--progress', max > 0 ? Math.min(1, y / max).toFixed(4) : '0');
      root.setProperty('--sy', String(Math.round(y)));
      setShowTop(y > 600);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return showTop;
}

/** Cursor-following glow on every `.card` (fine pointers only). */
export function useSpotlight() {
  useEffect(() => {
    if (!window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return undefined;
    }
    const onMove = (e) => {
      const card = e.target.closest && e.target.closest('.card');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
      if (card.classList.contains('project')) {
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty('--rx', `${(-py * 4).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${(px * 5).toFixed(2)}deg`);
      }
    };
    const onLeave = (e) => {
      const card = e.target.closest && e.target.closest('.project');
      if (card && !card.contains(e.relatedTarget)) {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      }
    };
    document.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseout', onLeave, { passive: true });
    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseout', onLeave);
    };
  }, []);
}

/** Counts up from 0 to the number in `value` (e.g. "10+") when scrolled into view. */
export function Counter({ value, duration = 1400 }) {
  const match = /^(\d+)(.*)$/.exec(String(value));
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : '';
  const [n, setN] = useState(match && !reduceMotion() ? 0 : target);
  const ref = useRef(null);

  useEffect(() => {
    if (!match || reduceMotion()) return undefined;
    let raf = 0;
    const run = () => {
      const t0 = performance.now();
      const step = (t) => {
        const p = Math.min(1, (t - t0) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setN(Math.round(target * eased));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    if (!('IntersectionObserver' in window)) {
      run();
      return () => cancelAnimationFrame(raf);
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect();
          run();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(ref.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, duration]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

/**
 * Favicon that draws the avatar inside a gradient ring which sweeps around a couple of
 * times on load (and again whenever the tab regains focus), then rests on a static frame.
 */
export function useAnimatedFavicon(src) {
  useEffect(() => {
    const SIZE = 64;
    const canvas = document.createElement('canvas');
    canvas.width = SIZE;
    canvas.height = SIZE;
    const ctx = canvas.getContext && canvas.getContext('2d');
    if (!ctx) return undefined;
    const img = new Image();
    let timer = 0;
    let link = null;
    let loaded = false;

    const setIcon = () => {
      if (!link) {
        document.querySelectorAll('link[rel~="icon"]').forEach((l) => l.parentNode.removeChild(l));
        link = document.createElement('link');
        link.rel = 'icon';
        link.type = 'image/png';
        document.head.appendChild(link);
      }
      link.href = canvas.toDataURL('image/png');
    };

    const draw = (angle) => {
      const c = SIZE / 2;
      ctx.clearRect(0, 0, SIZE, SIZE);
      ctx.save();
      ctx.beginPath();
      ctx.arc(c, c, c - 4, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(img, 0, 0, SIZE, SIZE);
      ctx.restore();
      // base ring
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#2563eb';
      ctx.beginPath();
      ctx.arc(c, c, c - 3, 0, Math.PI * 2);
      ctx.stroke();
      // sweeping teal arc
      ctx.strokeStyle = '#2dd4bf';
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(c, c, c - 3, angle, angle + Math.PI * 0.75);
      ctx.stroke();
    };

    const play = () => {
      clearTimeout(timer);
      const start = performance.now();
      const DURATION = 2600;
      const step = () => {
        const p = Math.min(1, (performance.now() - start) / DURATION);
        const eased = 1 - Math.pow(1 - p, 3);
        draw(p < 1 ? -Math.PI / 2 + eased * Math.PI * 4 : -Math.PI / 2 + Math.PI * 0.2);
        setIcon();
        if (p < 1) timer = setTimeout(step, 80);
      };
      step();
    };

    const onVisible = () => {
      if (!document.hidden && loaded && !reduceMotion()) play();
    };

    img.onload = () => {
      loaded = true;
      if (reduceMotion()) {
        draw(-Math.PI / 2 + Math.PI * 0.2);
        setIcon();
      } else {
        play();
      }
    };
    img.src = src;
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      document.removeEventListener('visibilitychange', onVisible);
      clearTimeout(timer);
    };
  }, [src]);
}
