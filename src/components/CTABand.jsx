import React from 'react';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { useLang } from '../i18n';
import { photo } from '../photo';

/** Closing band with a real roof photo that leads into the contact form. */
const CTABand = () => {
  const { t } = useLang();

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="bg-kb-orange text-kb-dark overflow-hidden">
      <div className="grid lg:grid-cols-2">
        <div className="px-4 sm:px-6 lg:px-8 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] py-16 lg:py-28 flex flex-col justify-center">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold !leading-[1.25] text-kb-dark">
            <span className="inline-block">{t('พร้อมลดค่าไฟ', 'Ready to cut')}</span>{t('', ' ')}<wbr /><span className="inline-block">{t('แล้วหรือยัง?', 'your power bill?')}</span>
          </h2>
          <p className="mt-5 text-lg text-kb-dark leading-relaxed max-w-lg">
            {t(
              'ปรึกษาและสำรวจหน้างานฟรี ออกแบบระบบให้ตามการใช้ไฟจริง',
              'Free consultation and site survey, with a system designed around how you actually use power.'
            )}
          </p>
          <div className="mt-9 flex flex-col sm:flex-row gap-3">
            <button type="button" onClick={scrollToContact} className="btn-kb btn-kb-white btn-kb-lg">
              {t('ขอใบเสนอราคาฟรี', 'Get a free quote')}
              <ArrowRight className="w-5 h-5" />
            </button>
            <a href="https://line.me/R/ti/p/@kbsolar" target="_blank" rel="noopener noreferrer" className="btn-kb-ghost btn-kb-lg">
              <MessageCircle className="w-5 h-5" />
              {t('แชทผ่าน LINE', 'Chat on LINE')}
            </a>
          </div>
          <a href="tel:0872500566" className="mt-7 inline-flex items-center gap-2 text-kb-dark hover:underline underline-offset-4">
            <Phone className="w-4 h-4" />
            {t('หรือโทร', 'Or call')} <span className="font-semibold">087-250-0566</span>
          </a>
        </div>
        <img loading="lazy"
          {...photo('/media/work/16-12-2026-2-2.webp', '(max-width: 1023px) 100vw, 50vw')}
          alt={t('แผงโซลาร์บนหลังคาบ้านที่ KB Solar ติดตั้ง มุมมองจากโดรน', 'Drone view of a home solar roof installed by KB Solar')}
          className="w-full h-72 sm:h-96 lg:h-full lg:min-h-[36rem] object-cover"
        />
      </div>
    </section>
  );
};

export default CTABand;
