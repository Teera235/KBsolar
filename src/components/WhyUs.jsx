import React from 'react';
import { Check } from 'lucide-react';
import { CountUp, More, SectionHeading } from './ui';
import { useLang } from '../i18n';

const WhyUs = () => {
  const { t } = useLang();
  const features = [
    {
      title: t('ประหยัดค่าไฟแบบคำนวณได้จริง', 'Savings you can actually calculate'),
      description: t('ก่อนเริ่มงาน KB SOLAR จัดทำรายงานคาดการณ์ผลผลิตไฟฟ้ารายเดือนและจุดคืนทุนจากบิลค่าไฟจริงของคุณ ทุกตัวเลขตรวจสอบย้อนกลับได้ ไม่ใช้คำกว้างว่า “ประหยัดได้ถึง” โดยไม่มีที่มา', 'Before work starts, KB SOLAR prepares a report forecasting monthly power generation and the payback point from your real electricity bills. Every figure can be traced back. No vague “save up to” claims without a source.'),
    },
    {
      title: t('ทำงานเป็นขั้นตอน ตรวจสอบได้ทุกขั้น', 'A clear process you can check at every step'),
      description: t('สำรวจหน้างาน ออกแบบระบบ ยื่นขออนุญาต กฟน./กฟภ. ติดตั้ง และทดสอบระบบ ทุกขั้นตอนมีรูปถ่ายหน้างานและเอกสารส่งถึงเจ้าของบ้าน เพื่อให้คุณรู้สถานะงานได้ตลอดโครงการ', 'Site survey, system design, MEA/PEA permit application, installation and testing. Every step comes with site photos and documents sent to the homeowner, so you know where the job stands throughout the project.'),
    },
    {
      title: t('มอนิเตอร์ผลผลิตไฟผ่านแอปมือถือ', 'Monitor your power generation on your phone'),
      description: t('ทุกระบบของ KB SOLAR เชื่อมแอปอินเวอร์เตอร์ให้พร้อมใช้งานตั้งแต่วันส่งมอบ คุณดูกำลังการผลิต ค่าไฟที่ประหยัดได้ และรับแจ้งเตือนเมื่อระบบผิดปกติได้ทันที ไม่ต้องรอบิลค่าไฟหลายเดือนถึงจะรู้', 'Every KB SOLAR system is connected to the inverter app and ready to use from handover day. You can see output and savings, and get an alert the moment something goes wrong, instead of waiting months for your electricity bill to tell you.'),
    },
    {
      title: t('ทีมซัพพอร์ตคนไทย ตอบไวทุกช่องทาง', 'Thai support team, quick to respond on every channel'),
      description: t('แจ้งปัญหาผ่าน LINE โทรศัพท์ หรืออีเมลถึงทีมเทคนิคของ KB SOLAR รับเรื่องภายในวันทำการและนัดเข้าหน้างานตามระยะเวลาในสัญญาบริการ ดูแลโดยทีมงานในประเทศทุกสายงาน', 'Report an issue to the KB SOLAR technical team by LINE, phone or email. We log it within the business day and schedule a site visit within the time set in your service agreement. Every part of the work is handled by our team in Thailand.'),
    },
  ];

  const warranties = [
    { years: '10', label: t('รับประกัน', 'Inverter'), sublabel: t('Inverter', 'warranty') },
    { years: '30', label: t('รับประกัน', 'Solar panel'), sublabel: t('แผงโซลาร์', 'warranty') },
    { years: '3', label: t('รับประกัน', 'Installation'), sublabel: t('งานติดตั้ง', 'warranty') },
  ];

  return (
    <section id="why-us" className="pt-14 md:pt-20 lg:pt-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title={t('สิ่งที่คุณจะได้รับเมื่อเลือก', 'What you get when you choose')} highlight="KB SOLAR" />

      </div>
      {/* One picture with the four points on it. From tablets up the text always starts below the faces
          (margins in % follow the picture's width) and the shade starts with the text. */}
      <div className="relative isolate overflow-hidden flex items-end min-h-[36rem] md:min-h-0 bg-kb-dark">
        <img loading="lazy"
          src="/media/scene/team.webp"
          alt={t('ครูบอลและทีมช่าง KB Solar หน้างานติดตั้ง', 'Kru Ball and the KB Solar team at an installation')}
          className="absolute inset-0 -z-10 w-full h-full md:h-auto xl:-mt-[6%] object-cover object-[54%_60%]"
        />
        <div className="md:hidden absolute inset-0 -z-10 bg-gradient-to-t from-kb-dark/95 from-10% via-kb-dark/80 via-30% to-transparent to-60%" />
        <div className="w-full md:mt-[50%] md:pt-[8%] xl:mt-[44%] xl:pt-[7%] md:bg-gradient-to-b from-transparent via-kb-dark/80 via-[18%] xl:via-[28%] to-kb-dark to-[45%] xl:to-kb-dark/90 xl:to-100%">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 md:pb-12 lg:pb-14 text-white">
          {/* Phones: the titles on the picture, the full text on request below it */}
          <ul className="md:hidden space-y-3">
            {features.map((feature) => <li key={feature.title} className="flex items-start gap-3 text-lg font-semibold leading-snug"><Check className="w-5 h-5 mt-0.5 text-kb-orange flex-shrink-0" strokeWidth={2.5} />{feature.title}</li>)}
          </ul>
          <div className="hidden md:grid grid-cols-2 xl:grid-cols-4 gap-x-10 gap-y-8">
            {features.map((feature) => (
              <div key={feature.title}>
                <h3 className="text-xl xl:text-2xl font-bold !leading-snug xl:min-h-[2.75em] text-balance">{feature.title}</h3>
                <p className="mt-3 text-white/90 text-base leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
        </div>
      </div>
      <div className="md:hidden px-4 sm:px-6">
        <More className="mt-3" label={t('อ่านรายละเอียด', 'Read the details')}>
          <div className="mt-8 space-y-6">
            {features.map((feature) => (
              <div key={feature.title}>
                <h3 className="text-xl font-bold text-kb-dark !leading-snug">{feature.title}</h3>
                <p className="mt-3 text-gray-600 text-base leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </More>
      </div>

      {/* Warranty: the one full-orange moment on the page */}
      <div className="mt-8 md:mt-0 bg-kb-orange text-kb-dark">
        <dl className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-3 gap-4">
          {warranties.map((item, idx) => (
            <div key={item.years} className={`flex flex-col-reverse justify-end ${idx ? 'border-l-2 border-kb-dark/20 pl-4 sm:pl-10' : ''}`}>
              <dt className="mt-3 lg:mt-4 font-semibold text-base sm:text-lg lg:text-xl leading-snug"><span className="block sm:inline">{item.label}</span> {item.sublabel}</dt>
              <dd className="flex items-baseline gap-1.5 sm:gap-3">
                <CountUp value={item.years} duration={1.2} className="font-heading font-bold leading-none tracking-tight text-6xl sm:text-8xl lg:text-[9rem]" />
                <span className="font-bold text-base sm:text-2xl lg:text-3xl">{t('ปี', 'years')}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default WhyUs;
