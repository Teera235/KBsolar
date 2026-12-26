import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { useLang } from '../i18n';
import { photo } from '../photo';
import { SectionHeading } from './ui';

const HowItWorks = () => {
  const { t } = useLang();
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      step: '01',
      title: 'Survey',
      titleTh: 'สำรวจพื้นที่',
      shortDesc: { th: 'ลงพื้นที่สำรวจหน้างานจริง', en: 'On-site survey' },
      description: { th: 'ทีมงานลงพื้นที่สำรวจหน้างานจริง วัดขนาดหลังคา ตรวจสอบโครงสร้างความแข็งแรง ประเมินทิศทางและมุมรับแสงอาทิตย์ เพื่อออกแบบระบบที่เหมาะสมที่สุด', en: 'Our team visits the site to measure the roof, check that the structure is strong enough, and assess its orientation and angle to the sun, so we can design the best-fit system.' },
      image: '/media/scene/roofers.webp',
      highlights: [{ th: 'ตรวจสอบโครงสร้างหลังคา', en: 'Roof structure check' }, { th: 'วัดพื้นที่ติดตั้ง', en: 'Installation area measurement' }, { th: 'ประเมินทิศทางแสง', en: 'Sun direction assessment' }]
    },
    {
      step: '02',
      title: 'Load Analysis',
      titleTh: 'วิเคราะห์โหลด',
      shortDesc: { th: 'วิเคราะห์การใช้ไฟฟ้า', en: 'Electricity use analysis' },
      description: { th: 'วิเคราะห์พฤติกรรมการใช้ไฟฟ้าของคุณอย่างละเอียด ศึกษาบิลค่าไฟย้อนหลัง ดูช่วงเวลาที่ใช้ไฟมากที่สุด เพื่อออกแบบระบบที่ตอบโจทย์การใช้งานจริง', en: 'We look closely at how you use electricity, review your past bills and find your peak hours, so the system fits how you actually use power.' },
      image: '/media/scene/load.webp',
      highlights: [{ th: 'วิเคราะห์บิลค่าไฟ', en: 'Electricity bill analysis' }, { th: 'ศึกษาพฤติกรรมการใช้ไฟ', en: 'Usage pattern review' }, { th: 'คำนวณโหลดที่เหมาะสม', en: 'Right-sized load calculation' }]
    },
    {
      step: '03',
      title: 'System Simulation',
      titleTh: 'จำลองระบบ',
      shortDesc: { th: 'จำลองการผลิตไฟฟ้า', en: 'Power generation simulation' },
      description: { th: 'ใช้ซอฟต์แวร์ PVsyst จำลองการผลิตไฟฟ้าตลอดทั้งปี คำนวณผลตอบแทนการลงทุน (ROI) ระยะเวลาคืนทุน และประมาณการประหยัดค่าไฟในแต่ละเดือน', en: 'We use PVsyst software to simulate a full year of power generation and calculate return on investment (ROI), payback period and estimated monthly savings.' },
      image: '/media/scene/layout.webp',
      highlights: [{ th: 'จำลองด้วย PVsyst', en: 'PVsyst simulation' }, { th: 'คำนวณ ROI', en: 'ROI calculation' }, { th: 'ประมาณการคืนทุน', en: 'Payback estimate' }]
    },
    {
      step: '04',
      title: 'Installation',
      titleTh: 'ติดตั้งระบบ',
      shortDesc: { th: 'ติดตั้งโดยทีมมืออาชีพ', en: 'Professional installation' },
      description: { th: 'ทีมช่างมืออาชีพดำเนินการติดตั้งตามมาตรฐานความปลอดภัย ใช้อุปกรณ์คุณภาพสูง พร้อมทดสอบระบบให้ทำงานได้เต็มประสิทธิภาพก่อนส่งมอบ', en: 'Our professional technicians install to safety standards using high-quality equipment, and test the system for full performance before handover.' },
      image: '/media/scene/install.webp',
      highlights: [{ th: 'ทีมช่างมืออาชีพ', en: 'Professional technicians' }, { th: 'มาตรฐานความปลอดภัย', en: 'Safety standards' }, { th: 'ทดสอบก่อนส่งมอบ', en: 'Tested before handover' }]
    },
    {
      step: '05',
      title: 'Monitoring',
      titleTh: 'ติดตามผล',
      shortDesc: { th: 'ติดตามผลแบบ Real-time', en: 'Real-time monitoring' },
      description: { th: 'ระบบ Monitoring ติดตามการผลิตไฟฟ้าแบบ Real-time ผ่านแอปพลิเคชัน พร้อมรายงานประจำเดือน และบริการดูแลรักษาตลอดอายุการใช้งาน', en: 'A monitoring app tracks power generation in real time, with monthly reports and maintenance service for the life of the system.' },
      image: '/media/scene/monitor.webp',
      highlights: [{ th: 'Monitoring Real-time', en: 'Real-time monitoring' }, { th: 'รายงานประจำเดือน', en: 'Monthly reports' }, { th: 'บริการหลังการขาย', en: 'After-sales service' }]
    }
  ];

  return (
    <section id="how-it-works" className="py-14 md:py-20 lg:py-28 bg-kb-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title={t('ขั้นตอน', 'How We')}
          highlight={t('การทำงาน', 'Work')}
          subtitle={t('กระบวนการทำงานแบบวิศวกรรม ทุกขั้นตอนมีข้อมูลรองรับ', 'An engineering-led process, with data behind every step')}
        />

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-16 items-start">
          {/* Photo of the open step */}
          <div className="lg:col-span-6 relative h-52 sm:h-[28rem] lg:h-[38rem] rounded-2xl overflow-hidden bg-gray-200">
            <AnimatePresence initial={false}>
              <motion.img
                key={activeStep}
                loading="lazy"
                {...photo(steps[activeStep].image, '(max-width: 1023px) 100vw, 50vw')}
                alt={t(steps[activeStep].titleTh, steps[activeStep].title)}
                className="absolute inset-0 w-full h-full object-cover"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
              />
            </AnimatePresence>
          </div>

          {/* All five steps stay in view; one is open */}
          <ol className="lg:col-span-6 border-t border-gray-300">
            {steps.map((s, idx) => {
              const open = idx === activeStep;
              return (
                <li key={s.step} className="border-b border-gray-300">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      aria-expanded={open}
                      className="group w-full flex items-baseline gap-5 py-4 lg:py-6 text-left"
                    >
                      <span className={`font-heading font-bold text-xl lg:text-2xl w-6 transition-colors ${open ? 'text-kb-orange-dark' : 'text-gray-500'}`}>{idx + 1}</span>
                      <span className={`font-heading font-bold text-xl lg:text-2xl transition-colors ${open ? 'text-kb-dark' : 'text-gray-500 group-hover:text-kb-dark'}`}>{t(s.titleTh, s.title)}</span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pl-11 pb-7">
                          <p className="text-gray-700 text-base lg:text-lg leading-relaxed">{t(s.description)}</p>
                          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                            {s.highlights.map((h) => (
                              <li key={h.en} className="flex items-center gap-2 text-kb-dark font-medium text-base">
                                <Check className="w-4 h-4 text-kb-orange-dark" strokeWidth={3} />
                                {t(h)}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
            <li className="pt-7 list-none">
              <a href="#projects" className="btn-kb-ghost">
                {t('ดูผลงานของเรา', 'See our work')}
                <ArrowRight className="w-5 h-5" />
              </a>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
