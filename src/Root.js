import React, { useEffect } from 'react';
import App from './App';
import CaseStudy from './CaseStudy';
import { usePath } from './router';

/** "/" is the single-page portfolio; "/projects/<slug>" is a case study page. */
export default function Root() {
  const path = usePath();
  const match = path.match(/^\/projects\/([^/]+)\/?$/);
  const slug = match ? decodeURIComponent(match[1]) : null;

  // Coming back to the portfolio: land on the section or project card the visitor left from.
  useEffect(() => {
    if (slug) return undefined;
    let from = null;
    try {
      from = window.sessionStorage.getItem('cs-from');
      window.sessionStorage.removeItem('cs-from');
    } catch (err) {
      /* storage unavailable */
    }
    const id = window.location.hash.slice(1) || from;
    if (!id) return undefined;
    const scroll = () => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ block: 'start' });
    };
    // twice: the first lands right away, the second corrects for images and reveal animations settling
    const t1 = setTimeout(scroll, 60);
    const t2 = setTimeout(scroll, 500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [slug, path]);

  return slug ? <CaseStudy key={slug} slug={slug} /> : <App />;
}
