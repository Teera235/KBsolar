// Job photos come in two sizes: /media/work/x.webp (up to 1600px) and /media/work/sm/x.webp (800px).
// `card` adds a 480px copy (/media/work/xs), only for photos shown about half a phone wide.
// The large scenes in /media/scene have a 1000px copy in the same way.
// Spread onto an <img> so the browser takes the one that fits: <img {...photo(src, '33vw')} />
export const photo = (src, sizes = '100vw', card = false) => (
  /^\/media\/work\/[^/]+$/.test(src || '')
    ? { srcSet: `${card ? `${src.replace('/work/', '/work/xs/')} 480w, ` : ''}${src.replace('/work/', '/work/sm/')} 800w, ${src} 1600w`, sizes, src }
    : /^\/media\/scene\/[^/]+$/.test(src || '')
      ? { srcSet: `${src.replace('/scene/', '/scene/sm/')} 1000w, ${src} 1980w`, sizes, src }
      : { src }
);
