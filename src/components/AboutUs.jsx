import { ArrowRight, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { More, SectionHeading } from './ui';
import { useLang } from '../i18n';

const AboutUs = () => {
  const navigate = useNavigate();
  const { t } = useLang();

  const highlights = [
    t('ทีมวิศวกรที่มีประสบการณ์ตรง', 'Engineers with hands-on experience'),
    t('อุปกรณ์คุณภาพจากแบรนด์ชั้นนำ', 'Quality equipment from leading brands'),
    t('บริการหลังการขายดูแลระยะยาว', 'Long-term after-sales service'),
    t('รับประกันงานติดตั้งและอุปกรณ์', 'Warranty on installation and equipment'),
    t('ให้คำปรึกษาฟรี ไม่มีค่าใช้จ่าย', 'Free consultation at no cost')
  ];

  const key = (text) => <span className="text-kb-orange-dark">{text}</span>;

  return (
    <section id="about" className="bg-kb-light overflow-hidden">
      <div className="grid lg:grid-cols-2">
        <img loading="lazy"
          src="/media/scene/kruball.webp"
          alt={t('ครูบอลกับระบบที่ติดตั้งเสร็จแล้ว', 'Kru Ball beside a finished installation')}
          className="w-full h-72 sm:h-[34rem] lg:h-full object-cover object-[78%_30%]"
        />
        <div className="px-4 sm:px-6 lg:pl-16 xl:pl-20 lg:pr-[max(2rem,calc((100vw-80rem)/2+2rem))] py-10 md:py-14 lg:py-28">
          <SectionHeading stacked className="!mb-4" title="KB Solar" highlight="Energy" />
          <p className="text-xl lg:text-2xl text-kb-dark font-semibold !leading-snug mb-4">
            {t('ลงทุนอย่างมั่นใจ ประหยัดอย่างยั่งยืน', 'Invest with confidence, save for the long term')}
          </p>
          <p className="text-base lg:text-lg text-gray-600 leading-relaxed">
            {t(
              'ช่วยบ้านและธุรกิจลดค่าไฟฟ้าด้วยระบบโซลาร์เซลล์ที่ออกแบบโดยทีมวิศวกรผู้เชี่ยวชาญ วิเคราะห์จากข้อมูลจริง ติดตั้งตามมาตรฐานสากล',
              'We help homes and businesses cut electricity bills with solar systems designed by expert engineers, based on real data and installed to international standards.'
            )}
          </p>

          <More className="mt-2" label={t('ทำไมต้องเลือกเรา', 'Why choose us')}>
          <h3 className="mt-6 md:mt-9 mb-4 text-lg font-bold text-kb-dark">{t('ทำไมต้องเลือกเรา', 'Why choose us')}</h3>
          <ul className="space-y-3">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-base text-gray-700">
                <Check className="w-5 h-5 mt-0.5 text-kb-orange-dark flex-shrink-0" strokeWidth={2.5} />
                {item}
              </li>
            ))}
          </ul>
          </More>

          <div className="mt-6 md:mt-9 flex flex-wrap gap-3">
            <button onClick={() => navigate('/', { state: { scrollTo: 'contact' } })} className="btn-kb">
              {t('ขอใบเสนอราคา', 'Request a quote')}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button onClick={() => navigate('/', { state: { scrollTo: 'services' } })} className="btn-kb-ghost">
              {t('ดูบริการ', 'View services')}
            </button>
          </div>
        </div>
      </div>

      {/* The four principles, said as one sentence */}
      <div className="grid lg:grid-cols-2">
        <img loading="lazy"
          src="/media/scene/survey.webp"
          alt={t('ช่าง KB Solar อธิบายระบบให้ลูกค้าที่วัด', 'A KB Solar technician explains the system to customers at a temple')}
          className="w-full h-56 sm:h-[30rem] lg:h-full lg:min-h-[38rem] object-cover lg:order-2"
        />
        <div className="px-4 sm:px-6 lg:pr-16 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] py-10 md:py-14 lg:py-24 flex flex-col justify-center">
          <h3 className="text-lg lg:text-xl font-semibold text-gray-600">{t('หลักการทำงาน', 'Our principles')}</h3>
          <p className="mt-4 font-heading font-bold text-kb-dark text-[1.75rem] lg:text-[2.75rem] !leading-[1.5]">
            {t(
              <><span className="inline-block">{key('ศึกษา')}ข้อมูลการใช้ไฟจริง</span> <span className="inline-block">{key('เรียนรู้')}เทคโนโลยีใหม่</span><wbr /><span className="inline-block">อย่างต่อเนื่อง</span> <span className="inline-block">{key('สร้าง')}ระบบที่เหมาะสม</span> <span className="inline-block">และ{key('บริการ')}หลังการขาย</span><wbr /><span className="inline-block">ระยะยาว</span></>,
              <>{key('Study')} how you really use power, {key('learn')} each new technology, {key('build')} the right system, and {key('serve')} you long after the sale.</>
            )}
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
