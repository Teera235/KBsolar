import React from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../i18n';
import { usePageTitle } from '../seo';
import { useTop } from '../page';
import { addBattery as page } from '../data/addBattery';
import { projects } from '../data/projects';
import { placeName } from '../data/places';
import { photo } from '../photo';
import { ContactButtons, Crumbs, JobGrid, Opening, wrap } from './ProjectPages';
import AskChoices from './AskChoices';
import Footer from './Footer';
import FloatingContact from './FloatingContact';

const h2 = 'text-2xl lg:text-4xl font-bold text-kb-dark !leading-[1.35]';
const linkStyle = 'inline-block py-2 font-semibold text-kb-dark underline decoration-kb-orange decoration-2 underline-offset-4 hover:text-kb-orange-dark';

/** /add-battery-to-solar: how much of an old system can stay, how big a battery, what photos to send. */
const AddBatteryPage = () => {
  const { t } = useLang();
  usePageTitle(t(page.title));
  useTop(page.slug);

  return (
    <div className="bg-white">
      <Opening image={page.image} alt={t('ครูบอลกับแบตเตอรี่ที่เพิ่มให้บ้านในกรุงเทพฯ', 'Kru Ball with batteries added at a Bangkok home')}>
        <Crumbs items={[[t('หน้าหลัก', 'Home'), '/']]} />
        <h1 className="mt-5 text-4xl lg:text-6xl font-bold !leading-[1.3]">{t('มีโซลาร์แล้ว', 'Add a battery')} <span className="block">{t('อยากเพิ่มแบตเตอรี่', 'to your solar')}</span></h1>
        <p className="mt-6 text-lg lg:text-xl text-gray-700 leading-relaxed max-w-xl">
          {t('เก็บไฟไว้ใช้ตอนกลางคืนหรือตอนไฟดับ หลายบ้านใช้ของเดิมต่อได้ ไม่ต้องเริ่มใหม่ทั้งหมด', 'Keep power for the night or an outage. Many homes can keep what they have instead of starting again.')}
        </p>
        <div className="mt-8"><ContactButtons /></div>
      </Opening>

      <main>
        <section className={`${wrap} py-14 lg:py-24`}>
          <h2 className={h2}>{t('ของเดิมต้องเปลี่ยนแค่ไหน', 'How much has to change')}</h2>
          <p className="mt-3 text-lg text-gray-700">{t('ขึ้นกับอินเวอร์เตอร์ที่มีอยู่และอายุของระบบ ดูจากบ้าน 3 หลังที่เราทำจริง', 'It depends on your inverter and the age of the system. Here are three homes we worked on.')}</p>
          <div className="mt-8 lg:mt-12 grid md:grid-cols-3 gap-12 md:gap-6 lg:gap-10">
            {page.examples.map(({ job, image, h, p, rows }) => (
              <article key={job.id} className="flex flex-col">
                <img loading="lazy" {...photo(image, '(max-width: 767px) 110vw, 400px')} alt="" className="w-full aspect-[4/3] object-cover rounded-2xl" />
                <h3 className="mt-5 text-xl lg:text-2xl font-bold text-kb-dark leading-snug">{t(h)}</h3>
                <p className="mt-2 mb-4 text-gray-700 leading-relaxed">{t(p)}</p>
                <dl className="mt-auto border-t-2 border-kb-orange">
                  {rows.map(([label, value]) => (
                    <div key={label.en} className="flex items-baseline justify-between gap-3 border-b border-gray-200 py-3">
                      <dt className="text-gray-600">{t(label)}</dt>
                      <dd className="font-semibold text-kb-dark text-right">{typeof value === 'string' ? value : t(value)}</dd>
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
            <img loading="lazy" {...photo('/media/work/3-07-2026-2.webp', '(max-width: 1023px) 110vw, 600px')} alt={t('แบตเตอรี่ที่เพิ่มให้ร้านเต้าหู้ในนครปฐม', 'Batteries added at a tofu maker in Nakhon Pathom')} className="lg:col-span-5 w-full h-72 sm:h-96 lg:h-[38rem] object-cover rounded-2xl" />
            <div className="lg:col-span-7">
              <h2 className={h2}>{t('แบตเตอรี่ขนาดไหน ใช้ได้กี่ชั่วโมง', 'How long each size lasts')}</h2>
              <dl className="mt-6 lg:mt-8 border-t border-gray-300">
                {page.sizes.map((s) => (
                  <div key={s.kwh} className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-b border-gray-300 py-5">
                    <dt className="self-center text-xl font-bold text-kb-dark">{s.kwh} kWh</dt>
                    <dd className="font-heading font-bold text-3xl lg:text-4xl text-kb-dark whitespace-nowrap">{s.hours} <span className="text-lg font-semibold text-gray-600">{t('ชม.', 'hrs')}</span></dd>
                    <dd className="col-span-2 text-gray-700 lg:text-lg leading-relaxed">{t(s.p)}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-gray-600 leading-relaxed">{t('คิดจากการใช้ไฟต่อเนื่องราว 1.4 kW เปิดแอร์หลายตัวพร้อมกันจะหมดเร็วกว่านี้', 'Based on a steady load of about 1.4 kW. Several air conditioners at once will drain it faster.')}</p>
              <h3 className="mt-8 text-lg lg:text-xl font-bold text-kb-dark">{t('ดูว่าบ้านคุณใช้ไฟกลางคืนเท่าไหร่', 'Find out what you use at night')}</h3>
              <p className="mt-1.5 text-gray-700 lg:text-lg leading-relaxed">{t('จดเลขมิเตอร์ตอน 6 โมงเย็น แล้วจดอีกครั้งตอน 6 โมงเช้า เลขที่ต่างกันคือหน่วยไฟ (kWh) ที่แบตเตอรี่ต้องจ่ายแทน', 'Note the meter at 6 pm and again at 6 am. The difference is the units (kWh) a battery would have to supply.')}</p>
            </div>
          </div>
        </section>

        <section className={`${wrap} py-14 lg:py-24 grid lg:grid-cols-12 gap-10 lg:gap-16 lg:items-center`}>
          <div className="lg:col-span-7">
            <h2 className={h2}>{t('ถ่าย 4 รูปนี้ส่งมาให้เราดู', 'Send us these four photos')}</h2>
            <div className="mt-8 space-y-7">
              {page.photos.map((c) => (
                <div key={c.h.en}>
                  <h3 className="text-lg lg:text-xl font-bold text-kb-dark leading-snug">{t(c.h)}</h3>
                  <p className="mt-1.5 text-gray-700 lg:text-lg leading-relaxed">{t(c.p)}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 rounded-2xl bg-kb-peach p-5 text-kb-dark lg:text-lg leading-relaxed"><a href="https://line.me/R/ti/p/@kbsolar" target="_blank" rel="noopener noreferrer" className="font-semibold underline decoration-kb-orange decoration-2 underline-offset-4 hover:text-kb-orange-dark">{t('ส่งรูปมาทาง LINE', 'Send them on LINE')}</a>{' '}{t('เราบอกให้ก่อนว่าของเดิมใช้ต่อได้แค่ไหน', 'and we will tell you how much of your system can stay.')}</p>
          </div>
          <img loading="lazy" {...photo('/media/work/2-12-2026-2.webp', '(max-width: 1023px) 110vw, 600px')} alt={t('ครูบอลกับแบตเตอรี่ที่เพิ่มให้ร้านค้าในอำนาจเจริญ', 'Kru Ball with batteries added at a shop in Amnat Charoen')} className="lg:col-span-5 w-full h-80 sm:h-[28rem] lg:h-[38rem] object-cover rounded-2xl max-lg:order-first" />
        </section>

        <section className="bg-kb-light py-14 lg:py-24">
          <div className={wrap}>
            <h2 className={`mb-8 lg:mb-12 ${h2}`}>{t('งานอื่นที่ทำต่อจากระบบเดิม', 'More jobs that built on an old system')}</h2>
            <JobGrid jobs={page.cards} heading="h3">
              {/* Fills the fourth place when the cards sit two by two */}
              <a href="https://line.me/R/ti/p/@kbsolar" target="_blank" rel="noopener noreferrer" className="lg:hidden aspect-[4/3] rounded-2xl bg-kb-peach p-4 flex flex-col justify-center text-kb-dark">
                <span className="text-base sm:text-xl font-bold leading-snug">{t('ของคุณเป็นแบบไหน', 'What do you have?')}</span>
                <span className="mt-1 font-semibold underline decoration-kb-orange decoration-2 underline-offset-4">{t('ส่งรูปทาง LINE', 'Send photos on LINE')}</span>
              </a>
            </JobGrid>
            <Link to="/projects" className="btn-kb-ghost mt-10">{t(`ดูผลงานทั้งหมด ${projects.length} งาน`, `See all ${projects.length} projects`)}</Link>
          </div>
        </section>

        <section className={`${wrap} py-14 lg:py-24`}>
          <h2 className={h2}>{t('คำถามที่พบบ่อย', 'Common questions')}</h2>
          <div className="mt-8 lg:mt-12 border-t border-gray-300">
            {page.faq.map(({ q, a, link, source }) => (
              <div key={q.en} className="grid lg:grid-cols-12 gap-x-16 gap-y-2 border-b border-gray-300 py-6 lg:py-8">
                <h3 className="lg:col-span-5 text-lg lg:text-xl font-bold text-kb-dark leading-snug">{t(q)}</h3>
                <div className="lg:col-span-7">
                  <p className="text-gray-700 lg:text-lg leading-relaxed">{t(a)}</p>
                  {link && <Link to={link.to} className={`mt-1 ${linkStyle}`}>{t(link)}</Link>}
                  {source && <a href={source.href} target="_blank" rel="noopener noreferrer" className={`mt-1 ${linkStyle}`}>{t(source)}</a>}
                </div>
              </div>
            ))}
          </div>
          <AskChoices {...page.ask} about={page.title} className="mt-14 lg:mt-20" />
        </section>
      </main>
      <Footer />
      <FloatingContact />
    </div>
  );
};

export default AddBatteryPage;
