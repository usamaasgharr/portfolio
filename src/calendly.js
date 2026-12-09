const SCRIPT = 'https://assets.calendly.com/assets/external/widget.js';
const STYLE = 'https://assets.calendly.com/assets/external/widget.css';

let loading = null;

/** Loads Calendly's popup widget once, on first use (nothing is fetched until someone clicks). */
function load() {
  if (window.Calendly) return Promise.resolve();
  if (loading) return loading;
  loading = new Promise((resolve, reject) => {
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = STYLE;
    document.head.appendChild(css);
    const js = document.createElement('script');
    js.src = SCRIPT;
    js.async = true;
    js.onload = () => resolve();
    js.onerror = () => {
      loading = null;
      reject(new Error('Calendly failed to load'));
    };
    document.body.appendChild(js);
  });
  return loading;
}

/** Opens the Calendly booking popup. Rejects if the widget can't load (offline, blocked). */
export async function openCalendly(url) {
  await load();
  const sep = url.includes('?') ? '&' : '?';
  window.Calendly.initPopupWidget({ url: `${url}${sep}hide_gdpr_banner=1` });
}
