import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Phone } from 'lucide-react';
import { useLang } from '../i18n';
import { usePageTitle } from '../seo';
import { useTop } from '../page';
import { business, businessJobs } from '../data/business';
import { projects } from '../data/projects';
import { placeName } from '../data/places';
import { photo } from '../photo';
import { lineUrl } from '../line';
import { sendToQuote } from '../quote';
import { ContactButtons, Crumbs, JobGrid, Opening, wrap } from './ProjectPages';
import Footer from './Footer';
import FloatingContact from './FloatingContact';

const h2 = 'text-2xl lg:text-4xl font-bold text-kb-dark !leading-[1.35]';
const linkStyle = 'inline-block py-2 font-semibold text-kb-dark underline decoration-kb-orange decoration-2 underline-offset-4 hover:text-kb-orange-dark';

// `building` is the matching answer in the quote form
const PLACES = [
  { building: 'industrial', label: { th: 'โรงงาน', en: 'Factory' } },
  { building: 'commercial', label: { th: 'โรงแรม / รีสอร์ท', en: 'Hotel / resort' } },
  { building: 'commercial', label: { th: 'ร้านค้า / สำนักงาน', en: 'Shop / office' } },
];
const BILLS = [
  { th: 'ไม่ถึง 10,000', en: 'Under 10,000' },
  { th: '10,000-50,000', en: '10,000-50,000' },
  { th: '50,000-100,000', en: '50,000-100,000' },
  { th: 'มากกว่า 100,000', en: 'Over 100,000' },
];

const Choices = ({ label, options, picked, onPick, className }) => {
  const { t } = useLang();
  return (
    <div role="group" aria-label={label}>
      <p className="font-semibold">{label}</p>
      <div className={`mt-3 grid gap-3 ${className}`}>
        {options.map((o) => (
          <button key={o.en} type="button" aria-pressed={picked === o} onClick={() => onPick(o)} className={`min-h-[3rem] rounded-xl px-2 py-2 font-semibold transition-colors ${picked === o ? 'bg-kb-orange text-kb-dark' : 'bg-white text-kb-dark hover:bg-orange-100'}`}>
            {t(o)}
          </button>
        ))}
      </div>
    </div>
  );
};

/** Place and bill go into the LINE message, or into the quote form. No price: these jobs are quoted one by one. */
const AskBusiness = ({ className = '' }) => {
  const { t } = useLang();
  const [place, setPlace] = useState(null);
  const [bill, setBill] = useState(null);
  const placeOptions = PLACES.map((p) => p.label);
  const answers = [
    place && t(`สถานที่: ${place.th}`, `Building: ${place.en}`),
    bill && t(`ค่าไฟเดือนละ ${bill.th} บาท`, `Monthly electricity bill: ${bill.en} THB`),
  ].filter(Boolean);
  const message = [t('สนใจติดตั้งโซลาร์เซลล์ให้ธุรกิจ', 'I am interested in solar for my business.'), ...answers, t(`ดูจากหน้า: ${business.title.th}`, `From the page: ${business.title.en}`)].join('\n');

  return (
    <section className={`bg-kb-peach text-kb-dark rounded-2xl p-6 sm:p-10 ${className}`}>
      <h2 className="text-2xl lg:text-3xl font-bold !leading-[1.35]">{t('ให้ครูบอลประเมินให้ก่อน', 'Get a first estimate from Kru Ball')}</h2>
      <div className="mt-6 space-y-6">
        <Choices label={t('จะติดที่ไหน', 'Where is it for?')} options={placeOptions} picked={place} onPick={setPlace} className="sm:grid-cols-3" />
        <Choices label={t('ค่าไฟเดือนละประมาณ (บาท)', 'Monthly bill, roughly (THB)')} options={BILLS} picked={bill} onPick={setBill} className="grid-cols-2 sm:grid-cols-4" />
      </div>
      <p className="mt-6 text-lg text-gray-700 leading-relaxed">{t('ส่งบิลค่าไฟกับรูปหลังคามาด้วย จะประเมินได้ใกล้เคียงขึ้น', 'Add your electricity bill and a photo of the roof for a closer estimate.')}</p>
      <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap gap-3">
        <a href={lineUrl(message)} target="_blank" rel="noopener noreferrer" className="btn-kb"><MessageCircle className="w-5 h-5" />{t('ส่งให้ครูบอลทาง LINE', 'Send to Kru Ball on LINE')}</a>
        <a href="tel:0872500566" className="btn-kb-ghost"><Phone className="w-5 h-5" />{t('โทร 087-250-0566', 'Call 087-250-0566')}</a>
      </div>
      <p className="mt-5 text-gray-700">
        {t('ไม่สะดวกตอนนี้ ', 'Not a good time? ')}
        <a
          href="/#contact"
          onClick={() => sendToQuote({
            building: PLACES[placeOptions.indexOf(place)]?.building || '',
            bill: bill && bill !== BILLS[0] ? 'over6000' : '',
            about: [t(business.title), ...answers].join(', '),
          })}
          className="inline-block py-2 font-semibold text-kb-dark underline decoration-kb-orange decoration-2 underline-offset-4"
        >
          {t('ฝากเบอร์ให้เราโทรกลับ', 'Leave your number and we will call back')}
        </a>
      </p>
    </section>
  );
};

/** One weekday: the hours the rate is high, and the hours the sun is up under them. */
const DayBar = () => {
  const { t } = useLang();
  const at = (from, to) => ({ left: `${(from / 24) * 100}%`, width: `${((to - from) / 24) * 100}%` });
  return (
    <figure className="mt-7 text-kb-dark font-semibold" role="img" aria-label={t('ค่าไฟแพง 9.00 ถึง 22.00 น. แผงผลิตไฟได้ดีราว 8.00 ถึง 16.00 น.', 'Rates are high from 9:00 to 22:00. Panels work best from about 8:00 to 16:00.')}>
      <div className="relative h-12 rounded-lg bg-white">
        <span className="absolute inset-y-0 grid place-items-center bg-kb-orange rounded-lg" style={at(9, 22)}>{t('ค่าไฟแพง', 'Peak rate')}</span>
      </div>
      <div className="relative h-12 mt-2 rounded-lg bg-white">
        <span className="absolute inset-y-0 grid place-items-center bg-kb-dark text-white rounded-lg" style={at(8, 16)}>{t('แผงผลิตไฟ', 'Solar')}</span>
      </div>
      <div className="relative h-7 mt-2 text-gray-600 text-base">
        <span className="absolute left-0">0.00</span>
        <span className="absolute -translate-x-1/2" style={{ left: '37.5%' }}>9.00</span>
        <span className="absolute -translate-x-1/2" style={{ left: '66.67%' }}>16.00</span>
        <span className="absolute -translate-x-1/2" style={{ left: '91.67%' }}>22.00</span>
      </div>
    </figure>
  );
};

/** /solar-factory-hotel-shop: real business jobs, how a business bill works, what to check first. */
const BusinessPage = () => {
  const { t } = useLang();
  usePageTitle(t(business.title));
  useTop(business.slug);

  return (
    <div className="bg-white">
      <Opening image={business.image} alt={t('แผงโซลาร์เต็มหลังคาโรงงานที่สมุทรปราการ', 'Panels across a factory roof in Samut Prakan')}>
        <Crumbs items={[[t('หน้าหลัก', 'Home'), '/']]} />
        <h1 className="mt-5 text-4xl lg:text-6xl font-bold !leading-[1.3]">{t('ติดโซลาร์เซลล์', 'Solar for')} <span className="block">{t('โรงงาน โรงแรม', 'factories, hotels')}</span> <span className="block">{t('และร้านค้า', 'and shops')}</span></h1>
        <p className="mt-6 text-lg lg:text-xl text-gray-700 leading-relaxed max-w-xl">
          {t(`ดูงานจริง ${businessJobs.length} แห่งที่เราติดตั้ง ตั้งแต่สำนักงาน 5kW ถึงโรงงาน 100kW ออกแบบตามเวลาที่แต่ละที่ใช้ไฟ`, `See ${businessJobs.length} sites we have installed, from a 5kW office to a 100kW factory, each designed around the hours it uses power.`)}
        </p>
        <div className="mt-8"><ContactButtons /></div>
      </Opening>

      <main>
        <section className={`${wrap} py-14 lg:py-24`}>
          <h2 className={h2}>{t('ธุรกิจแบบไหน ใช้ระบบแบบไหน', 'Which system fits which business')}</h2>
          <p className="mt-3 text-lg text-gray-700">{t('ตัวอย่างจาก 3 แห่งที่เราติดตั้งจริง', 'Three sites we have installed')}</p>
          <div className="mt-8 lg:mt-12 grid md:grid-cols-3 gap-12 md:gap-6 lg:gap-10">
            {business.examples.map(({ job, image, h, p, system, battery }) => (
              <article key={job.id} className="flex flex-col">
                <img loading="lazy" {...photo(image, '(max-width: 767px) 110vw, 400px')} alt="" className="w-full aspect-[4/3] object-cover rounded-2xl" />
                <h3 className="mt-5 text-xl lg:text-2xl font-bold text-kb-dark leading-snug">{t(h)}</h3>
                <p className="mt-2 mb-4 text-gray-700 leading-relaxed">{t(p)}</p>
                <dl className="mt-auto border-t-2 border-kb-orange">
                  {[
                    [t('ระบบ', 'System'), t(system)],
                    [t('แบตเตอรี่', 'Battery'), battery],
                    [t('ลดค่าไฟเดือนละ', 'Saves a month'), t(`${job.costSaving} บาท`, `${job.costSaving} THB`)],
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-baseline justify-between gap-3 border-b border-gray-200 py-3">
                      <dt className="text-gray-600">{label}</dt>
                      <dd className="font-semibold text-kb-dark text-right">{value}</dd>
                    </div>
                  ))}
                </dl>
                <Link to={`/projects/${job.slug}`} className={`mt-3 self-start ${linkStyle}`}>{t(`ดูงานนี้ที่${placeName(job.location).th}`, `See this job in ${placeName(job.location).en}`)}</Link>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-kb-light py-14 lg:py-24">
          <div className={`${wrap} grid lg:grid-cols-12 gap-10 lg:gap-16 lg:items-center`}>
            <img loading="lazy" {...photo('/media/work/5-05-2025-4.webp', '(max-width: 1023px) 110vw, 600px')} alt={t('ทีมช่างที่งานโรงงานในสมุทรปราการ', 'Our team at the factory job in Samut Prakan')} className="lg:col-span-5 w-full h-72 sm:h-96 lg:h-[44rem] object-cover rounded-2xl" />
            <div className="lg:col-span-7">
              <h2 className={h2}>{t('ค่าไฟธุรกิจแพงตอนที่แดดออกพอดี', 'Business power costs most while the sun is up')}</h2>
              <p className="mt-3 text-gray-700 lg:text-lg leading-relaxed">{t('มิเตอร์แบบ TOU คิดค่าไฟตามเวลา วันจันทร์ถึงศุกร์เป็นแบบนี้', 'A time-of-use meter charges by the hour. Monday to Friday looks like this.')}</p>
              <DayBar />
              <dl className="mt-4 border-t border-gray-300">
                {business.rates.map((r) => (
                  <div key={r.value} className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-b border-gray-300 py-5">
                    <dt className="self-center text-xl font-bold text-kb-dark">{t(r.name)}</dt>
                    <dd className="font-heading font-bold text-3xl lg:text-4xl text-kb-dark whitespace-nowrap">{r.value} <span className="text-lg font-semibold text-gray-600">{t(r.unit)}</span></dd>
                    <dd className="col-span-2 text-gray-700 lg:text-lg leading-relaxed">{t(r.p)}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-gray-600 leading-relaxed">
                {t('อัตราของการไฟฟ้านครหลวง สำหรับกิจการขนาดกลาง (30-999 kW) แรงดันต่ำกว่า 12 kV ยังไม่รวมค่า Ft และ VAT ที่อื่นอาจต่างจากนี้ ', 'MEA rates for a medium business (30-999 kW) below 12 kV, before Ft and VAT. Yours may differ. ')}
                <a href={business.ratesSource} target="_blank" rel="noopener noreferrer" className="font-semibold text-kb-dark underline decoration-kb-orange decoration-2 underline-offset-4">{t('ดูอัตราของ กฟน.', 'See the MEA rates')}</a>
              </p>
            </div>
          </div>
        </section>

        <section className={`${wrap} py-14 lg:py-24 grid lg:grid-cols-12 gap-10 lg:gap-16 lg:items-center`}>
          <div className="lg:col-span-7">
            <h2 className={h2}>{t('เช็ก 3 เรื่องนี้ก่อนติด', 'Check these three things first')}</h2>
            <div className="mt-8 space-y-8">
              {business.checks.map((c) => (
                <div key={c.h.en}>
                  <h3 className="text-lg lg:text-xl font-bold text-kb-dark leading-snug">{t(c.h)}</h3>
                  <p className="mt-1.5 text-gray-700 lg:text-lg leading-relaxed">{t(c.p)}</p>
                </div>
              ))}
            </div>
          </div>
          <img loading="lazy" {...photo('/media/work/30-01-2026-3.webp', '(max-width: 1023px) 110vw, 600px')} alt={t('ครูบอลที่งานติดตั้งสำนักงานในระยอง', 'Kru Ball at an office job in Rayong')} className="lg:col-span-5 w-full h-80 sm:h-[28rem] lg:h-[34rem] object-cover object-[60%_50%] rounded-2xl max-lg:order-first" />
        </section>

        <section className="bg-kb-light py-14 lg:py-24">
          <div className={wrap}>
            <h2 className={`mb-8 lg:mb-12 ${h2}`}>{t('งานธุรกิจอื่นที่เราติดตั้ง', 'More business jobs')}</h2>
            <JobGrid jobs={business.cards} heading="h3" />
            <Link to="/projects" className="btn-kb-ghost mt-10">{t(`ดูผลงานทั้งหมด ${projects.length} งาน`, `See all ${projects.length} projects`)}</Link>
          </div>
        </section>

        <section className={`${wrap} py-14 lg:py-24`}>
          <h2 className={h2}>{t('คำถามที่พบบ่อย', 'Common questions')}</h2>
          <div className="mt-8 lg:mt-12 border-t border-gray-300">
            {business.faq.map(({ q, a, link }) => (
              <div key={q.en} className="grid lg:grid-cols-12 gap-x-16 gap-y-2 border-b border-gray-300 py-6 lg:py-8">
                <h3 className="lg:col-span-5 text-lg lg:text-xl font-bold text-kb-dark leading-snug">{t(q)}</h3>
                <div className="lg:col-span-7">
                  <p className="text-gray-700 lg:text-lg leading-relaxed">{t(a)}</p>
                  {link && <Link to={link.to} className={`mt-1 ${linkStyle}`}>{t(link)}</Link>}
                </div>
              </div>
            ))}
          </div>
          <AskBusiness className="mt-14 lg:mt-20" />
        </section>
      </main>
      <Footer />
      <FloatingContact />
    </div>
  );
};

export default BusinessPage;
