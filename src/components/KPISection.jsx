import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLang } from '../i18n';
import { CountUp, More } from './ui';

const KPISection = () => {
  const { t } = useLang();
  const [current, setCurrent] = useState(0);
  const reviews = [
    {
      id: 1,
      text: t('ติดตั้งโซลาร์เซลล์กับ KB Solar มา 1 ปีแล้ว ค่าไฟลดลงเกือบ 70% ทีมงานให้คำปรึกษาดีมาก ติดตั้งเรียบร้อย รวดเร็ว และบริการหลังการขายดีเยี่ยม ประทับใจมากครับ', 'We\'ve had our KB Solar system for a year and our electricity bill is down almost 70%. The team gave great advice, the installation was neat and quick, and the after-sales service is excellent. Very impressed.'),
      name: t('คุณสมชาย วงศ์ประเสริฐ', 'Khun Somchai Wongprasert'),
      role: t('เจ้าของโรงงาน', 'Factory owner')
    },
    {
      id: 2,
      text: t('เลือก KB Solar เพราะเป็นบริษัทที่มีประสบการณ์และมาตรฐาน ทีมช่างมืออาชีพ อุปกรณ์คุณภาพดี ระบบทำงานได้ดีมาก ค่าไฟลดลงชัดเจน คุ้มค่ากับการลงทุนจริงๆ', 'I chose KB Solar because they are experienced and work to proper standards. Professional technicians, good-quality equipment, and the system works very well. Our bill has dropped noticeably. Truly worth the investment.'),
      name: t('คุณวิไล สุขสวัสดิ์', 'Khun Wilai Suksawat'),
      role: t('เจ้าของร้านอาหาร', 'Restaurant owner')
    },
    {
      id: 3,
      text: t('ใช้ไฟเยอะมากเพราะเปิดแอร์ทั้งวัน ตัดสินใจติดโซลาร์เซลล์กับ KB Solar เป็นการตัดสินใจที่ถูกต้อง ค่าไฟลดลงมาก ทีมงานดูแลดี มีปัญหาอะไรติดต่อได้ตลอด', 'We use a lot of power because the air conditioning runs all day. Going solar with KB Solar was the right decision. Our bill has dropped a lot, the team looks after us well, and we can reach them any time there\'s an issue.'),
      name: t('คุณประสิทธิ์ มั่นคง', 'Khun Prasit Mankhong'),
      role: t('เจ้าของคลินิก', 'Clinic owner')
    },
    {
      id: 4,
      text: t('โรงแรมเราใช้ไฟเยอะมาก หลังติดตั้งโซลาร์เซลล์ ค่าไฟลดลงเกือบครึ่งหนึ่ง ระบบทำงานเสถียร ไม่มีปัญหา ทีม KB Solar ให้บริการดีมาก แนะนำเลยครับ', 'Our hotel uses a lot of electricity. Since installing solar, the bill is down by almost half. The system is stable with no problems, and the KB Solar team gives great service. Highly recommended.'),
      name: t('คุณสุรชัย เจริญผล', 'Khun Surachai Charoenphon'),
      role: t('ผู้จัดการโรงแรม', 'Hotel manager')
    },
    {
      id: 5,
      text: t('ร้านสะดวกซื้อเราเปิด 24 ชั่วโมง ค่าไฟแพงมาก หลังติดโซลาร์เซลล์ ประหยัดได้เดือนละหลายหมื่น คืนทุนเร็วกว่าที่คิด ขอบคุณ KB Solar มากครับ', 'Our convenience store is open 24 hours, so electricity was very expensive. With solar we save tens of thousands of baht a month, and it paid for itself faster than expected. Thank you, KB Solar.'),
      name: t('คุณอนุชา ดีใจ', 'Khun Anucha Deejai'),
      role: t('เจ้าของร้านค้า', 'Shop owner')
    },
    {
      id: 6,
      text: t('บ้านเราใช้ไฟเยอะ มีแอร์หลายตัว หลังติดโซลาร์เซลล์ ค่าไฟลดลงมาก ระบบทำงานดี ไม่มีปัญหา ทีมงาน KB Solar บริการดีมาก ประทับใจค่ะ', 'Our home uses a lot of power with several air conditioners. Since going solar our bill has dropped a lot, and the system runs well with no problems. The KB Solar team\'s service is excellent. Very impressed.'),
      name: t('คุณมาลี สวยงาม', 'Khun Malee Suayngam'),
      role: t('แม่บ้าน', 'Homemaker')
    }
  ];
  const review = reviews[current];
  const step = (dir) => setCurrent((current + dir + reviews.length) % reviews.length);

  const benefits = [
    { title: t('ประสบการณ์กว่า 5 ปี', 'Over 5 Years of Experience'), text: t('ปี 2569 ปีเดียวติดตั้งระบบ Sigenergy ไป 168 แห่ง ดูแลทั้งบ้านพักอาศัย โรงงาน และอาคารพาณิชย์ ด้วยทีมงานมืออาชีพและอุปกรณ์คุณภาพสูง', '168 Sigenergy systems installed in 2026 alone. We work on homes, factories and commercial buildings, with a professional team using high-quality equipment.') },
    { title: t('รับประกันครบวงจร', 'Full Warranty Coverage'), text: t('รับประกันแผงโซลาร์เซลล์ 25 ปี อินเวอร์เตอร์ 10 ปี พร้อมบริการหลังการขายตลอดอายุการใช้งาน ดูแลคุณอย่างใกล้ชิด', '25-year warranty on solar panels and 10 years on inverters, plus after-sales service for the life of the system. We stay close and look after you.') },
    { title: t('บริการครบวงจร', 'End-to-End Service'), text: t('ฟรีสำรวจหน้างาน ออกแบบระบบ ขออนุญาตการไฟฟ้า ติดตั้งโดยทีมช่างมืออาชีพ และบำรุงรักษาระบบอย่างสม่ำเสมอ', 'Free site survey, system design, utility permit applications, installation by professional technicians, and regular system maintenance.') },
  ];

  const big = 'font-heading font-bold text-kb-dark';

  return (
    <section className="bg-white overflow-hidden mobile-full-width">
      {/* One photo, one number. The picture melts into the white that carries the rest of the section. */}
      <div className="relative">
        <img loading="lazy"
          src="/media/scene/roof.webp"
          alt={t('แผงโซลาร์บนหลังคาใต้ท้องฟ้าใส ผลงานของ KB Solar', 'A KB Solar rooftop under a clear sky')}
          className="absolute inset-0 w-full h-full object-cover object-[50%_100%]"
        />
        <div className="absolute inset-0 sky-shade" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mobile-container-fix pt-14 md:pt-20 lg:pt-28 pb-4 min-h-[33rem] md:min-h-[44rem] lg:min-h-[62rem] flex flex-col justify-between">
          <div>
            <h2 className="text-[2rem] sm:text-5xl lg:text-[3.5rem] font-bold text-kb-dark !leading-[1.25]">
              <span className="inline-block">{t('ทำไมต้องติดตั้ง', 'Why go')}</span>{t('', ' ')}<wbr /><span className="inline-block">{t('โซลาร์เซลล์?', 'solar?')}</span>
            </h2>
            <p className="mt-3 text-gray-700 text-lg lg:text-xl">{t('ประหยัดค่าไฟ และสร้างพลังงานสะอาด', 'Save on electricity and make clean energy')}</p>
          </div>

          <div className="mt-28 md:mt-40 lg:flex lg:items-end lg:gap-14">
            <p className="flex-shrink-0">
              <CountUp value="168" className={`font-heading font-bold text-kb-orange block text-[8.5rem] sm:text-[13rem] lg:text-[19rem] leading-[.78] tracking-[-.05em]`} />
              <span className="block mt-6 lg:mt-9 text-kb-dark text-xl lg:text-2xl font-semibold">{t('แห่ง ที่เราติดตั้งระบบ Sigenergy', 'Sigenergy systems we installed')} <span className="whitespace-nowrap">{t('ในปี 2569', 'in 2026')}</span></span>
            </p>
            <p className="mt-8 lg:mt-0 text-gray-700 text-xl lg:text-[1.75rem] !leading-[1.65] max-w-xl">
              {t('รวมเป็นแบตเตอรี่ ', 'That adds up to ')}<span className={`${big} whitespace-nowrap`}>3.5+ MWh</span>
              {t(' ', ' of batteries and ')}<span className="whitespace-nowrap">{t('และแผงโซลาร์ ', '')}<span className={big}>3+ MW</span></span>
              {t(' ลูกค้าคืนทุนจากค่าไฟที่ประหยัดได้ภายใน ', ' of solar panels. Savings on the bill pay the system back within ')}<span className="font-heading font-bold text-kb-orange-dark whitespace-nowrap">{t('4-6 ปี', '4-6 years')}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Why KB Solar: the photo runs off the right edge and fades into the text side */}
      <div className="relative mt-12 lg:mt-16">
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-[62%] h-56 sm:h-[28rem] lg:h-auto">
          <img loading="lazy"
            src="/media/scene/cabinet.webp"
            alt={t('ทีมช่าง KB Solar กำลังติดตั้งระบบ', 'KB Solar technicians at work on a system')}
            className="w-full h-full object-cover object-[50%_30%] fade-left"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:py-32">
          <div className="lg:w-[42%] mt-8 lg:mt-0">
            <h3 className="text-3xl lg:text-5xl font-bold text-kb-dark !leading-[1.3]">{t('ทำไมต้องเลือก', 'Why choose')} <span className="inline-block">KB Solar</span></h3>
            <More className="mt-2" label={t('ดูเหตุผล 3 ข้อ', 'See 3 reasons')}>
            <div className="mt-5 md:mt-8 lg:mt-12 space-y-5 md:space-y-8 lg:space-y-10">
              {benefits.map((b) => (
                <div key={b.title}>
                  <h4 className="text-kb-dark font-bold text-xl lg:text-2xl mb-2">{b.title}</h4>
                  <p className="text-gray-700 text-base lg:text-lg leading-relaxed">{b.text}</p>
                </div>
              ))}
            </div>
            </More>
          </div>
        </div>
      </div>

      {/* One customer at a time, big enough to read */}
      <div className="bg-kb-peach mt-12 md:mt-16 lg:mt-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mobile-container-fix py-14 md:py-20 lg:py-28">
        <h3 className="text-lg lg:text-xl font-semibold text-kb-orange-dark">{t('เสียงจากลูกค้าจริง', 'What our customers say')}</h3>
        <blockquote aria-live="polite" className="mt-5 lg:min-h-[13.5rem] max-w-5xl font-heading font-medium text-kb-dark text-2xl lg:text-[2.5rem] !leading-[1.5]">“{review.text}”</blockquote>
        <div className="mt-8 flex items-center justify-between gap-6">
          <p className="text-kb-dark font-semibold text-lg">
            {review.name}
            <span className="block text-gray-600 text-base font-normal">{review.role}</span>
          </p>
          <div className="flex gap-2 flex-shrink-0">
            <button type="button" onClick={() => step(-1)} aria-label={t('รีวิวก่อนหน้า', 'Previous review')} className="btn-round"><ArrowLeft className="w-5 h-5" /></button>
            <button type="button" onClick={() => step(1)} aria-label={t('รีวิวถัดไป', 'Next review')} className="btn-round"><ArrowRight className="w-5 h-5" /></button>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
};

export default KPISection;
