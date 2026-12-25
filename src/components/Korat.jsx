import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone } from 'lucide-react';
import { useLang } from '../i18n';
import { korat } from '../data/korat';
import { baht, prices } from '../data/prices';
import { photo } from '../photo';
import AskBox from './AskBox';

const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const h2 = 'text-2xl lg:text-4xl font-bold text-kb-dark !leading-[1.35]';
const linkStyle = 'inline-block py-2 font-semibold text-kb-dark underline decoration-kb-orange decoration-2 underline-offset-4 hover:text-kb-orange-dark';
const SHOP = '14.863002790983064,102.0466041207901';

/** Starting prices of the three kinds of system. */
export const KoratPrices = () => {
  const { t } = useLang();
  const systems = [
    ['On-Grid', prices.ongrid, t('ลดค่าไฟตอนกลางวัน ไม่มีแบตเตอรี่', 'Cuts the daytime bill, no battery')],
    ['Hybrid', prices.hybrid, t('ลดค่าไฟ และมีแบตเตอรี่ใช้ตอนไฟดับ', 'Cuts the bill, with a battery for outages')],
    ['Off-Grid', prices.offgrid, t('สำหรับสวนหรือที่ที่ไฟหลวงไปไม่ถึง', 'For farms and places the grid does not reach')],
  ];
  return (
    <section className={`${wrap} py-14 lg:py-24`}>
      <h2 className={h2}>{t('ราคาติดตั้งโซลาร์เซลล์ โคราช', 'Solar prices in Korat')}</h2>
      <div className="mt-8 lg:mt-12 grid md:grid-cols-3 gap-10 lg:gap-16">
        {systems.map(([name, sizes, use]) => (
          <div key={name}>
            <h3 className="text-xl lg:text-2xl font-bold text-kb-dark">{name}</h3>
            <p className="mt-1 text-gray-600 md:min-h-[3rem] lg:min-h-0">{use}</p>
            <dl className="mt-4 border-t-2 border-kb-orange">
              {Object.entries(sizes).map(([kw, price]) => (
                <div key={kw} className="flex items-baseline justify-between gap-4 border-b border-gray-200 py-4">
                  <dt className="text-lg text-gray-700">{kw} kW</dt>
                  <dd className="font-heading font-bold text-2xl text-kb-dark whitespace-nowrap">{baht(price)} <span className="text-base font-semibold text-gray-600">{t('บาท', 'THB')}</span></dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      <p className="mt-8 text-gray-600 leading-relaxed max-w-3xl">{t('เป็นราคาเริ่มต้น ราคาจริงขึ้นกับหลังคา ระยะเดินสาย และอุปกรณ์ที่เลือก เราเสนอราคาให้หลังสำรวจหน้างาน', 'These are starting prices. The final price depends on the roof, the cable run and the equipment, and we quote it after the survey.')}</p>
    </section>
  );
};

/** How a job runs, common questions, the bill picker and where we are. */
export const KoratDetails = ({ about, image }) => {
  const { t, lang } = useLang();
  return (
    <>
      <section className="bg-kb-light py-14 lg:py-24">
        <div className={`${wrap} grid lg:grid-cols-12 gap-10 lg:gap-16 lg:items-center`}>
          <img loading="lazy" {...photo(image, '(max-width: 1023px) 110vw, 600px')} alt={t('งานติดตั้งของเราในโคราช', 'One of our jobs in Korat')} className="lg:col-span-5 w-full h-72 sm:h-96 lg:h-[36rem] object-cover rounded-2xl" />
          <div className="lg:col-span-7">
            <h2 className={h2}>{t('ขั้นตอนติดตั้งและขออนุญาตที่โคราช', 'From first message to switch-on')}</h2>
            <ol className="mt-8 space-y-7">
              {korat.steps.map((s, i) => (
                <li key={s.h.en} className="flex gap-5">
                  <span aria-hidden="true" className="font-heading font-bold text-3xl leading-none text-kb-orange-dark w-6 flex-shrink-0">{i + 1}</span>
                  <div>
                    <h3 className="text-lg lg:text-xl font-bold text-kb-dark leading-snug">{t(s.h)}</h3>
                    <p className="mt-1 text-gray-700 lg:text-lg leading-relaxed">{t(s.p)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className={`${wrap} py-14 lg:py-24`}>
        <h2 className={h2}>{t('คนโคราชถามบ่อย', 'Common questions in Korat')}</h2>
        <div className="mt-8 lg:mt-12 border-t border-gray-300">
          {korat.faq.map(({ q, a, link }) => (
            <div key={q.en} className="grid lg:grid-cols-12 gap-x-16 gap-y-2 border-b border-gray-300 py-6 lg:py-8">
              <h3 className="lg:col-span-5 text-lg lg:text-xl font-bold text-kb-dark leading-snug">{t(q)}</h3>
              <div className="lg:col-span-7">
                <p className="text-gray-700 lg:text-lg leading-relaxed">{t(a)}</p>
                {link && <Link to={link.to} className={`mt-1 ${linkStyle}`}>{t(link)}</Link>}
              </div>
            </div>
          ))}
        </div>
        <AskBox about={about} className="mt-14 lg:mt-20" />
      </section>

      <section className={`${wrap} pb-14 lg:pb-24 grid lg:grid-cols-12 gap-8 lg:gap-16`}>
        <div className="lg:col-span-5">
          <h2 className={h2}>{t('เราอยู่ที่หนองจะบก', 'We are in Nong Chabok')}</h2>
          <p className="mt-5 text-lg text-gray-700 leading-relaxed">{t('555/270 หมู่ 3 ต.หนองจะบก อ.เมือง จ.นครราชสีมา\u00A030000', '555/270 Moo 3, Nong Chabok, Mueang, Nakhon Ratchasima\u00A030000')}</p>
          <p className="mt-3 text-gray-600">{t('โทรนัดก่อนเข้ามา เพราะบางวันทีมออกหน้างาน', 'Please call before you visit, as the team is often out on site.')}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={`https://www.google.com/maps/dir/?api=1&destination=${SHOP}`} target="_blank" rel="noopener noreferrer" className="btn-kb"><MapPin className="w-5 h-5" />{t('นำทางมาหาเรา', 'Get directions')}</a>
            <a href="tel:0872500566" className="btn-kb-ghost"><Phone className="w-5 h-5" />087-250-0566</a>
          </div>
        </div>
        <iframe
          src={`https://maps.google.com/maps?q=${SHOP}&hl=${lang}&z=15&output=embed`}
          title={t('แผนที่ KB Solar Energy ต.หนองจะบก โคราช', 'Map of KB Solar Energy, Nong Chabok, Korat')}
          loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen
          className="lg:col-span-7 w-full h-80 lg:h-[26rem] rounded-2xl border-0"
        />
      </section>
    </>
  );
};
