import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { useLang } from '../i18n';
import { CountUp } from './ui';

const Hero = () => {
  const { t } = useLang();
  const reduceMotion = useReducedMotion();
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.07, delayChildren: 0 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <section id="home" className="on-dark relative min-h-screen flex flex-col overflow-hidden bg-kb-dark mobile-full-width bg-section-mobile">
      {/* Photo + Kru Ball. */}
      <div className="relative flex-1 flex">
        <div className="absolute inset-0">
          <img
            src="/media/hero-2000.webp"
            srcSet="/media/hero-1200.webp 1200w, /media/hero-2000.webp 2000w"
            sizes="100vw"
            fetchpriority="high"
            alt=""
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 hero-shade" />
        </div>

        <motion.img
          src="/teacher.webp"
          alt={t('ผู้เชี่ยวชาญ KB Solar', 'KB Solar Expert')}
          className="absolute bottom-0 right-0 lg:right-[4%] hidden md:block z-10 h-[78%] lg:h-[92%] w-auto object-contain object-bottom"
          initial={reduceMotion ? false : { opacity: 0, x: 48 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        />

        <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center pt-28 pb-12 lg:pt-32 lg:pb-16">
          <motion.div
            className="max-w-xl lg:max-w-[40rem]"
            variants={containerVariants}
            initial={reduceMotion ? false : 'hidden'}
            animate="visible"
          >
            <motion.h1 className="text-[2.5rem] sm:text-6xl lg:text-[4.75rem] font-bold text-white !leading-[1.14]" variants={itemVariants}>
              <span className="block text-kb-orange">KB Solar Energy</span>
              <span className="block">{t('Solar Solution', 'Complete Solar')} <span className="inline-block">{t('ครบวงจร', 'Solutions')}</span></span>
            </motion.h1>

            <motion.p className="mt-6 text-white/85 text-lg lg:text-xl !leading-relaxed max-w-[34rem]" variants={itemVariants}>
              {t(
                'ออกแบบ ติดตั้ง และให้คำปรึกษาระบบโซลาร์เซลล์แบบครบวงจร ด้วยทีมวิศวกรมืออาชีพ พร้อมบริการหลังการขายที่ใส่ใจ',
                'End-to-end solar design, installation and consulting by a professional engineering team, with attentive after-sales service.'
              )}
            </motion.p>

            <motion.div className="mt-8 flex flex-col sm:flex-row gap-3" variants={itemVariants}>
              <a href="#contact" className="btn-kb btn-kb-lg group">
                {t('ประเมินยอดประหยัดฟรี', 'Get a free savings estimate')}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#projects" className="btn-kb-ghost btn-kb-lg">
                {t('ดูผลงานติดตั้ง', 'See our installations')}
              </a>
            </motion.div>

            <motion.ul className="mt-10 grid sm:grid-cols-2 gap-x-8 gap-y-2.5 max-w-[34rem]" variants={itemVariants}>
              {features.map((feature) => (
                <li key={feature} className="flex items-center gap-2.5 text-white/90 text-[15px]">
                  <Check className="w-4 h-4 text-kb-orange flex-shrink-0" strokeWidth={3} />
                  {feature}
                </li>
              ))}
            </motion.ul>

            <motion.p className="mt-9 text-white/80 text-base lg:text-lg flex flex-wrap items-baseline gap-x-7 gap-y-1 pr-16 sm:pr-0" variants={itemVariants}>
              {stats.map((stat) => (
                <span key={stat.label} className="whitespace-nowrap">
                  <CountUp value={stat.value} className="font-heading font-bold text-white text-2xl lg:text-3xl mr-2" />{stat.label}
                </span>
              ))}
            </motion.p>
          </motion.div>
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

    </section>
  );
};

export default Hero;
