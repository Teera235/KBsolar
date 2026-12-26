import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useLang } from '../i18n';

/** Words the browser wrongly splits at a line end; invisible joiners keep each one whole on screen. */
const UNBROKEN = ['ออนกริด', 'ออฟกริด', 'ไฮบริด', 'เม้าท์ติ้ง', 'โซลาร์เซลล์', 'โซล่าเซลล์'];
export const keepWords = (text) => UNBROKEN.reduce((s, w) => s.replaceAll(w, w.replace(/[ก-ฮเ-ไ]/g, (c, i) => (i ? `\u2060${c}` : c))), String(text));

/**
 * Section heading used by every section: large, left-aligned, one colour. The subtitle sits to its
 * right on wide screens, or under it with `stacked`. `title` + `highlight` are one sentence in two
 * parts: a space goes between them in English, and in Thai only next to Latin text.
 */
export function SectionHeading({ title, highlight, subtitle, stacked = false, className = '' }) {
  const { lang } = useLang();
  const latinEdge = /[A-Za-z0-9]$/.test(String(title || '')) || /^[A-Za-z0-9]/.test(String(highlight || ''));
  const gap = title && highlight && (lang === 'en' || latinEdge) ? ' ' : '';
  return (
    <div className={`mb-7 md:mb-10 lg:mb-14 ${stacked ? '' : 'lg:flex lg:items-end lg:justify-between lg:gap-16'} ${className}`}>
      <h2 className={`max-w-3xl text-[2rem] sm:text-5xl lg:text-[3.5rem] font-bold !leading-[1.25] text-kb-dark`}>
        {/* Two whole phrases with a break point between them, so Thai wraps there and not mid-word */}
        {title && <span className="inline-block">{title}</span>}{gap}<wbr />{highlight && <span className="inline-block">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className={`mt-3 md:mt-4 text-base sm:text-lg leading-relaxed max-w-md ${stacked ? '' : 'lg:mt-0 lg:pb-2 lg:w-[24rem] lg:flex-shrink-0'} text-gray-600`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

/**
 * Detail that phones keep folded behind a button; wider screens always show it.
 * `measured` keeps the folded content laid out, for content that reads its own size (a slider).
 */
export function More({ label, children, measured = false, className = '' }) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className={open ? '' : measured ? 'max-md:h-0 max-md:overflow-hidden max-md:invisible' : 'max-md:hidden'}>{children}</div>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={`md:hidden inline-flex items-center gap-1.5 min-h-[44px] font-semibold text-kb-dark underline decoration-kb-orange decoration-2 underline-offset-4 ${className}`}
      >
        {open ? t('ย่อ', 'Show less') : label}
        <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
    </>
  );
}

/**
 * Number that counts up the first time it scrolls into view.
 * Accepts strings like "150,000", "4-6", "70", "12.5": the last number in the string counts,
 * the rest is kept as written (so "4-6" counts 4-0 → 4-6). Non-numeric values render as-is.
 */
export function CountUp({ value, duration = 1.6, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduce = useReducedMotion();
  const str = String(value);
  const match = str.match(/(\d[\d,]*\.?\d*)(?!.*\d)/);
  const [shown, setShown] = useState(str);
  const count = useRef(false);

  // Only a number that is still below the screen starts from 0: one already being read stays as it is
  useEffect(() => {
    if (!match || reduce || ref.current.getBoundingClientRect().top < window.innerHeight) return;
    count.current = true;
    setShown(str.replace(match[1], '0'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!match || reduce || !count.current) { setShown(str); return undefined; }
    if (!inView) return undefined;
    const target = parseFloat(match[1].replace(/,/g, ''));
    const decimals = (match[1].split('.')[1] || '').length;
    const comma = match[1].includes(',');
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / (duration * 1000));
      const eased = 1 - Math.pow(1 - p, 3);
      const n = target * eased;
      const txt = comma ? n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
                        : n.toFixed(decimals);
      setShown(str.replace(match[1], txt));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, str, reduce, duration]);

  return <span ref={ref} className={className}>{shown}</span>;
}
