import { lazy, useEffect } from 'react';

const loads = [];
let ready = false;

/**
 * A page that is downloaded when it is first opened. If its file cannot be fetched (usually a tab
 * left open while a new version of the site went live) the browser reloads once; if that fails
 * too, the finished HTML of the page stays on screen instead of an error.
 */
export const page = (load, name = 'default') => {
  loads.push(load);
  return lazy(() => load().then((m) => ({ default: m[name] })).catch(() => {
    try {
      if (!sessionStorage.getItem('reloaded')) {
        sessionStorage.setItem('reloaded', '1');
        window.location.reload();
      }
    } catch (e) {}
    return new Promise(() => {});
  }));
};

/** Runs once, when the first page works: uncovers it, then fetches the other pages while nothing else is going on. */
export const pageReady = () => {
  ready = true;
  document.documentElement.classList.remove('wait');
  try { sessionStorage.removeItem('reloaded'); } catch (e) {}
  const rest = () => setTimeout(() => loads.forEach((load) => load().catch(() => {})), 3000);
  if (document.readyState === 'complete') rest();
  else window.addEventListener('load', rest, { once: true });
};

/** Start at the top when moving to another page. Not on the first one: the visitor may have scrolled it already. */
export const useTop = (key) => useEffect(() => {
  if (ready) window.scrollTo({ top: 0, behavior: 'instant' });
}, [key]);
