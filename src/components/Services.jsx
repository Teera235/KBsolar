import React, { useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLang } from '../i18n';
import { SectionHeading } from './ui';

const Services = () => {
  const { t } = useLang();
  const scrollRef = useRef(null);

  const services = [
    { 
      title: t('โซลาร์รูฟท็อป - บ้านพักอาศัย', 'Solar Rooftop - Residential'), 
      description: t('ระบบโซลาร์เซลล์สำหรับบ้านพักอาศัย ออกแบบให้เหมาะกับการใช้งานของครอบครัว ประหยัดค่าไฟได้ทั้งกลางวันและกลางคืน', 'Solar systems for homes, designed around how your family uses power, saving on electricity bills both day and night.'), 
      features: [t('ระบบ On-Grid / Hybrid', 'On-Grid / Hybrid System'), t('เลือกติดตั้งแบตเตอรี่ได้', 'Battery Storage Option'), t('ขนาดทั่วไป 3-5 kWp', '3-5 kWp Typical Size')],
      image: '/media/services/residential.webp'
    },
    { 
      title: t('โซลาร์รูฟท็อป - อาคารพาณิชย์', 'Solar Rooftop - Commercial'), 
      description: t('ระบบโซลาร์เซลล์สำหรับอาคารพาณิชย์ ร้านค้า สำนักงาน ลดต้นทุนค่าไฟฟ้าอย่างมีประสิทธิภาพ', 'Solar systems for commercial buildings, shops and offices that cut electricity costs efficiently.'), 
      features: [t('ลดค่าไฟช่วงพีค (Peak Shaving)', 'Peak Shaving'), t('ลดค่าความต้องการพลังไฟฟ้า (Demand Charge)', 'Demand Charge Reduction'), t('ระบบขนาด 10-100 kWp', '10-100 kWp Systems')],
      image: '/media/services/commercial.webp',
      link: '/solar-factory-hotel-shop'
    },
    { 
      title: t('โซลาร์รูฟท็อป - โรงงานอุตสาหกรรม', 'Solar Rooftop - Industrial'), 
      description: t('ระบบโซลาร์เซลล์ขนาดใหญ่สำหรับโรงงานอุตสาหกรรม ออกแบบตามโหลดการใช้งานจริง', 'Large-scale solar systems for factories, designed around the actual load.'), 
      features: [t('ระบบขนาดใหญ่', 'Large Scale Systems'), t('ระบบเชื่อมต่อสายส่ง (Grid-Tied)', 'Grid-Tied Solutions'), t('กำลังผลิต 100+ kWp', '100+ kWp Capacity')],
      image: '/media/services/industrial.webp',
      link: '/solar-factory-hotel-shop'
    },
    {
      title: t('โซลาร์พร้อมที่ชาร์จรถ EV และไฟ 3 เฟส', 'Solar with EV Charging and 3-Phase'),
      description: t('ออกแบบโซลาร์ แบตเตอรี่ และที่ชาร์จรถให้ทำงานด้วยกัน ทั้งบ้านไฟ 1 เฟสและ 3 เฟส', 'Solar, battery and car charger designed to work together, for single-phase and three-phase homes.'),
      features: [t('ที่ชาร์จ AC และ DC', 'AC and DC chargers'), t('ดึงไฟจากรถมาใช้ในบ้าน (V2H)', 'Vehicle-to-home (V2H)')],
      image: '/media/work/sm/1-06-2026-2.webp',
      link: '/solar-ev-3-phase'
    },
    { 
      title: t('วิเคราะห์พลังงานและออกแบบระบบ', 'Energy Analysis & System Design'), 
      description: t('วิเคราะห์การใช้พลังงานและออกแบบระบบที่เหมาะสมที่สุด ใช้ข้อมูลจริงในการคำนวณ', 'We analyse your energy use and design the best-fit system, calculated from real data.'), 
      features: [t('วิเคราะห์รูปแบบการใช้ไฟ (Load Profile)', 'Load Profile Analysis'), t('คำนวณ ROI', 'ROI Calculation'), t('จำลองการทำงานของระบบ', 'System Simulation')],
      image: '/media/services/design.webp'
    },
    { 
      title: t('ติดตั้งและทดสอบระบบ', 'Installation & Commissioning'), 
      description: t('ติดตั้งโดยทีมช่างมืออาชีพ พร้อมทดสอบระบบให้ทำงานได้เต็มประสิทธิภาพ', 'Installed by a professional technician team and tested so the system runs at full performance.'), 
      features: [t('ทีมงานมืออาชีพ', 'Professional Team'), t('มาตรฐานความปลอดภัย', 'Safety Standards'), t('ควบคุมคุณภาพงาน', 'Quality Assurance')],
      image: '/media/services/installation.webp'
    },
    { 
      title: t('ติดตามระบบและบำรุงรักษา', 'Monitoring & Maintenance'), 
      description: t('ระบบติดตามการผลิตไฟฟ้าแบบ Real-time พร้อมบริการดูแลรักษาตลอดอายุการใช้งาน', 'Real-time monitoring of power generation, with maintenance service for the life of the system.'), 
      features: [t('ติดตามระบบตลอด 24/7', '24/7 Monitoring'), t('บำรุงรักษาเชิงป้องกัน', 'Preventive Maintenance'), t('รายงานประสิทธิภาพการผลิต', 'Performance Reports')],
      image: '/media/services/monitoring.webp',
      link: '/add-battery-to-solar',
      linkText: t('มีโซลาร์แล้ว อยากเพิ่มแบตเตอรี่', 'Add a battery to your solar')
    }
  ];

  const slide = (dir) => {
    const track = scrollRef.current;
    const card = track?.querySelector('article');
    if (card) track.scrollBy({ left: dir * (card.offsetWidth + 24), behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-14 md:py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-6 mb-7 md:mb-10 lg:mb-14">
          <SectionHeading className="!mb-0" title={t('บริการครบวงจร', 'End-to-End')} highlight={t('ด้านโซลาร์เซลล์', 'Solar Services')} />
          <div className="hidden sm:flex gap-2 flex-shrink-0 pb-2">
            <button type="button" onClick={() => slide(-1)} aria-label={t('บริการก่อนหน้า', 'Previous service')} className="btn-round"><ArrowLeft className="w-5 h-5" /></button>
            <button type="button" onClick={() => slide(1)} aria-label={t('บริการถัดไป', 'Next service')} className="btn-round"><ArrowRight className="w-5 h-5" /></button>
          </div>
        </div>

        {/* Runs off the right edge on purpose, so it reads as a row you can move */}
        <div ref={scrollRef} className="services-track flex gap-6 overflow-x-auto scrollbar-hide snap-x">
          {services.map((service) => (
            <article key={service.title} className="group snap-start w-[82vw] sm:w-[400px] lg:w-[430px] flex-shrink-0">
              <div className="card-kb-img rounded-2xl h-52 sm:h-[320px] bg-gray-100">
                <img loading="lazy" src={service.image} alt={service.title} className="w-full h-full object-cover object-top" />
              </div>
              <h3 className="mt-6 text-xl lg:text-2xl font-bold text-kb-dark !leading-snug">{service.title}</h3>
              <p className="mt-2.5 text-gray-600 leading-relaxed">{service.description}</p>
              <p className="mt-3 text-kb-dark font-semibold text-base leading-relaxed">{service.features.join(', ')}</p>
              {service.link && <Link to={service.link} className="mt-1 inline-block py-2 font-semibold text-kb-dark underline decoration-kb-orange decoration-2 underline-offset-4 hover:text-kb-orange-dark">{service.linkText || t('ดูตัวอย่างงานและรายละเอียด', 'See examples and details')}</Link>}
            </article>
          ))}
        </div>

        <div className="mt-8 md:mt-12 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
          <a href="#contact" className="btn-kb">
            {t('ติดต่อเราเลย', 'Contact us')}
            <ArrowRight className="w-5 h-5" />
          </a>
          <p className="text-gray-600">{t('ต้องการปรึกษาหรือสอบถามข้อมูลเพิ่มเติม?', 'Need advice or more information?')}</p>
        </div>
      </div>
    </section>
  );
};

export default Services;
