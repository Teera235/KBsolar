/**
 * Counts the ways a visitor contacts KB Solar, in Google Analytics:
 *   contact_line, contact_phone   a tap on any LINE or phone link
 *   generate_lead                 the contact form was sent
 * Only the kind of contact and the page are sent, never what the visitor typed.
 */
export function track(name, params = {}) {
  window.gtag?.('event', name, { page_path: window.location.pathname, ...params });
}

export function trackContactClicks() {
  document.addEventListener('click', (e) => {
    const href = e.target.closest?.('a[href]')?.getAttribute('href') || '';
    if (href.startsWith('tel:')) track('contact_phone');
    else if (href.includes('line.me/')) track('contact_line');
  }, true);
}
