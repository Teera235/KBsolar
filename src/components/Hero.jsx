import { ArrowRight, Check } from 'lucide-react';
import { useLang } from '../i18n';
import { CountUp } from './ui';

const Hero = () => {
  const { t } = useLang();
  const features = [
    t('ฟรีค่าบริการสำรวจหน้างาน', 'Free on-site survey'),
    t('ฟรีค่าออกแบบระบบ', 'Free system design'),
    t('รับประกันงานติดตั้ง 3 ปี', '3-year installation warranty'),
    t('Inverter รับประกัน 5-10 ปี', '5-10 year Inverter warranty'),
    t('รับประกันแบตเตอรี่ 7 ปี', '7-year battery warranty'),
    t('รับประกันแผง 12-30 ปี', '12-30 year panel warranty'),
  ];

  const stats = [
    { value: '168+', label: t('โปรเจกต์', 'Projects') },
    { value: '100%', label: t('พึงพอใจ', 'Satisfaction') },
    { value: '5+', label: t('ปีประสบการณ์', 'Years of experience') },
  ];

  return (
    <section id="home" className="relative lg:min-h-screen flex flex-col overflow-hidden bg-white mobile-full-width">
      {/* Photo + Kru Ball. */}
      <div className="relative flex-1 flex flex-col lg:flex-row">
        <div className="absolute inset-0">
          {/* sky-phone is the part of the photo a phone shows, cut so that object-position 70% lands on the same spot */}
          <picture>
            <source media="(max-width: 479px)" srcSet="/media/sky-phone.webp" />
            <img
              src="/media/sky-2000.webp"
              srcSet="/media/sky-1200.webp 1200w, /media/sky-2000.webp 2000w"
              sizes="(max-width: 1023px) 190vw, 100vw"
              fetchpriority="high"
              alt=""
              className="w-full h-full object-cover object-[70%_100%] lg:object-center"
            />
          </picture>
          <div className="absolute inset-0 hero-shade" />
        </div>

        {/* Phones have their own cut-out below, so they do not download this one */}
        <picture>
          <source media="(max-width: 1023px)" srcSet="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" />
          <img
            src="/teacher.webp"
            alt={t('ผู้เชี่ยวชาญ KB Solar', 'KB Solar Expert')}
            className="hero-in-side absolute bottom-0 right-[4%] hidden lg:block z-10 h-[92%] w-auto object-contain object-bottom"
          />
        </picture>

        <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center pt-24 lg:pt-32 lg:pb-16">
          <div className="hero-in max-w-xl lg:max-w-[40rem]">
            <h1 className="text-[2.5rem] max-[359px]:text-[2.1rem] sm:text-6xl lg:text-[4.75rem] font-bold text-kb-dark !leading-[1.14]">
              <span className="block text-[#EA580C]">KB Solar Energy</span>
              <span className="block">{t('Solar Solution', 'Complete Solar')} <span className="inline-block">{t('ครบวงจร', 'Solutions')}</span></span>
            </h1>

            <p className="mt-4 lg:mt-6 text-gray-700 text-[17px] sm:text-lg lg:text-xl !leading-relaxed max-w-[34rem]">
              {t(
                'ออกแบบ ติดตั้ง และให้คำปรึกษาระบบโซลาร์เซลล์แบบครบวงจร ด้วยทีมวิศวกรมืออาชีพ พร้อมบริการหลังการขายที่ใส่ใจ',
                'End-to-end solar design, installation and consulting by a professional engineering team, with attentive after-sales service.'
              )}
            </p>

            <div className="mt-6 lg:mt-8 flex flex-wrap gap-2.5 lg:gap-3">
              <a href="#contact" className="btn-kb btn-kb-lg max-lg:!px-5 max-lg:!text-base group">
                {t('ประเมินยอดประหยัดฟรี', 'Get a free savings estimate')}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#projects" className="btn-kb-ghost btn-kb-lg max-lg:!px-5 max-lg:!text-base max-lg:bg-white/70">
                <span className="lg:hidden">{t('ดูผลงาน', 'See our work')}</span>
                <span className="hidden lg:inline">{t('ดูผลงานติดตั้ง', 'See our installations')}</span>
              </a>
            </div>

            <ul className="mt-10 hidden lg:grid grid-cols-2 gap-x-8 gap-y-2.5 max-w-[34rem]">
              {features.map((feature) => (
                <li key={feature} className="flex items-center gap-2.5 text-kb-dark text-[15px]">
                  <Check className="w-4 h-4 text-kb-orange-dark flex-shrink-0" strokeWidth={3} />
                  {feature}
                </li>
              ))}
            </ul>

            <p className="mt-9 text-gray-700 text-base lg:text-lg hidden lg:flex flex-wrap items-baseline gap-x-7 gap-y-1 pr-16 sm:pr-0">
              {stats.map((stat) => (
                <span key={stat.label} className="whitespace-nowrap">
                  <CountUp value={stat.value} className="font-heading font-bold text-kb-dark text-2xl lg:text-3xl mr-2" />{stat.label}
                </span>
              ))}
            </p>
          </div>
        </div>

        {/* Phones: Kru Ball stands on the roof under the words, waist up */}
        <div className="lg:hidden relative z-10 mt-5 h-[23.5rem] sm:h-[31rem] overflow-hidden">
          <img
            src="/media/kruball-720.webp"
            alt={t('ครูบอล ผู้เชี่ยวชาญของ KB Solar', 'Kru Ball, the KB Solar expert')}
            width="720"
            height="1158"
            fetchpriority="high"
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[19.5rem] sm:w-[26rem] h-auto"
          />
          <p className="absolute bottom-4 left-4 sm:left-6 bg-white rounded-xl px-4 py-2.5 leading-snug">
            <span className="block font-heading font-bold text-kb-dark">{t('ครูบอล โซล่าเซลล์', 'Kru Ball Solar Cell')}</span>
            <span className="block text-sm text-gray-600">{t("เจ้าของเพจ 'i am teacher'", "Owner of the 'i am teacher' page")}</span>
          </p>
        </div>

        {/* Who he is */}
        <div className="absolute z-20 bottom-8 right-24 lg:right-28 hidden xl:block bg-white text-kb-dark rounded-xl px-5 py-4 max-w-[17.5rem]">
          <p className="font-heading font-bold text-lg leading-tight">{t('ครูบอล โซล่าเซลล์', 'Kru Ball Solar Cell')}</p>
          <p className="text-gray-600 text-sm leading-relaxed mt-1.5">
            {t(
              "ผู้เชี่ยวชาญตัวจริง เจ้าของเพจ 'i am teacher' ที่เน้นให้ความรู้ควบคู่การลงมือทำจริง",
              "A hands-on expert and owner of the 'i am teacher' page, who teaches solar alongside real installation work"
            )}
          </p>
        </div>
      </div>

      {/* Phones: the numbers and promises follow on white, so the first screen stays clear */}
      <div className="lg:hidden bg-white px-4 sm:px-6 pt-8">
        <dl className="flex justify-between gap-3">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="text-gray-600 text-base">{stat.label}</dt>
              <dd className="font-heading font-bold text-kb-dark text-[2rem] leading-tight"><CountUp value={stat.value} /></dd>
            </div>
          ))}
        </dl>
        <ul className="mt-5 grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
          {features.map((feature) => (
            <li key={feature} className="flex items-center gap-2.5 text-kb-dark">
              <Check className="w-4 h-4 text-kb-orange-dark flex-shrink-0" strokeWidth={3} />
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Hero;
