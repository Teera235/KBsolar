import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { 
  Calculator as CalcIcon, 
  Sun,
  Moon,
  Info,
  Zap,
  DollarSign,
  TrendingUp,
  Target,
  Leaf,
  CheckCircle,
  ArrowRight,
  MessageCircle
} from 'lucide-react';
import { useLang } from '../i18n';
import { SectionHeading } from './ui';
import { baht, prices } from '../data/prices';
import { estimate } from '../data/solarMath';
import { quoteFromCalculator, quoteText, sendToQuote } from '../quote';
import { canPrefillLine, lineUrl } from '../line';

// Usual share of power used by day; the visitor can move the slider afterwards
const DAY_SHARE = { residential: 50, commercial: 80, industrial: 80, agricultural: 70 };

const Calculator = () => {
  const { t } = useLang();
  const [formData, setFormData] = useState({
    monthlyBill: '',
    buildingType: '',
    phase: 'unknown',
    usageRatio: 50,
  });

  const [results, setResults] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [calculationProgress, setCalculationProgress] = useState(0);
  const [activeTab, setActiveTab] = useState('summary');
  const [errors, setErrors] = useState({});
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [showToast, setShowToast] = useState({ show: false, message: '', type: 'success' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Real-time validation for monthlyBill
    if (name === 'monthlyBill') {
      // Only allow numbers and decimal point
      const numericValue = value.replace(/[^\d.]/g, '');
      setFormData({ ...formData, [name]: numericValue });
    } else if (name === 'buildingType') {
      setFormData({ ...formData, buildingType: value, usageRatio: DAY_SHARE[value] ?? formData.usageRatio });
    } else {
      setFormData({ ...formData, [name]: value });
    }
    
    // Clear errors when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSliderChange = (e) => {
    setFormData({ ...formData, usageRatio: parseInt(e.target.value) });
  };

  const showToastMessage = (message, type = 'success') => {
    setShowToast({ show: true, message, type });
    setTimeout(() => {
      setShowToast({ show: false, message: '', type: 'success' });
    }, 4000);
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.monthlyBill) {
      newErrors.monthlyBill = { th: 'กรุณากรอกค่าไฟฟ้าต่อเดือน', en: 'Please enter your monthly electricity bill' };
    } else if (isNaN(formData.monthlyBill) || parseFloat(formData.monthlyBill) <= 0) {
      newErrors.monthlyBill = { th: 'กรุณากรอกตัวเลขที่มากกว่า 0', en: 'Please enter a number greater than 0' };
    } else if (parseFloat(formData.monthlyBill) < 500) {
      newErrors.monthlyBill = { th: 'ค่าไฟฟ้าต่ำกว่า 500 บาท อาจไม่คุ้มค่าติดตั้งโซลาร์', en: 'Bills under 500 THB may not justify a solar installation' };
    }
    
    if (!formData.buildingType) {
      newErrors.buildingType = { th: 'กรุณาเลือกประเภทอาคาร', en: 'Please select a building type' };
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateSolar = () => {
    if (!validateForm()) {
      showToastMessage({ th: 'กรุณาตรวจสอบข้อมูลให้ครบถ้วน', en: 'Please check that all fields are complete' }, 'error');
      return;
    }

    setIsCalculating(true);
    setCalculationProgress(0);
    
    // Simulate progress
    const progressInterval = setInterval(() => {
      setCalculationProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 10;
      });
    }, 100);
    
    setTimeout(() => {
      clearInterval(progressInterval);
      setCalculationProgress(100);
      setResults({ ...estimate(parseFloat(formData.monthlyBill), formData.usageRatio), phase: formData.phase, building: formData.buildingType, dayPercent: formData.usageRatio });
      
      setIsCalculating(false);
      setCalculationProgress(0);
      setActiveTab('summary');
      
      // Success notification
      showToastMessage({ th: 'คำนวณเสร็จแล้ว! ดูผลลัพธ์ด้านล่าง', en: 'Calculation complete! See the results below' }, 'success');
      
      // Success animation
      setTimeout(() => {
        const element = document.getElementById('calculator-results');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }, 1000);
  };

  const paybackText = results?.payback && results.payback <= 25
    ? t(`${results.payback} ปี`, `${results.payback} years`)
    : t('เกิน 25 ปี', 'Over 25 years');
  const lineMessage = results && [t('สนใจติดตั้งโซลาร์เซลล์ คำนวณจากเว็บได้ตามนี้', 'I am interested in a solar system. My calculator result:'), quoteText(quoteFromCalculator(results), t)].join('\n');
  const row = (label, value) => (
    <div className="flex justify-between gap-4 py-2"><dt className="text-gray-600">{label}</dt><dd className="font-semibold text-kb-dark text-right">{value}</dd></div>
  );

  return (
    <section id="calculator" className="py-14 md:py-20 lg:py-28 bg-kb-light relative overflow-hidden no-transform" style={{ transform: 'none !important', writingMode: 'horizontal-tb', direction: 'ltr' }}>
      {/* Background Decoration */}
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          title={t('คำนวณความคุ้มค่า', 'Solar Savings')}
          highlight={t('โซลาร์เซลล์', 'Calculator')}
          subtitle={t('กรอกข้อมูลการใช้ไฟฟ้าของคุณ เพื่อวิเคราะห์ระบบที่เหมาะสมและความคุ้มทุน', 'Enter your electricity usage to find the right system size and see how quickly it pays for itself')}
        />

        <div className="grid lg:grid-cols-5 gap-8 items-stretch">
          {/* Form - 2 columns */}
          <div className="lg:col-span-2">
            <motion.div 
              className="bg-white rounded-2xl p-6 lg:p-8 h-fit"
            >
              <div className="space-y-5">
                {/* Monthly Bill Input */}
                <div>
                  <label htmlFor="calculator-monthlyBill" className="block text-gray-700 font-semibold mb-2">
                    {t('ค่าไฟฟ้าต่อเดือน (บาท)', 'Monthly electricity bill (THB)')} <span className="text-red-500">*</span>
                  </label>
                  <input 
                    type="text" 
                    id="calculator-monthlyBill"
                      name="monthlyBill" 
                    value={formData.monthlyBill} 
                    onChange={handleChange} 
                    placeholder={t('เช่น 3000', 'e.g. 3000')} 
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-kb-orange transition-all text-gray-900 ${
                      errors.monthlyBill 
                        ? 'border-red-300 focus:border-red-500 bg-red-50' 
                        : 'border-gray-200 focus:border-kb-orange'
                    }`}
                  />
                  {!errors.monthlyBill && formData.monthlyBill && (
                    <motion.p 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-green-600 text-sm mt-1 flex items-center gap-1"
                    >
                      <CheckCircle className="w-4 h-4" />
                      {t(`ดูดี! ค่าไฟ ${parseFloat(formData.monthlyBill).toLocaleString()} บาท/เดือน`, `Looks good! Bill: ${parseFloat(formData.monthlyBill).toLocaleString()} THB/month`)}
                    </motion.p>
                  )}
                  {errors.monthlyBill && (
                    <motion.p 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-500 text-sm mt-1 flex items-center gap-1"
                    >
                      <Info className="w-4 h-4" />
                      {t(errors.monthlyBill)}
                    </motion.p>
                  )}
                </div>

                {/* Building Type Dropdown */}
                <div>
                  <label htmlFor="calculator-buildingType" className="block text-gray-700 font-semibold mb-2">
                    {t('ประเภทอาคาร', 'Building type')} <span className="text-red-500">*</span>
                  </label>
                  <select 
                    id="calculator-buildingType"
                      name="buildingType" 
                    value={formData.buildingType} 
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-kb-orange transition-all text-gray-900 bg-white ${
                      errors.buildingType 
                        ? 'border-red-300 focus:border-red-500 bg-red-50' 
                        : 'border-gray-200 focus:border-kb-orange'
                    }`}
                  >
                    <option value="">{t('เลือกประเภทอาคาร', 'Select building type')}</option>
                    <option value="residential">{t('บ้านพักอาศัย', 'Residential home')}</option>
                    <option value="commercial">{t('อาคารพาณิชย์', 'Commercial building')}</option>
                    <option value="industrial">{t('โรงงานอุตสาหกรรม', 'Industrial factory')}</option>
                    <option value="agricultural">{t('เกษตรกรรม', 'Agriculture')}</option>
                  </select>
                  {!errors.buildingType && formData.buildingType && (
                    <motion.p 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-green-600 text-sm mt-1 flex items-center gap-1"
                    >
                      <CheckCircle className="w-4 h-4" />
                      {formData.buildingType === 'residential' ? t('เลือกบ้านพักอาศัยแล้ว', 'Selected: Residential home') : 
                       formData.buildingType === 'commercial' ? t('เลือกอาคารพาณิชย์แล้ว', 'Selected: Commercial building') : 
                       formData.buildingType === 'industrial' ? t('เลือกโรงงานอุตสาหกรรมแล้ว', 'Selected: Industrial factory') : t('เลือกเกษตรกรรมแล้ว', 'Selected: Agriculture')}
                    </motion.p>
                  )}
                  {errors.buildingType && (
                    <motion.p 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-500 text-sm mt-1 flex items-center gap-1"
                    >
                      <Info className="w-4 h-4" />
                      {t(errors.buildingType)}
                    </motion.p>
                  )}
                </div>

                {/* Phase Selection */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-3">
                    {t('ระบบไฟฟ้าของบ้าน', 'Electrical supply')}
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="phase" 
                        value="1" 
                        checked={formData.phase === '1'}
                        onChange={handleChange}
                        className="w-5 h-5 text-kb-orange-dark focus:ring-kb-orange"
                      />
                      <span className="text-gray-700">{t('1 เฟส', '1-phase')}</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="phase" 
                        value="3" 
                        checked={formData.phase === '3'}
                        onChange={handleChange}
                        className="w-5 h-5 text-kb-orange-dark focus:ring-kb-orange"
                      />
                      <span className="text-gray-700">{t('3 เฟส', '3-phase')}</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="phase" 
                        value="unknown" 
                        checked={formData.phase === 'unknown'}
                        onChange={handleChange}
                        className="w-5 h-5 text-kb-orange-dark focus:ring-kb-orange"
                      />
                      <span className="text-gray-700">{t('ไม่ทราบ', 'Not sure')}</span>
                    </label>
                  </div>
                </div>

                {/* Usage Ratio Slider */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-3">
                    {t('สัดส่วนการใช้ไฟฟ้าช่วงกลางวัน (%)', 'Share of electricity used during the day (%)')}
                  </label>
                  <div className="relative pt-2">
                    <input 
                      type="range"
                      aria-label={t('สัดส่วนการใช้ไฟฟ้าช่วงกลางวัน (%)', 'Share of electricity used during the day (%)')}
                      min="0" 
                      max="100" 
                      value={formData.usageRatio}
                      onChange={handleSliderChange}
                      className="w-full h-2 rounded-lg appearance-none cursor-pointer slider"
                      style={{
                        background: `linear-gradient(to right, #F97316 0%, #F97316 ${formData.usageRatio}%, #E5E7EB ${formData.usageRatio}%, #E5E7EB 100%)`
                      }}
                    />
                    <div className="absolute left-0 -top-1 flex items-center gap-1 text-kb-orange-dark">
                      <Sun className="w-5 h-5" />
                    </div>
                    <div className="absolute right-0 -top-1 flex items-center gap-1 text-gray-600">
                      <Moon className="w-5 h-5" />
                    </div>
                  </div>
                  
                  {/* Display percentages */}
                  <div className="flex justify-between mt-4 text-center">
                    <div className="flex-1 border-r border-gray-200">
                      <p className="text-sm text-gray-500 mb-1">{t('ช่วงกลางวัน', 'Daytime')}</p>
                      <p className="text-2xl font-bold text-kb-orange-dark">{formData.usageRatio}%</p>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-500 mb-1">{t('ช่วงกลางคืน', 'Nighttime')}</p>
                      <p className="text-2xl font-bold text-gray-600">{100 - formData.usageRatio}%</p>
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <ul className="border-t border-gray-200 pt-4 space-y-1.5 text-sm text-gray-600 leading-relaxed">
                  <li>{t('ค่าไฟฟ้าต่ำกว่า 500 บาท อาจไม่คุ้มค่าติดตั้ง', 'Bills under 500 THB may not be worth installing for')}</li>
                  <li>{t('ผลการคำนวณเป็นการประมาณเบื้องต้น', 'Results are preliminary estimates')}</li>
                  <li>{t('ติดต่อเราเพื่อรับคำปรึกษาฟรีจากทีมวิศวกร', 'Contact us for a free consultation with our engineers')}</li>
                </ul>

                {/* Calculate Button */}
                <button 
                  onClick={calculateSolar}
                  disabled={isCalculating}
                  className="btn-kb w-full py-4 text-lg disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {/* Progress Bar */}
                  {isCalculating && (
                    <div 
                      className="absolute inset-0 bg-orange-600 transition-all duration-300"
                      style={{ width: `${calculationProgress}%` }}
                    />
                  )}
                  
                  <div className="relative z-10 flex items-center gap-2">
                    {isCalculating ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        {t('กำลังคำนวณ...', 'Calculating...')} {calculationProgress}%
                      </>
                    ) : (
                      <>
                        <CalcIcon className="w-5 h-5" />
                        {t('คำนวณความคุ้มค่า', 'Calculate savings')}
                      </>
                    )}
                  </div>
                </button>
              </div>
            </motion.div>
          </div>

          {/* Results - 3 columns */}
          <div className="lg:col-span-3" id="calculator-results">
            {isCalculating ? (
              <motion.div 
                className="bg-white rounded-2xl p-12 text-center flex flex-col items-center justify-center"
                style={{ minHeight: '600px' }}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <motion.div 
                  className="w-24 h-24 bg-kb-orange/10 rounded-full flex items-center justify-center mb-6"
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 180, 360]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <CalcIcon className="w-12 h-12 text-kb-orange-dark" />
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{t('กำลังคำนวณ', 'Calculating')}</h3>
                <p className="text-gray-600 mb-4">{t('กำลังวิเคราะห์ข้อมูลของคุณ...', 'Analyzing your data...')}</p>
                
                {/* Progress Bar */}
                <div className="w-full max-w-xs bg-gray-200 rounded-full h-2 mb-2">
                  <motion.div 
                    className="bg-kb-orange h-2 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${calculationProgress}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <p className="text-sm text-gray-500">{calculationProgress}% {t('เสร็จแล้ว', 'complete')}</p>
              </motion.div>
            ) : !results ? (
              <div className="max-lg:hidden relative rounded-2xl overflow-hidden min-h-[320px] lg:min-h-[720px] h-full flex items-start bg-white">
                <img loading="lazy" src="/media/scene/home.webp" alt="" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-white via-white/60 to-transparent to-45%" />
                <div className="relative p-6 lg:p-10">
                  <h3 className="text-3xl lg:text-4xl font-bold text-kb-dark !leading-[1.3]">{t('พร้อมคำนวณ', 'Ready to calculate')}</h3>
                  <p className="mt-2 text-gray-700 text-lg">{t('กรอกข้อมูลแล้วกดคำนวณ', 'Fill in the form and press Calculate')}</p>
                </div>
              </div>
            ) : (
              <motion.div 
                className="space-y-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                {/* Success Header */}
                <motion.div 
                  className="bg-kb-peach rounded-2xl p-6 text-kb-dark mb-6"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
                    >
                      <CheckCircle className="w-8 h-8" />
                    </motion.div>
                    <div>
                      <h3 className="text-xl font-bold">{t('คำนวณเสร็จแล้ว!', 'Calculation complete!')}</h3>
                      <p className="text-gray-700">{t('ระบบโซลาร์เซลล์ที่เหมาะสมกับคุณ', 'The right solar system for you')}</p>
                    </div>
                  </div>
                </motion.div>

                {/* Tabs */}
                <div className="flex gap-2 bg-white p-1 rounded-xl shadow-sm">
                  {[
                    { id: 'summary', label: t('สรุป', 'Summary') },
                    { id: 'charts', label: t('กราฟ', 'Charts') },
                    { id: 'projection', label: t('25 ปี', '25 years') },
                  ].filter((tab) => results.price || tab.id !== 'projection').map((tab) => (
                    <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                      className={`flex-1 py-2.5 px-4 rounded-lg font-medium transition-all ${activeTab === tab.id ? 'bg-kb-orange text-kb-dark' : 'text-gray-600 hover:bg-gray-50'}`}>
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Tab Content */}
                {activeTab === 'summary' && (
                  <div className="grid md:grid-cols-2 gap-4">
                    {/* System */}
                    <div className="bg-white rounded-2xl p-5">
                      <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2"><Target className="w-5 h-5 text-kb-orange-dark" />{t('ระบบที่แนะนำ', 'Recommended system')}</h4>
                      <p className="font-heading text-3xl font-bold text-kb-dark">On-Grid {results.size} kW{!results.price && t(' ขึ้นไป', ' or more')}</p>
                      <dl className="mt-3 divide-y divide-gray-100">
                        {results.roof && row(t('จำนวนแผง', 'Panels'), t(`${results.roof.panels} แผง`, `${results.roof.panels} panels`))}
                        {results.roof && row(t('พื้นที่หลังคา', 'Roof area'), t(`${results.roof.area} ตร.ม.`, `${results.roof.area} m²`))}
                        {row(t('ผลิตไฟได้ประมาณ', 'Produces about'), t(`${baht(results.produced)} หน่วย/เดือน`, `${baht(results.produced)} kWh/month`))}
                      </dl>
                    </div>

                    {/* Price */}
                    <div className="bg-white rounded-2xl p-5">
                      <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2"><DollarSign className="w-5 h-5 text-kb-orange-dark" />{t('ราคาเริ่มต้น', 'Starting price')}</h4>
                      {results.price ? (
                        <>
                          <p className="font-heading text-3xl font-bold text-kb-dark">{baht(results.price)} <span className="text-lg">{t('บาท', 'THB')}</span></p>
                          <p className="mt-3 text-gray-700 leading-relaxed">
                            {t('ราคาเดียวกับแพ็กเกจ On-Grid รวมติดตั้งและรับประกัน', 'The same price as our on-grid package, installation and warranty included.')}
                            {results.phase !== '1' && t(' ราคานี้สำหรับไฟ 1 เฟส บ้านไฟ 3 เฟสให้ครูบอลเสนอราคา', ' This is for single-phase homes. For three-phase, ask Kru Ball for a quote.')}
                          </p>
                          <a href="#packages" className="inline-block mt-2 py-2 font-semibold text-kb-dark underline decoration-kb-orange decoration-2 underline-offset-4">{t('ดูแพ็กเกจทั้งหมด', 'See all packages')}</a>
                        </>
                      ) : (
                        <>
                          <p className="font-heading text-2xl font-bold text-kb-dark">{t('เสนอราคาตามหน้างาน', 'Quoted for your site')}</p>
                          <p className="mt-3 text-gray-700 leading-relaxed">{t('ค่าไฟเกิน 6,000 บาท ต้องออกแบบตามการใช้ไฟจริง ส่งบิลค่าไฟให้ครูบอลประเมินได้ฟรี', 'Bills over 6,000 THB need a design based on your real usage. Send your bill to Kru Ball for a free estimate.')}</p>
                        </>
                      )}
                    </div>

                    {/* Savings */}
                    <div className="md:col-span-2 bg-kb-orange rounded-2xl p-5 text-kb-dark">
                      <h4 className="font-bold mb-3 flex items-center gap-2"><TrendingUp className="w-5 h-5" />{t('ประหยัดได้ประมาณ', 'Estimated savings')}</h4>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        <div><p>{t('ต่อเดือน', 'Per month')}</p><p className="font-heading text-2xl font-bold">฿{baht(results.monthly)}</p></div>
                        <div><p>{t('ต่อปี', 'Per year')}</p><p className="font-heading text-2xl font-bold">฿{baht(results.annual)}</p></div>
                        <div><p>{t('ลดค่าไฟ', 'Bill reduction')}</p><p className="font-heading text-2xl font-bold">{results.billReduction}%</p></div>
                        {results.price && <div><p>{t('คืนทุน', 'Payback')}</p><p className="font-heading text-2xl font-bold">{paybackText}</p></div>}
                      </div>
                      <p className="mt-4 leading-relaxed">{t(`คิดเฉพาะไฟที่ใช้ตอนกลางวัน คุณใช้ไฟที่ผลิตได้ราว ${results.selfUsedPercent}% ยิ่งใช้กลางวันมาก ยิ่งคืนทุนเร็ว`, `Counts only power used by day. You would use about ${results.selfUsedPercent}% of what the panels make. The more you use by day, the faster it pays back.`)}</p>
                    </div>

                    {/* Mostly night use: a battery may fit better */}
                    {results.selfUsedPercent < 60 && (
                      <div className="md:col-span-2 bg-kb-peach rounded-2xl p-5 text-kb-dark">
                        <h4 className="font-bold mb-1">{t('ใช้ไฟกลางคืนเยอะ ลองดูระบบ Hybrid', 'Mostly night use? Consider a hybrid system')}</h4>
                        <p className="leading-relaxed">{t(`มีแบตเตอรี่เก็บไฟไว้ใช้ตอนค่ำและตอนไฟดับ เริ่มต้น ${baht(prices.hybrid[5])} บาท`, `A battery stores power for the evening and for outages, from ${baht(prices.hybrid[5])} THB.`)}</p>
                      </div>
                    )}

                    {/* Environmental */}
                    <div className="md:col-span-2 bg-green-50 rounded-2xl p-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h4 className="font-bold text-green-800 flex items-center gap-2 self-center"><Leaf className="w-5 h-5" />{t('ลด CO₂ ได้ปีละประมาณ', 'CO₂ avoided per year, about')}</h4>
                      <p className="text-xl font-bold text-green-800">{baht(results.co2)} {t('กก.', 'kg')}</p>
                    </div>
                  </div>
                )}

                {activeTab === 'charts' && (
                  <div className="bg-white rounded-2xl p-6">
                    <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <Zap className="w-5 h-5 text-kb-orange-dark" />
                      {t('ค่าไฟต่อเดือน ก่อนและหลังติดตั้ง (บาท)', 'Monthly bill before and after (THB)')}
                    </h4>
                    <div className="h-72">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={[{ name: t('ตอนนี้', 'Now'), bill: results.bill }, { name: t('หลังติดตั้ง', 'With solar'), bill: results.bill - results.monthly, saved: results.monthly }]} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                          <CartesianGrid vertical={false} stroke="#E5E7EB" />
                          <XAxis dataKey="name" tick={{ fontSize: 14 }} />
                          <YAxis tick={{ fontSize: 12 }} tickFormatter={baht} />
                          <Tooltip formatter={(value) => [`฿${baht(value)}`]} />
                          <Legend />
                          <Bar dataKey="bill" stackId="a" name={t('ค่าไฟที่จ่าย', 'You pay')} fill="#0F1B2D" maxBarSize={96} />
                          <Bar dataKey="saved" stackId="a" name={t('ประหยัดได้', 'You save')} fill="#F97316" maxBarSize={96} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}

                {activeTab === 'projection' && results.price && (
                  <div className="space-y-6">
                    {/* 25 Year Cash Flow */}
                    <div className="bg-white rounded-2xl p-6">
                      <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-kb-orange-dark" />
                        {t('กระแสเงินสดสะสม 25 ปี', 'Cumulative cash flow over 25 years')}
                      </h4>
                      <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={results.yearly.map((d) => ({ ...d, year: t(`ปี ${d.year}`, `Year ${d.year}`) }))} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                            <defs>
                              <linearGradient id="colorCumulative" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#F97316" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#F97316" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                            <XAxis dataKey="year" tick={{ fontSize: 10 }} interval={4} />
                            <YAxis tick={{ fontSize: 10 }} tickFormatter={baht} width={70} />
                            <Tooltip formatter={(value) => [`฿${value.toLocaleString()}`]} labelFormatter={(label) => label} />
                            <Area type="monotone" dataKey="cumulative" name={t('เงินสดสะสม', 'Cumulative cash')} stroke="#F97316" strokeWidth={2} fillOpacity={1} fill="url(#colorCumulative)" />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="mt-4 grid sm:grid-cols-3 gap-3 text-center">
                        <div className="bg-gray-50 rounded-xl p-3">
                          <p className="text-sm text-gray-600">{t('จุดคุ้มทุน', 'Break-even')}</p>
                          <p className="text-lg font-bold text-kb-accent">{paybackText}</p>
                        </div>
                        <div className="bg-gray-50 rounded-xl p-3">
                          <p className="text-sm text-gray-600">{t('กำไรครบ 25 ปี', 'Profit after 25 years')}</p>
                          <p className={`text-lg font-bold ${results.net >= 0 ? 'text-green-600' : 'text-red-500'}`}>฿{baht(results.net)}</p>
                        </div>
                        <div className="bg-gray-50 rounded-xl p-3">
                          <p className="text-sm text-gray-600">{t('ประหยัดรวม', 'Total savings')}</p>
                          <p className="text-lg font-bold text-kb-accent">฿{baht(results.total)}</p>
                        </div>
                      </div>
                    </div>

                    {/* Yearly Savings Table */}
                    <div className="bg-white rounded-2xl p-6">
                      <h4 className="font-bold text-gray-900 mb-4">{t('รายละเอียดรายปี (10 ปีแรก)', 'Year-by-year details (first 10 years)')}</h4>
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="border-b border-gray-200">
                              <th className="py-2 px-3 text-left text-gray-500 font-medium">{t('ปี', 'Year')}</th>
                              <th className="py-2 px-3 text-right text-gray-500 font-medium">{t('ผลิตได้ (kWh)', 'Generated (kWh)')}</th>
                              <th className="py-2 px-3 text-right text-gray-500 font-medium">{t('ประหยัด (฿)', 'Savings (฿)')}</th>
                              <th className="py-2 px-3 text-right text-gray-500 font-medium">{t('สะสม (฿)', 'Cumulative (฿)')}</th>
                            </tr>
                          </thead>
                          <tbody>
                            {results.yearly.slice(1, 11).map((row) => (
                              <tr key={row.year} className="border-b border-gray-100">
                                <td className="py-2 px-3 font-medium">{row.year}</td>
                                <td className="py-2 px-3 text-right">{row.production.toLocaleString()}</td>
                                <td className="py-2 px-3 text-right text-green-600">+{row.savings.toLocaleString()}</td>
                                <td className={`py-2 px-3 text-right font-medium ${row.cumulative >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                                  {row.cumulative.toLocaleString()}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* CTA */}
                <a href="#quote-form" onClick={() => sendToQuote(quoteFromCalculator(results))} className="btn-kb w-full py-4">
                  {t('ขอใบเสนอราคาจากผลนี้', 'Get a quote for this result')}
                  <ArrowRight className="w-5 h-5" />
                </a>
                <a href={lineUrl(lineMessage)} onClick={() => { if (!canPrefillLine()) navigator.clipboard?.writeText(lineMessage).catch(() => {}); }} target="_blank" rel="noopener noreferrer" className="btn-kb-ghost w-full py-4">
                  <MessageCircle className="w-5 h-5" />
                  {t('ส่งผลให้ครูบอลทาง LINE', 'Send this result on LINE')}
                </a>
                {!canPrefillLine() && <p className="text-center text-gray-700">{t('กดแล้วเราคัดลอกผลให้ เปิดแชตแล้ววางได้เลย', 'We copy the result when you press. Paste it in the chat.')}</p>}

                <div className="flex items-start gap-2 text-gray-600 text-sm bg-white/50 p-3 rounded-lg">
                  <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <p>{t('* ประมาณเบื้องต้น คิดค่าไฟหน่วยละ 3.88 บาทคงที่ แผงผลิตเดือนละ 120 หน่วยต่อ 1 kW และลดลงปีละ 0.5% ยังไม่รวมค่าดูแลหรือเปลี่ยนอุปกรณ์ ราคาจริงขึ้นกับหน้างาน', '* An early estimate: 3.88 THB per kWh held flat, 120 kWh a month per kW, output falling 0.5% a year. Upkeep and replacement parts are not included. The final price depends on the site.')}</p>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Toast Notification */}
        {showToast.show && (
          <motion.div 
            className="fixed top-4 right-4 z-50 max-w-sm"
            initial={{ opacity: 0, x: 100, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.8 }}
          >
            <div className={`rounded-2xl p-4 shadow-2xl border-l-4 ${
              showToast.type === 'success' 
                ? 'bg-green-50 border-green-500 text-green-800' 
                : 'bg-red-50 border-red-500 text-red-800'
            }`}>
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  showToast.type === 'success' ? 'bg-green-500' : 'bg-red-500'
                }`}>
                  {showToast.type === 'success' ? (
                    <CheckCircle className="w-5 h-5 text-white" />
                  ) : (
                    <Info className="w-5 h-5 text-white" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-sm">{t(showToast.message)}</p>
                </div>
                <button 
                  onClick={() => setShowToast({ show: false, message: '', type: 'success' })}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Error Modal - Keep for detailed errors */}
        {showErrorModal && (
          <motion.div 
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowErrorModal(false)}
          >
            <motion.div 
              className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Info className="w-8 h-8 text-red-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{t('ข้อมูลไม่ครบถ้วน', 'Incomplete information')}</h3>
                <p className="text-gray-600 mb-6">{t('กรุณาตรวจสอบและแก้ไขข้อมูลที่มีปัญหา', 'Please review and correct the fields below')}</p>
                
                <div className="space-y-2 text-left mb-6">
                  {Object.entries(errors).map(([field, error]) => (
                    <div key={field} className="flex items-start gap-2 text-sm">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-red-600">{t(error)}</span>
                    </div>
                  ))}
                </div>
                
                <button
                  onClick={() => setShowErrorModal(false)}
                  className="btn-kb w-full"
                >
                  {t('เข้าใจแล้ว', 'Got it')}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #F97316;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(249, 115, 22, 0.4);
        }
        
        .slider::-moz-range-thumb {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #F97316;
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 8px rgba(249, 115, 22, 0.4);
        }
      `}</style>
    </section>
  );
};

export default Calculator;
