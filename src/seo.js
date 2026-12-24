import { useEffect } from 'react';

export const SITE = 'https://www.kb-solarenergy.com';
export const HOME_TITLE = 'Solar Cell Hybrid Thailand | KB Solar Energy - ระบบโซลาร์เซลล์ไฮบริด BESS';

/** Tab title when moving between pages. The title search engines read is written by scripts/prerender.js. */
export function usePageTitle(title, suffix = true) {
  useEffect(() => {
    document.title = suffix ? `${title} | KB Solar Energy` : title;
  }, [title, suffix]);
}
