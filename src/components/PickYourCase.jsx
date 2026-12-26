import React from 'react';
import { useLang } from '../i18n';
import { photo } from '../photo';
import { SectionHeading } from './ui';

/** Right under the hero: four real jobs, each opening the page or section for that kind of customer. */
const PickYourCase = () => {
  const { t } = useLang();
  const cases = [
    { to: '#packages', image: '/media/work/27-10-2025-3.webp', title: t('บ้านที่จะติดใหม่', 'New to solar'), p: t('ดูแพ็คเกจและราคา', 'Packages and prices') },
    { to: '/solar-ev-3-phase', image: '/media/work/16-07-2026-2-2.webp', title: t('มีรถ EV หรือไฟ 3 เฟส', 'EV or 3\u2011phase'), p: t('ดูที่ชาร์จและงานจริง', 'Chargers and jobs') },
    { to: '/solar-factory-hotel-shop', image: '/media/work/10-11-2025-5.webp', title: t('โรงงาน โรงแรม ร้านค้า', 'Factory, hotel, shop'), p: t('ดูค่าไฟที่ลดได้จริง', 'What others save') },
    { to: '/add-battery-to-solar', image: '/media/work/28-07-2025-5.webp', title: t('มีโซลาร์แล้ว', 'Already have solar'), p: t('ดูวิธีเพิ่มแบตเตอรี่', 'Adding a battery') },
  ];

  return (
    <section id="your-case" className="bg-white pt-12 md:pt-20 lg:pt-24 pb-2 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title={t('คุณเป็น', 'Which one')} highlight={t('แบบไหน', 'are you?')} className="lg:!mb-10" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-7">
          {cases.map((c) => (
            <a key={c.to} href={c.to} className="group block">
              <div className="card-kb-img rounded-2xl aspect-[4/3] bg-gray-100"><img loading="lazy" {...photo(c.image, '(max-width: 1023px) 60vw, 380px')} alt="" className="w-full h-full object-cover" /></div>
              <h3 className="mt-3 lg:mt-4 text-[17px] lg:text-xl font-bold text-kb-dark !leading-snug">{c.title}</h3>
              <p className="mt-1 text-gray-700 leading-relaxed underline decoration-kb-orange decoration-2 underline-offset-4 group-hover:text-kb-orange-dark">{c.p}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PickYourCase;
