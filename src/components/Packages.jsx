import { useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLang } from '../i18n';
import { More, SectionHeading } from './ui';
import { baht, prices } from '../data/prices';

const Packages = () => {
  const { t } = useLang();
  const [activeTab, setActiveTab] = useState('hybrid');

  const tabs = [
    { id: 'ongrid', name: 'On-Grid', desc: t('ประหยัดค่าไฟ', 'Lower electricity bills') },
    { id: 'hybrid', name: 'Hybrid', desc: t('ประหยัด + สำรองไฟ', 'Savings + backup power') },
    { id: 'offgrid', name: 'Off-Grid', desc: t('อิสระจากการไฟฟ้า', 'Independent from the grid') },
  ];

  const packages = {
    ongrid: {
      tagline: 'On-Grid System',
      description: t('ระบบผลิตไฟฟ้าเชื่อมต่อกับการไฟฟ้า ประหยัดค่าไฟได้ทันที คืนทุนเร็ว', 'A grid-connected system that cuts your electricity bill right away, with a fast payback.'),
      plans: [
        {
          name: 'Starter',
          size: '3 kW',
          phase: t('1 เฟส', '1-phase'),
          price: baht(prices.ongrid[3]),
          popular: false,
          specs: {
            saving: '1,200 - 1,800',
            panels: t('5 แผง', '5 panels'),
            area: t('12-15 ตร.ม.', '12-15 m²'),
            production: t('~400 หน่วย/เดือน', '~400 units (kWh)/month'),
            payback: t('4-5 ปี', '4-5 years'),
          },
          features: [
            { name: 'Inverter SOLIS 3kW', included: true },
            { name: t('รับประกัน Inverter 10 ปี', '10-year inverter warranty'), included: true },
            { name: t('รับประกันแผง 25 ปี', '25-year panel warranty'), included: true },
            { name: t('รับประกันงานติดตั้ง 2 ปี', '2-year installation warranty'), included: true },
            { name: t('ระบบ Monitoring', 'Monitoring system'), included: true },
            { name: t('ล้างแผงฟรี 1 ครั้ง/ปี', 'Free panel cleaning once a year'), included: false },
          ]
        },
        {
          name: 'Home',
          size: '5 kW',
          phase: t('1 เฟส', '1-phase'),
          price: baht(prices.ongrid[5]),
          popular: true,
          popularLabel: t('ขายดีที่สุด', 'Best seller'),
          specs: {
            saving: '2,000 - 3,000',
            panels: t('8 แผง', '8 panels'),
            area: t('20-24 ตร.ม.', '20-24 m²'),
            production: t('~700 หน่วย/เดือน', '~700 units (kWh)/month'),
            payback: t('4-5 ปี', '4-5 years'),
          },
          features: [
            { name: 'Inverter SOLIS 5kW', included: true },
            { name: t('รับประกัน Inverter 10 ปี', '10-year inverter warranty'), included: true },
            { name: t('รับประกันแผง 25 ปี', '25-year panel warranty'), included: true },
            { name: t('รับประกันงานติดตั้ง 2 ปี', '2-year installation warranty'), included: true },
            { name: t('ระบบ Monitoring', 'Monitoring system'), included: true },
            { name: t('ล้างแผงฟรี 1 ครั้ง/ปี', 'Free panel cleaning once a year'), included: true },
          ]
        },
        {
          name: 'Plus',
          size: '8 kW',
          phase: t('1 เฟส', '1-phase'),
          price: baht(prices.ongrid[8]),
          popular: false,
          specs: {
            saving: '3,500 - 5,500',
            panels: t('12 แผง', '12 panels'),
            area: t('30-36 ตร.ม.', '30-36 m²'),
            production: t('~1,100 หน่วย/เดือน', '~1,100 units (kWh)/month'),
            payback: t('4-5 ปี', '4-5 years'),
          },
          features: [
            { name: 'Inverter SOLIS 8kW', included: true },
            { name: t('รับประกัน Inverter 10 ปี', '10-year inverter warranty'), included: true },
            { name: t('รับประกันแผง 25 ปี', '25-year panel warranty'), included: true },
            { name: t('รับประกันงานติดตั้ง 2 ปี', '2-year installation warranty'), included: true },
            { name: t('ระบบ Monitoring', 'Monitoring system'), included: true },
            { name: t('ล้างแผงฟรี 1 ครั้ง/ปี', 'Free panel cleaning once a year'), included: true },
          ]
        },
      ]
    },
    hybrid: {
      tagline: 'Hybrid System',
      description: t('ระบบผสมผสาน ประหยัดค่าไฟ + สำรองไฟเมื่อไฟดับ ตอบโจทย์ทุกสถานการณ์', 'A combined system that lowers your bill and keeps the power on during outages, ready for any situation.'),
      plans: [
        {
          name: 'Essential',
          size: '5 kW',
          phase: t('1 เฟส', '1-phase'),
          price: baht(prices.hybrid[5]),
          battery: '5 kWh',
          popular: false,
          specs: {
            saving: '2,500 - 3,500',
            panels: t('8 แผง', '8 panels'),
            area: t('20-24 ตร.ม.', '20-24 m²'),
            production: t('~700 หน่วย/เดือน', '~700 units (kWh)/month'),
            payback: t('5-6 ปี', '5-6 years'),
            backup: t('3-4 ชม.', '3-4 hrs'),
          },
          features: [
            { name: 'Inverter SOLIS Hybrid 5kW', included: true },
            { name: t('รับประกัน Inverter 5 ปี', '5-year inverter warranty'), included: true },
            { name: t('รับประกันแบตเตอรี่ 7 ปี', '7-year battery warranty'), included: true },
            { name: t('รับประกันแผง 25 ปี', '25-year panel warranty'), included: true },
            { name: t('รับประกันงานติดตั้ง 3 ปี', '3-year installation warranty'), included: true },
            { name: t('Full Backup ทั้งบ้าน', 'Full-home backup'), included: false },
          ]
        },
        {
          name: 'Family',
          size: '6 kW',
          phase: t('1 เฟส', '1-phase'),
          price: baht(prices.hybrid[6]),
          battery: '10 kWh',
          popular: true,
          popularLabel: t('คุ้มค่าที่สุด', 'Best value'),
          specs: {
            saving: '3,000 - 4,000',
            panels: t('10 แผง', '10 panels'),
            area: t('25-30 ตร.ม.', '25-30 m²'),
            production: t('~900 หน่วย/เดือน', '~900 units (kWh)/month'),
            payback: t('5-6 ปี', '5-6 years'),
            backup: t('6-8 ชม.', '6-8 hrs'),
          },
          features: [
            { name: 'Inverter SOLIS Hybrid 6kW', included: true },
            { name: t('รับประกัน Inverter 5 ปี', '5-year inverter warranty'), included: true },
            { name: t('รับประกันแบตเตอรี่ 10 ปี', '10-year battery warranty'), included: true },
            { name: t('รับประกันแผง 25 ปี', '25-year panel warranty'), included: true },
            { name: t('รับประกันงานติดตั้ง 3 ปี', '3-year installation warranty'), included: true },
            { name: t('Full Backup ทั้งบ้าน', 'Full-home backup'), included: true },
          ]
        },
        {
          name: 'Premium',
          size: '8 kW',
          phase: t('1 เฟส', '1-phase'),
          price: baht(prices.hybrid[8]),
          battery: '16 kWh',
          popular: false,
          specs: {
            saving: '3,500 - 5,000',
            panels: t('12 แผง', '12 panels'),
            area: t('30-36 ตร.ม.', '30-36 m²'),
            production: t('~1,100 หน่วย/เดือน', '~1,100 units (kWh)/month'),
            payback: t('5-6 ปี', '5-6 years'),
            backup: t('10-12 ชม.', '10-12 hrs'),
          },
          features: [
            { name: 'Inverter SOLIS Hybrid 8kW', included: true },
            { name: t('รับประกัน Inverter 5 ปี', '5-year inverter warranty'), included: true },
            { name: t('รับประกันแบตเตอรี่ 10 ปี', '10-year battery warranty'), included: true },
            { name: t('รับประกันแผง 25 ปี', '25-year panel warranty'), included: true },
            { name: t('รับประกันงานติดตั้ง 3 ปี', '3-year installation warranty'), included: true },
            { name: t('Full Backup ทั้งบ้าน', 'Full-home backup'), included: true },
          ]
        },
      ]
    },
    offgrid: {
      tagline: 'Off-Grid System',
      description: t('ระบบอิสระ 100% ไม่ต้องพึ่งการไฟฟ้า เหมาะสำหรับพื้นที่ห่างไกล', 'A 100% independent system with no reliance on the grid, ideal for remote areas.'),
      plans: [
        {
          name: 'Cabin',
          size: '3 kW',
          phase: t('1 เฟส', '1-phase'),
          price: baht(prices.offgrid[3]),
          battery: '10 kWh',
          popular: false,
          specs: {
            saving: t('~2,000/เดือน', '~2,000/month'),
            panels: t('6 แผง', '6 panels'),
            area: t('15-18 ตร.ม.', '15-18 m²'),
            production: t('~550 หน่วย/เดือน', '~550 units (kWh)/month'),
            payback: t('เน้นความมั่นคง', 'Built for reliability'),
            backup: t('8-10 ชม.', '8-10 hrs'),
          },
          features: [
            { name: t('ไม่ต้องขออนุญาตการไฟฟ้า', 'No utility permit required'), included: true },
            { name: t('รับประกัน Inverter 5 ปี', '5-year inverter warranty'), included: true },
            { name: t('รับประกันแบตเตอรี่ 10 ปี', '10-year battery warranty'), included: true },
            { name: t('รับประกันแผง 25 ปี', '25-year panel warranty'), included: true },
            { name: t('รับประกันงานติดตั้ง 3 ปี', '3-year installation warranty'), included: true },
            { name: t('รองรับเครื่องปั่นไฟ', 'Generator support'), included: false },
          ]
        },
        {
          name: 'Farm',
          size: '5 kW',
          phase: t('1 เฟส', '1-phase'),
          price: baht(prices.offgrid[5]),
          battery: '16 kWh',
          popular: true,
          popularLabel: t('นิยมที่สุด', 'Most popular'),
          specs: {
            saving: t('~3,500/เดือน', '~3,500/month'),
            panels: t('10 แผง', '10 panels'),
            area: t('25-30 ตร.ม.', '25-30 m²'),
            production: t('~900 หน่วย/เดือน', '~900 units (kWh)/month'),
            payback: t('เน้นความมั่นคง', 'Built for reliability'),
            backup: t('12-16 ชม.', '12-16 hrs'),
          },
          features: [
            { name: t('ไม่ต้องขออนุญาตการไฟฟ้า', 'No utility permit required'), included: true },
            { name: t('รับประกัน Inverter 5 ปี', '5-year inverter warranty'), included: true },
            { name: t('รับประกันแบตเตอรี่ 10 ปี', '10-year battery warranty'), included: true },
            { name: t('รับประกันแผง 25 ปี', '25-year panel warranty'), included: true },
            { name: t('รับประกันงานติดตั้ง 3 ปี', '3-year installation warranty'), included: true },
            { name: t('รองรับเครื่องปั่นไฟ', 'Generator support'), included: true },
          ]
        },
        {
          name: 'Estate',
          size: '8 kW',
          phase: t('1 เฟส', '1-phase'),
          price: baht(prices.offgrid[8]),
          battery: '32 kWh',
          popular: false,
          specs: {
            saving: t('~5,000/เดือน', '~5,000/month'),
            panels: t('14 แผง', '14 panels'),
            area: t('35-42 ตร.ม.', '35-42 m²'),
            production: t('~1,200 หน่วย/เดือน', '~1,200 units (kWh)/month'),
            payback: t('เน้นความมั่นคง', 'Built for reliability'),
            backup: t('24+ ชม.', '24+ hrs'),
          },
          features: [
            { name: t('ไม่ต้องขออนุญาตการไฟฟ้า', 'No utility permit required'), included: true },
            { name: t('รับประกัน Inverter 5 ปี', '5-year inverter warranty'), included: true },
            { name: t('รับประกันแบตเตอรี่ 10 ปี', '10-year battery warranty'), included: true },
            { name: t('รับประกันแผง 25 ปี', '25-year panel warranty'), included: true },
            { name: t('รับประกันงานติดตั้ง 3 ปี', '3-year installation warranty'), included: true },
            { name: t('รองรับเครื่องปั่นไฟ', 'Generator support'), included: true },
          ]
        },
      ]
    },
  };

  const currentPackage = packages[activeTab];

  const choosePlan = (plan) => {
    const packageInfo = {
      name: `${activeTab.toUpperCase()} - ${plan.name} (${plan.size})`,
      specs: plan.specs
    };
    // Store package info in sessionStorage
    sessionStorage.setItem('selectedPackage', JSON.stringify(packageInfo));
    // Scroll to contact section
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    // Trigger custom event to update Contact form
    window.dispatchEvent(new CustomEvent('packageSelected', { detail: packageInfo }));
  };

  const specRows = (plan) => [
    { label: t('ประหยัด/เดือน', 'Savings/month'), value: `฿${plan.specs.saving}` },
    { label: t('แผงโซลาร์', 'Solar panels'), value: plan.specs.panels },
    { label: t('พื้นที่ติดตั้ง', 'Installation area'), value: plan.specs.area },
    { label: t('ผลิตไฟได้', 'Generation'), value: plan.specs.production },
    { label: t('คืนทุน', 'Payback'), value: plan.specs.payback },
    ...(plan.specs.backup ? [{ label: t('สำรองไฟได้', 'Backup time'), value: plan.specs.backup }] : []),
  ];

  // The popular plan stands out with the brand tint and an orange outline.
  const card = (plan) => {
    const muted = 'text-gray-600';
    const line = plan.popular ? 'border-orange-200' : 'border-gray-200';
    return (
      <div className={`h-full flex flex-col rounded-2xl p-5 md:p-6 lg:p-8 text-kb-dark ${plan.popular ? 'bg-kb-peach ring-2 ring-inset ring-kb-orange' : 'bg-kb-light'}`}>
        <div className="flex items-start justify-between gap-3 min-h-[2rem]">
          <h3 className="text-2xl font-bold">{plan.name}</h3>
          {plan.popular && <span className="bg-kb-orange text-kb-dark text-sm font-bold px-3 py-1 rounded-md whitespace-nowrap">{plan.popularLabel}</span>}
        </div>
        <p className={`mt-1 ${muted}`}>
          {plan.size}, {plan.phase}
          {plan.battery && <span className="block">{t('แบตเตอรี่', 'Battery')} {plan.battery}</span>}
        </p>

        <p className={`mt-4 md:mt-7 ${muted}`}>{t('เริ่มต้นที่', 'Starting at')}</p>
        <p className="font-heading font-bold tracking-tight leading-none mt-2 text-[2.75rem] md:text-4xl lg:text-[3.25rem]">
          {plan.price}
          <span className="text-lg font-semibold ml-2">{t('บาท', 'THB')}</span>
        </p>

        <button type="button" onClick={() => choosePlan(plan)} className={`${plan.popular ? 'btn-kb' : 'btn-kb-ghost'} w-full mt-5 md:mt-7`}>
          {t('เลือกแพ็คเกจนี้', 'Choose this package')}
        </button>

        <p className="md:hidden mt-3">{t('ประหยัดเดือนละ', 'Saves')} <span className="font-semibold">฿{plan.specs.saving}</span>{t('', ' a month')}</p>
        <More className="mt-1" label={t('ดูรายละเอียดและการรับประกัน', 'Details and warranty')}>
        <dl className="mt-4 md:mt-8">
          {specRows(plan).map((row) => (
            <div key={row.label} className={`flex justify-between gap-3 py-2.5 border-t ${line} text-base`}>
              <dt className={muted}>{row.label}</dt>
              <dd className="font-semibold text-right">{row.value}</dd>
            </div>
          ))}
        </dl>

        <ul className={`pt-5 border-t ${line} space-y-2.5`}>
          {plan.features.map((feature) => (
            <li key={feature.name} className={`flex items-start gap-2.5 text-base ${feature.included ? '' : muted}`}>
              {feature.included
                ? <Check className="w-4 h-4 mt-1 flex-shrink-0 text-kb-orange-dark" strokeWidth={3} />
                : <X className="w-4 h-4 mt-1 flex-shrink-0 opacity-60" />}
              <span className={feature.included ? '' : 'line-through'}>{feature.name}</span>
            </li>
          ))}
        </ul>
        </More>
      </div>
    );
  };

  return (
    <section id="packages" className="py-14 md:py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title={t('เลือกแพ็คเกจ', 'Choose the package')}
          highlight={t('ที่เหมาะกับคุณ', 'that fits you')}
          subtitle={t('แพ็คเกจโซลาร์เซลล์ครบชุด พร้อมติดตั้งและรับประกัน', 'Complete solar packages, with installation and warranty included')}
        />

        <div role="tablist" className="flex gap-7 lg:gap-9 border-b border-gray-300 mb-8 lg:mb-10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-3 -mb-px border-b-[3px] font-heading text-lg lg:text-xl font-semibold whitespace-nowrap transition-colors ${
                activeTab === tab.id ? 'border-kb-orange text-kb-dark' : 'border-transparent text-gray-500 hover:text-kb-dark'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 lg:gap-6 items-stretch"
          >
            {currentPackage.plans.map((plan) => <div key={plan.name} className="h-full">{card(plan)}</div>)}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-gray-600">{t('* ราคาอาจเปลี่ยนแปลงตามสภาพหน้างานจริง', '* Prices may vary depending on actual site conditions')}</p>
          <a href="#contact" className="py-2 inline-flex items-center gap-2 text-kb-dark font-semibold underline underline-offset-4 decoration-kb-orange decoration-2 hover:text-kb-orange-dark">
            {t('ต้องการแพ็คเกจพิเศษ? ติดต่อเรา', 'Need a custom package? Contact us')}
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Packages;
