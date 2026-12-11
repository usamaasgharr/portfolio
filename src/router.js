import { useEffect, useState } from 'react';

/** Tiny path router: the site only has "/" and "/projects/<slug>", so no router library is needed. */
const EVENT = 'app:navigate';

export function navigate(to) {
  if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== to) {
    window.history.pushState(null, '', to);
  }
  window.dispatchEvent(new Event(EVENT));
}

export function usePath() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const update = () => setPath(window.location.pathname);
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
