// Job photos come in two sizes: /media/work/x.webp (up to 1600px) and /media/work/sm/x.webp (800px).
// Spread onto an <img> so the browser takes the one that fits: <img {...photo(src, '33vw')} />
export const photo = (src, sizes = '100vw') => (
  /^\/media\/work\/[^/]+$/.test(src || '')
    ? { srcSet: `${src.replace('/work/', '/work/sm/')} 800w, ${src} 1600w`, sizes, src }
    : { src }
);
