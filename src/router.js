import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

/** Tiny path router: the site only has "/" and "/projects/<slug>", so no router library is needed. */
const EVENT = 'app:navigate';

const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const canMorph = () => typeof document !== 'undefined' && typeof document.startViewTransition === 'function';

/**
 * Same-site navigation. Browsers with the View Transitions API cross-fade straight from the old page
 * to the new one (the same effect as manees.dev). Others fall back to a short fade-out, then a fade-in
 * (`[data-nav]` switches the enter animation on, so the very first load stays untouched).
 */
export function navigate(to) {
  const go = () => {
    if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== to) {
      window.history.pushState(null, '', to);
    }
    window.dispatchEvent(new Event(EVENT));
  };
  if (reduced()) {
    go();
    return;
  }
  if (canMorph()) {
    document.startViewTransition(() => {
      go();
      if (!to.includes('#')) window.scrollTo(0, 0);
    });
    return;
  }
  document.documentElement.dataset.nav = '1';
  const page = document.querySelector('.app');
  if (!page) {
    go();
    return;
  }
  page.classList.add('page-leave');
  setTimeout(go, 200);
}

export function usePath() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const update = () => {
      if (!canMorph()) document.documentElement.dataset.nav = '1';
      // flushSync: the view transition snapshots the new page as soon as this callback returns
      flushSync(() => setPath(window.location.pathname));
    };
    window.addEventListener('popstate', update);
    window.addEventListener(EVENT, update);
    return () => {
      window.removeEventListener('popstate', update);
      window.removeEventListener(EVENT, update);
    };
  }, []);
  return path;
}

/** Click handler for same-site links: keeps modified clicks (new tab, etc.) working normally. */
export const linkTo = (to) => (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  navigate(to);
};
