import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLang } from '../i18n';
import { photo } from '../photo';
import { placeName, provinceIdMap, shapeName } from '../data/places';
import { projects, provincePage, sizeRange, useProjectText } from '../data/projects';

// Jobs per place, most first. Places without a shape on the map (Laos) are only in the list.
const places = Object.entries(projects.reduce((all, p) => {
  (all[p.location] = all[p.location] || []).push(p);
  return all;
}, {})).map(([name, jobs]) => ({ name, jobs, id: provinceIdMap[name] })).sort((a, b) => b.jobs.length - a.jobs.length);
const byId = Object.fromEntries(places.filter((p) => p.id).map((p) => [p.id, p]));
const provinceCount = Object.keys(byId).length;

const HOME = 'นครราชสีมา';
const SELECTED = '#C2410C';
const steps = [
  { from: 6, fill: '#F97316', th: '6 งานขึ้นไป', en: '6 or more' },
  { from: 2, fill: '#FDBA74', th: '2-5 งาน', en: '2-5 jobs' },
  { from: 1, fill: '#FED7AA', th: '1 งาน', en: '1 job' },
];
const fillFor = (count) => steps.find((s) => count >= s.from)?.fill || '#E2E8F0';

// Bangkok and its neighbours are too small to tap, so they are drawn again, enlarged, in the empty sea on the right.
const LENS = { x: 398, y: 424, w: 123, h: 82 };
const INSET = { x: 505, y: 640, w: 345, h: 230 };
const inLens = ([x, y]) => x > LENS.x && x < LENS.x + LENS.w && y > LENS.y && y < LENS.y + LENS.h;

const Shapes = ({ shapes, selected, line, onPick, onPoint }) => {
  // The chosen province goes last so its outline is not covered by its neighbours
  const ordered = [...shapes].sort((a, b) => (a.id === selected) - (b.id === selected));
  return ordered.map(({ id, d }) => {
    const place = byId[id];
    const chosen = id === selected;
    return (
      <path
        key={id}
        d={d}
        fill={chosen ? SELECTED : fillFor(place?.jobs.length || 0)}
        stroke="#FFFFFF"
        strokeWidth={chosen ? line * 2 : line}
        strokeLinejoin="round"
        className={`transition-[fill,filter] duration-200 ${place ? 'cursor-pointer hover:brightness-90' : ''}`}
        onClick={place ? () => onPick(place.name) : undefined}
        onPointerMove={(e) => e.pointerType === 'mouse' && onPoint({ id, x: e.clientX, y: e.clientY })}
      />
    );
  });
};

const Counts = ({ shapes, selected, inset, className }) => shapes
  .filter(({ id, at }) => byId[id]?.jobs.length > 1 && at && inLens(at) === inset)
  .map(({ id, at }) => (
    <text
      key={id}
      x={at[0]}
      y={at[1]}
      textAnchor="middle"
      dominantBaseline="central"
      fill={id === selected ? '#FFFFFF' : '#0D1B2E'}
      className={`pointer-events-none font-heading font-bold ${className}`}
    >
      {byId[id].jobs.length}
    </text>
  ));

const JobPhoto = ({ job, className, sizes, children }) => {
  const { t } = useLang();
  const { tx } = useProjectText(t);
  return (
    <div className={`relative overflow-hidden bg-gray-200 ${className}`}>
      <img loading="lazy" {...photo(job.images[0], sizes)} alt={tx(job.title)} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
      {children}
    </div>
  );
};

/** The country shaded by number of jobs, beside the jobs of the chosen province. */
const ThailandMap = ({ onOpen }) => {
  const { t } = useLang();
  const { tx } = useProjectText(t);
  const mapRef = useRef(null);
  const panelRef = useRef(null);
  const near = useInView(mapRef, { once: true, margin: '600px' });
  const [shapes, setShapes] = useState([]);
  const [chosen, setChosen] = useState(HOME);
  const [point, setPoint] = useState(null);

  // The outlines are a 220 KB file, so they load only when the map is close
  useEffect(() => {
    if (!near) return undefined;
    let live = true;
    fetch('/thailand-map.svg')
      .then((r) => r.text())
      .then((text) => {
        if (!live) return;
        const doc = new DOMParser().parseFromString(text, 'text/html');
        setShapes([...doc.querySelectorAll('path[id^="TH"]')].map((p) => {
          const c = doc.querySelector(`circle[id="${p.id}"]`);
          return { id: p.id, name: p.getAttribute('name'), d: p.getAttribute('d'), at: c && [+c.getAttribute('cx'), +c.getAttribute('cy')] };
        }));
      })
      .catch((err) => console.error('Failed to load the map:', err));
    return () => { live = false; };
  }, [near]);

  const place = useMemo(() => places.find((p) => p.name === chosen), [chosen]);
  const page = provincePage(chosen);
  const [first, ...others] = place.jobs;
  const rows = others.slice(0, 3);
  const few = rows.length === 0; // a single job gets a larger photo and its description
  const jobsLabel = (n) => t(`${n} งาน`, `${n} ${n === 1 ? 'job' : 'jobs'}`);

  // One job, or several of the same size, reads as a single number
  const [low, high] = sizeRange(place.jobs).split('-');
  const range = low === high ? low : `${low}-${high}`;
  const panelRange = t(`แผงรวม ${range} kWp`, `${range} kWp of panels`);
  const panels = (job) => t(`แผงรวม ${job.systemSize} kWp`, `${job.systemSize} kWp of panels`);

  // On phones the jobs sit below the map, so a tap brings them into view
  const pick = (name) => {
    setChosen(name);
    if (window.matchMedia('(max-width: 1023px)').matches) panelRef.current?.scrollIntoView({ block: 'start' });
  };

  const open = (job) => (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; // open the job's page in a new tab
    e.preventDefault();
    onOpen(job);
  };

  const hovered = point && shapes.find((s) => s.id === point.id);
  const box = mapRef.current?.getBoundingClientRect();
  const shared = { shapes, selected: place.id, onPick: pick, onPoint: setPoint };

  return (
    <div className="mt-12 md:mt-20 lg:mt-28 grid lg:grid-cols-12 lg:grid-rows-[auto_1fr] gap-x-12 gap-y-6 lg:gap-y-10">
      <div className="lg:col-span-5">
        <h3 className="text-3xl lg:text-5xl font-bold text-kb-dark !leading-[1.25]">{t('พื้นที่ติดตั้งทั่วประเทศ', 'Installations nationwide')}</h3>
        <p className="mt-3 lg:mt-4 text-gray-600 text-lg text-balance">
          {t(`${projects.length} งานใน ${provinceCount} จังหวัดและประเทศลาว กดจังหวัดสีส้มเพื่อดูงาน`, `${projects.length} jobs in ${provinceCount} provinces and Laos. Pick an orange province to see them.`)}
        </p>
      </div>

      {/* Map */}
      <div ref={mapRef} className="relative lg:col-span-7 lg:row-span-2" onPointerLeave={() => setPoint(null)}>
        <svg viewBox="248 40 607 920" className="block w-full h-auto max-h-[560px] lg:max-h-[820px]" aria-hidden="true">
          <Shapes {...shared} line={1} />
          <Counts shapes={shapes} selected={place.id} inset={false} className="text-[22px] lg:text-[17px]" />
          {shapes.length > 0 && (
            <>
              <g fill="none" stroke="#0D1B2E" strokeWidth="1.5" className="pointer-events-none">
                <rect x={LENS.x} y={LENS.y} width={LENS.w} height={LENS.h} rx="6" />
                <path d={`M${LENS.x + LENS.w - 12} ${LENS.y + LENS.h}V${INSET.y}`} />
              </g>
              <rect x={INSET.x} y={INSET.y} width={INSET.w} height={INSET.h} rx="14" fill="#FFFFFF" />
              <clipPath id="map-inset"><rect x={INSET.x} y={INSET.y} width={INSET.w} height={INSET.h} rx="14" /></clipPath>
              <g clipPath="url(#map-inset)">
                <svg x={INSET.x} y={INSET.y} width={INSET.w} height={INSET.h} viewBox={`${LENS.x} ${LENS.y} ${LENS.w} ${LENS.h}`}>
                  <Shapes {...shared} line={0.6} />
                  <Counts shapes={shapes} selected={place.id} inset className="text-[9.5px] lg:text-[8px]" />
                </svg>
              </g>
              <rect x={INSET.x} y={INSET.y} width={INSET.w} height={INSET.h} rx="14" fill="none" stroke="#0D1B2E" strokeWidth="1.5" className="pointer-events-none" />
              <text x={INSET.x + INSET.w} y={INSET.y - 14} textAnchor="end" fill="#0D1B2E" className="font-semibold text-[24px] lg:text-[19px]">
                {t('กรุงเทพฯ และรอบ ๆ', 'Bangkok area')}
              </text>
            </>
          )}
        </svg>

        <ul className="absolute right-0 top-0 lg:top-4 space-y-1 text-sm lg:text-base text-gray-600">
          {steps.map((s) => (
            <li key={s.from} className="flex items-center gap-2">
              <span className="w-4 h-4 rounded" style={{ background: s.fill }} />
              {t(s.th, s.en)}
            </li>
          ))}
        </ul>

        {hovered && box && (
          <div
            className="absolute z-10 pointer-events-none -translate-x-1/2 -translate-y-full rounded-lg bg-white shadow-lg px-3 py-2 whitespace-nowrap"
            style={{ left: point.x - box.left, top: point.y - box.top - 14 }}
          >
            <span className="font-bold text-kb-dark">{t(shapeName(hovered.id, hovered.name))}</span>
            <span className="ml-2 text-gray-600">{byId[hovered.id] ? jobsLabel(byId[hovered.id].jobs.length) : t('ยังไม่มีงานลงเว็บ', 'No jobs listed yet')}</span>
          </div>
        )}
      </div>

      {/* Jobs in the chosen province */}
      <div ref={panelRef} className="lg:col-span-5 scroll-mt-24">
        <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
          <label className="relative inline-flex items-center border-b-[3px] border-kb-orange focus-within:ring-2 focus-within:ring-kb-orange focus-within:ring-offset-4 focus-within:ring-offset-kb-light pb-1.5">
            <span className="sr-only">{t('เลือกจังหวัด', 'Choose a province')}</span>
            <span aria-hidden="true" className="font-heading font-bold text-kb-dark text-2xl lg:text-3xl leading-[1.5]">{t(placeName(chosen))}</span>
            <ChevronDown aria-hidden="true" className="ml-2 w-6 h-6 text-kb-dark" />
            <select value={chosen} onChange={(e) => setChosen(e.target.value)} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer text-base">
              {places.map((p) => <option key={p.name} value={p.name}>{`${t(placeName(p.name))} (${p.jobs.length})`}</option>)}
            </select>
          </label>
          <p className="pb-1 text-gray-600" aria-live="polite">
            <span className="font-semibold text-kb-dark">{jobsLabel(place.jobs.length)}</span>
            <span className="ml-3">{panelRange}</span>
          </p>
        </div>

        <div key={chosen} className="mt-5 animate-map-panel">
          <a href={`/projects/${first.slug}`} onClick={open(first)} className="group block rounded-2xl overflow-hidden">
            <JobPhoto job={first} sizes="(max-width: 1023px) 100vw, 500px" className={few ? 'aspect-[3/2] lg:aspect-[8/7]' : 'aspect-[3/2]'}>
              <div className="absolute inset-0 bg-gradient-to-t from-kb-dark/90 via-kb-dark/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 lg:p-5">
                <p className="font-heading font-bold text-white text-xl lg:text-2xl leading-snug line-clamp-2">{tx(first.title)}</p>
                <p className="mt-1 font-semibold text-white">{panels(first)}</p>
              </div>
            </JobPhoto>
          </a>
          {few && <p className="mt-4 text-gray-600 text-lg leading-relaxed">{tx(first.description)}</p>}
          <ul>
            {rows.map((job) => (
              <li key={job.id} className="border-b border-gray-200 last:border-0">
                <a href={`/projects/${job.slug}`} onClick={open(job)} className="group flex items-center gap-4 py-3">
                  <JobPhoto job={job} sizes="96px" className="w-24 h-16 flex-shrink-0 rounded-lg" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-kb-dark leading-snug line-clamp-2 group-hover:text-kb-orange-dark transition-colors">{tx(job.title)}</span>
                    <span className="block text-gray-600">{panels(job)}</span>
                  </span>
                  <ChevronRight className="w-5 h-5 flex-shrink-0 text-gray-400 group-hover:text-kb-orange-dark transition-colors" />
                </a>
              </li>
            ))}
          </ul>
          {page && place.jobs.length > rows.length + 1 && (
            <Link to={`/projects/province/${page.slug}`} className="mt-3 inline-flex items-center min-h-[44px] font-semibold text-kb-dark underline decoration-kb-orange decoration-2 underline-offset-4 hover:text-kb-orange-dark">
              {t(`ดูทั้งหมด ${place.jobs.length} งานใน${placeName(chosen).th}`, `See all ${place.jobs.length} jobs in ${placeName(chosen).en}`)}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default ThailandMap;
