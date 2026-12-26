import React from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../i18n';
import { usePageTitle } from '../seo';
import { useTop } from '../page';
import { ev, evJobs, threePhaseJobs } from '../data/ev';
import { projects } from '../data/projects';
import { placeName } from '../data/places';
import { photo } from '../photo';
import { ContactButtons, Crumbs, JobGrid, Opening, wrap } from './ProjectPages';
import AskBox from './AskBox';
import Footer from './Footer';
import FloatingContact from './FloatingContact';

const h2 = 'text-2xl lg:text-4xl font-bold text-kb-dark !leading-[1.35]';
const linkStyle = 'inline-block py-2 font-semibold text-kb-dark underline decoration-kb-orange decoration-2 underline-offset-4 hover:text-kb-orange-dark';

/** /solar-ev-3-phase: real EV and three-phase jobs, chargers compared, what to check first. */
const EvPage = () => {
  const { t } = useLang();
  usePageTitle(t(ev.title));
  useTop(ev.slug);

  return (
    <div className="bg-white">
      <Opening image={ev.image} alt={t('บ้านที่อุบลราชธานี ติดที่ชาร์จรถไว้ในโรงรถ', 'A garage with car chargers at a home in Ubon Ratchathani')}>
        <Crumbs items={[[t('หน้าหลัก', 'Home'), '/']]} />
        <h1 className="mt-5 text-4xl lg:text-6xl font-bold !leading-[1.3]">{t('ติดโซลาร์เซลล์', 'Solar for')} <span className="block">{t('ชาร์จรถ EV', 'EV charging')}</span> <span className="block">{t('และบ้านไฟ 3 เฟส', 'and 3-phase homes')}</span></h1>
        <p className="mt-6 text-lg lg:text-xl text-gray-700 leading-relaxed max-w-xl">
          {t(`เราติดตั้งโซลาร์พร้อมที่ชาร์จรถมาแล้ว ${evJobs.length} งาน และระบบ 3\u00A0เฟส ${threePhaseJobs.length}\u00A0งาน ออกแบบตามการใช้ไฟและรถของแต่ละบ้าน`, `We have installed ${evJobs.length} systems with an EV charger and ${threePhaseJobs.length} on three-phase supply, each designed around the home and the car.`)}
        </p>
        <div className="mt-8"><ContactButtons /></div>
      </Opening>

      <main>
        <section className={`${wrap} py-14 lg:py-24`}>
          <h2 className={h2}>{t('บ้านแบบไหน ใช้ระบบแบบไหน', 'Which system fits which home')}</h2>
          <p className="mt-3 text-lg text-gray-700">{t('ตัวอย่างจากบ้าน 3 หลังที่เราติดตั้งจริง', 'Three homes we have installed')}</p>
          <div className="mt-8 lg:mt-12 grid md:grid-cols-3 gap-12 md:gap-6 lg:gap-10">
            {ev.examples.map(({ job, image, h, p, system, charger, battery, upTo }) => (
              <article key={job.id} className="flex flex-col">
                <img loading="lazy" {...photo(image, '(max-width: 767px) 110vw, 400px')} alt="" className="w-full aspect-[4/3] object-cover rounded-2xl" />
                <h3 className="mt-5 text-xl lg:text-2xl font-bold text-kb-dark leading-snug">{t(h)}</h3>
                <p className="mt-2 text-gray-700 leading-relaxed md:min-h-[5rem] lg:min-h-[3.5rem]">{t(p)}</p>
                <dl className="mt-4 border-t-2 border-kb-orange">
                  {[
                    [t('ระบบ', 'System'), t(system)],
                    [t('ที่ชาร์จรถ', 'Car charger'), charger],
                    [t('แบตเตอรี่', 'Battery'), typeof battery === 'string' ? battery : t(battery)],
                    [upTo ? t('ลดค่าไฟได้สูงสุดราว', 'Saves up to about') : t('ลดค่าไฟได้ประมาณ', 'Saves about'), t(`${job.costSaving} บาท/เดือน`, `${job.costSaving} THB/month`)],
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
            <img loading="lazy" {...photo('/media/work/20-03-2026-4.webp', '(max-width: 1023px) 110vw, 600px')} alt={t('ที่ชาร์จรถที่เราติดตั้งในชลบุรี', 'A car charger we installed in Chonburi')} className="lg:col-span-5 w-full h-72 sm:h-96 lg:h-[34rem] object-cover rounded-2xl" />
            <div className="lg:col-span-7">
              <h2 className={h2}>{t('ชาร์จ 1 ชั่วโมง วิ่งได้กี่กิโล', 'How far one hour of charging takes you')}</h2>
              <dl className="mt-6 lg:mt-8 border-t border-gray-300">
                {ev.chargers.map((c) => (
                  <div key={c.name} className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-b border-gray-300 py-5">
                    <dt className="self-center text-xl font-bold text-kb-dark">{c.name}</dt>
                    <dd className="font-heading font-bold text-3xl lg:text-4xl text-kb-dark whitespace-nowrap">{c.range} <span className="text-lg font-semibold text-gray-600">{t('กม.', 'km')}</span></dd>
                    <dd className="col-span-2 text-gray-700 lg:text-lg leading-relaxed">{t(c.p)}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-gray-600 leading-relaxed">{t('ประมาณจากรถที่ใช้ไฟ 18 หน่วยต่อ 100 กม. ชาร์จเต็มกำลังของเครื่อง ของจริงขึ้นกับรุ่นรถและไฟที่บ้านมีเหลือตอนนั้น', 'Estimated for a car using 18 kWh per 100 km, charging at full power. The real figure depends on the car and the power your home has to spare.')}</p>
            </div>
          </div>
        </section>

        <section className={`${wrap} py-14 lg:py-24 grid lg:grid-cols-12 gap-10 lg:gap-16 lg:items-center`}>
          <div className="lg:col-span-7">
            <h2 className={h2}>{t('เช็ก 3 เรื่องนี้ก่อนติด', 'Check these three things first')}</h2>
            <div className="mt-8 space-y-8">
              {ev.checks.map((c) => (
                <div key={c.h.en}>
                  <h3 className="text-lg lg:text-xl font-bold text-kb-dark leading-snug">{t(c.h)}</h3>
                  <p className="mt-1.5 text-gray-700 lg:text-lg leading-relaxed">{t(c.p)}</p>
                  {c.link && <Link to={c.link.to} className={linkStyle}>{t(c.link)}</Link>}
                </div>
              ))}
            </div>
            <p className="mt-8 rounded-2xl bg-kb-peach p-5 text-kb-dark lg:text-lg leading-relaxed">{t('ไม่แน่ใจข้อไหน ถ่ายรูปมิเตอร์กับบิลค่าไฟแล้ว', 'Not sure? Photograph your meter and electricity bill,')}{' '}<a href="https://line.me/R/ti/p/@kbsolar" target="_blank" rel="noopener noreferrer" className="font-semibold underline decoration-kb-orange decoration-2 underline-offset-4 hover:text-kb-orange-dark">{t('ส่งมาทาง LINE', 'send them on LINE')}</a>{' '}{t('เราดูให้ได้', 'and we will check for you.')}</p>
          </div>
          <img loading="lazy" {...photo('/media/work/1-06-2026-3.webp', '(max-width: 1023px) 110vw, 600px')} alt={t('ครูบอลที่งานติดตั้งในปากช่อง', 'Kru Ball at a job in Pak Chong')} className="lg:col-span-5 w-full h-80 sm:h-[28rem] lg:h-[38rem] object-cover object-[60%_50%] rounded-2xl max-lg:order-first" />
        </section>

        <section className="bg-kb-light py-14 lg:py-24">
          <div className={wrap}>
            <h2 className={`mb-8 lg:mb-12 ${h2}`}>{t('งานที่มีที่ชาร์จรถ', 'Jobs with a car charger')}</h2>
            <JobGrid jobs={ev.evCards} heading="h3" />
            <h2 className={`mt-14 lg:mt-24 mb-8 lg:mb-12 ${h2}`}>{t('งานไฟ 3 เฟส', 'Three-phase jobs')}</h2>
            <JobGrid jobs={ev.threePhaseCards} heading="h3" />
            <Link to="/projects" className="btn-kb-ghost mt-10">{t(`ดูผลงานทั้งหมด ${projects.length} งาน`, `See all ${projects.length} projects`)}</Link>
          </div>
        </section>

        <section className={`${wrap} py-14 lg:py-24`}>
          <h2 className={h2}>{t('คำถามที่พบบ่อย', 'Common questions')}</h2>
          <div className="mt-8 lg:mt-12 border-t border-gray-300">
            {ev.faq.map(({ q, a, link }) => (
              <div key={q.en} className="grid lg:grid-cols-12 gap-x-16 gap-y-2 border-b border-gray-300 py-6 lg:py-8">
                <h3 className="lg:col-span-5 text-lg lg:text-xl font-bold text-kb-dark leading-snug">{t(q)}</h3>
                <div className="lg:col-span-7">
                  <p className="text-gray-700 lg:text-lg leading-relaxed">{t(a)}</p>
                  {link && <Link to={link.to} className={`mt-1 ${linkStyle}`}>{t(link)}</Link>}
                </div>
              </div>
            ))}
          </div>
          <AskBox about={t(ev.title)} note={t('ราคานี้เป็นระบบ 1 เฟส ยังไม่รวมที่ชาร์จรถ', 'This price is for single-phase supply and does not include a car charger.')} className="mt-14 lg:mt-20" />
        </section>
      </main>
      <Footer />
      <FloatingContact />
    </div>
  );
};

export default EvPage;
