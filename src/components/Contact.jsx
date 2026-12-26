import { useState, useEffect, useRef } from 'react';
import { Phone, MessageCircle, Youtube, MapPin, Send, CheckCircle, Loader2, X, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { track } from '../track';
import { backupLead } from '../leads';
import { allProvinces } from '../data/places';
import { baht } from '../data/prices';
import { BILLS, BUILDINGS, PHASES, USAGE, emptyQuote, quoteText, takeQuote } from '../quote';
import { useLang } from '../i18n';
import { canPrefillLine, lineUrl } from '../line';
import { SectionHeading } from './ui';

// EmailJS Configuration
const EMAILJS_SERVICE_ID = 'service_wq7tzqn';
const EMAILJS_TEMPLATE_ID = 'template_ogtjk99';
const EMAILJS_PUBLIC_KEY = 'y2FtE_VnYEDX04vbG';

const inputClass = 'w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:border-kb-orange focus:ring-2 focus:ring-kb-orange/40 outline-none transition';
const labelClass = 'block text-base font-medium text-kb-dark mb-1.5';

// One question answered by a tap; tapping the picked answer again clears it
const Picker = ({ label, options, value, onPick, columns }) => {
  const { t } = useLang();
  return (
    <div role="group" aria-label={label}>
      <p className={labelClass}>{label}</p>
      <div className={`grid gap-2 ${columns}`}>
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={value === o.id}
            onClick={() => onPick(value === o.id ? '' : o.id)}
            className={`min-h-[3rem] rounded-lg border px-2 py-2 text-base font-medium text-kb-dark transition-colors ${value === o.id ? 'bg-kb-orange border-kb-orange' : 'bg-white border-gray-300 hover:border-kb-orange'}`}
          >
            {t(o.label)}
          </button>
        ))}
      </div>
    </div>
  );
};

// quoteText() takes a translate function; this one always answers in Thai
const thai = (th) => th.th ?? th;

const emptyPerson = { name: '', phone: '', email: '', message: '' };

const Contact = () => {
  const { t, lang } = useLang();
  const [formData, setFormData] = useState(emptyPerson);
  const [quote, setQuote] = useState(emptyQuote);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [phoneError, setPhoneError] = useState(false);
  const cardRef = useRef(null);

  // Answers handed over by a package, the calculator or the box at the end of an article
  useEffect(() => {
    const receive = () => {
      const answers = takeQuote();
      if (!answers) return;
      // A new calculator result or package replaces the old one; other answers stay
      setQuote((prev) => ({ ...prev, ...answers }));
      setSubmitted(false);
    };
    receive();
    window.addEventListener('quote', receive);
    return () => window.removeEventListener('quote', receive);
  }, []);

  // The calculator's figures no longer hold once its answers are changed here
  const pick = (key) => (value) => setQuote((prev) => ({ ...prev, [key]: value, calc: key === 'bill' || key === 'usage' ? null : prev.calc }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Thai numbers have 9 or 10 digits; a mistyped one means we could never call back
    if (formData.phone.replace(/\D/g, '').length < 9) {
      setPhoneError(true);
      document.getElementById('contact-phone').focus();
      return;
    }
    setLoading(true);
    setError(false);

    // Always Thai: Kru Ball reads it
    const message = [quoteText(quote, thai), formData.message].filter(Boolean).join('\n\n');

    let emailOk = false;
    try {
      // Give up after 10 seconds so a stuck email service cannot hold back the second copy
      await Promise.race([
        emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            from_name: formData.name,
            from_phone: formData.phone,
            from_email: formData.email || 'ไม่ได้ระบุ',
            message,
          },
          EMAILJS_PUBLIC_KEY
        ),
        new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 10000)),
      ]);
      emailOk = true;
    } catch (err) {
      console.error('EmailJS Error:', err);
    }

    const backup = backupLead({
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      message,
      page: window.location.href,
      trap: e.target.elements.kb_trap.value,
      emailOk,
    });

    // The enquiry arrived if either copy did; only wait for the second when the email failed
    if (emailOk || await backup) {
      track('generate_lead', { method: 'form' });
      setSubmitted(true);
      cardRef.current?.scrollIntoView({ block: 'start' });
    } else {
      setError(true);
    }
    setLoading(false);
  };

  const startAgain = () => {
    setFormData(emptyPerson);
    setQuote(emptyQuote);
    setSubmitted(false);
  };

  const handleChange = (e) => {
    if (e.target.name === 'phone') setPhoneError(false);
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // If the email service is down, the same message can go to the shop's LINE account
  const lineMessage = [
    `${t('ชื่อ', 'Name')}: ${formData.name}`,
    `${t('โทร', 'Phone')}: ${formData.phone}`,
    formData.email && `${t('อีเมล', 'Email')}: ${formData.email}`,
    quoteText(quote, t),
    formData.message,
  ].filter(Boolean).join('\n');

  const contactInfo = [
    {
      icon: Phone,
      label: t('โทรศัพท์', 'Phone'),
      value: '087-250-0566',
      href: 'tel:0872500566'
    },
    {
      icon: MessageCircle,
      label: 'LINE',
      value: '@KBSOLAR',
      href: 'https://line.me/R/ti/p/@kbsolar'
    },
    {
      icon: Youtube,
      label: 'YouTube',
      value: 'iamteacher7803',
      href: 'https://www.youtube.com/@iamteacher7803'
    },
    {
      icon: MapPin,
      label: t('ที่อยู่', 'Address'),
      isAddress: true,
      value: t('555/270 หมู่ 3 ต.หนองจะบก อ.เมือง จ.นครราชสีมา\u00A030000', '555/270 Moo 3, Nong Chabok, Mueang, Nakhon Ratchasima\u00A030000'),
      href: 'https://maps.google.com/?q=14.863002790983064,102.0466041207901'
    }
  ];

  return (
    <section id="contact" className="py-14 md:py-20 lg:py-28 bg-white mobile-full-width bg-section-mobile">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mobile-container-fix">
        <SectionHeading
          title={t('ติดต่อเรา', 'Get in Touch')}
          subtitle={t('สนใจติดตั้งระบบโซลาร์เซลล์หรือต้องการคำปรึกษา ติดต่อเราได้เลย', 'Interested in a solar system or need advice? Get in touch with us.')}
        />

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12">
          {/* Contact Info & Map */}
          <div>
            <div>
              <div className="mb-8 border-t border-gray-300">
                {contactInfo.map((item) => (
                  <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-5 py-5 border-b border-gray-300">
                    <item.icon className="w-6 h-6 mt-0.5 text-kb-orange-dark flex-shrink-0" strokeWidth={1.75} />
                    <span className="min-w-0">
                      <span className="block text-gray-600 text-base">{item.label}</span>
                      <span className="block font-heading font-semibold text-lg lg:text-xl text-kb-dark leading-snug group-hover:text-kb-orange-dark transition-colors break-words">
                        {item.isAddress ? (
                          <>
                            {t('555/270 หมู่ 3 ต.หนองจะบก อ.เมือง', '555/270 Moo 3, Nong Chabok, Mueang,')}<br className="sm:hidden" />
                            {t(' จ.นครราชสีมา', ' Nakhon Ratchasima')}{'\u00A0'}30000
                          </>
                        ) : (
                          item.value
                        )}
                      </span>
                    </span>
                  </a>
                ))}
              </div>

              {/* Impersonation warning, from Kru Ball's pinned Facebook post (8 April 2026) */}
              <div className="rounded-2xl bg-orange-50 p-5 sm:p-6 mb-6 sm:mb-8">
                <p className="font-bold text-kb-dark mb-1">{t('ระวังมิจฉาชีพแอบอ้างชื่อครูบอล', 'Beware of people impersonating Kru Ball')}</p>
                <p className="text-base text-gray-700 leading-relaxed">
                  {t('คุยรายละเอียดกับครูบอลโดยตรงก่อนตกลงทุกครั้ง และโอนเงินเข้าบัญชีชื่อ บริษัท เคบี โซล่าร์ เอ็นเนอร์จี้ จำกัด เท่านั้น', 'Always speak with Kru Ball directly before agreeing to anything, and only transfer money to the account named บริษัท เคบี โซล่าร์ เอ็นเนอร์จี้ จำกัด (KB Solar Energy Co., Ltd.).')}
                </p>
              </div>

              {/* Google Map - Mobile Responsive */}
              <motion.div 
                className="rounded-2xl overflow-hidden h-56 sm:h-64 lg:h-72"
              >
                <iframe
                  src={`https://maps.google.com/maps?q=14.863002790983064,102.0466041207901&hl=${lang}&z=18&t=k&output=embed&markers=14.863002790983064,102.0466041207901`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={t('ที่ตั้ง KB Solar Energy - 555/270 หมู่ 3 ต.หนองจะบก อ.เมือง จ.นครราชสีมา 30000', 'KB Solar Energy location - 555/270 Moo 3, Nong Chabok, Mueang, Nakhon Ratchasima 30000')}
                />
              </motion.div>
            </div>
          </div>

          {/* Quote form: first on a phone, on the right on a computer */}
          <div className="max-lg:order-first">
            <div id="quote-form" ref={cardRef} className="scroll-mt-24 rounded-2xl bg-kb-light p-5 sm:p-8 lg:p-10">
              {submitted ? (
                <div role="status" className="py-8 text-center">
                  <CheckCircle className="w-12 h-12 mx-auto text-green-600" strokeWidth={1.75} />
                  <h3 className="mt-4 text-2xl font-bold text-kb-dark">{t('ได้รับข้อมูลแล้ว', 'We have your request')}</h3>
                  <p className="mt-2 text-gray-700 text-lg leading-relaxed text-balance">{t('เราจะโทรกลับโดยเร็วที่สุดที่เบอร์', 'We will call you back as soon as possible on')} <strong className="whitespace-nowrap">{formData.phone}</strong></p>
                  <p className="mt-6 text-gray-700 leading-relaxed text-balance">{t('มีบิลค่าไฟอยู่ใกล้ตัว ถ่ายรูปส่งมาทาง LINE ช่วยให้เสนอราคาได้แม่นขึ้น', 'Have your electricity bill nearby? A photo on LINE helps us quote more accurately.')}</p>
                  <div className="mt-5 flex flex-col sm:flex-row justify-center gap-3">
                    <a href="https://line.me/R/ti/p/@kbsolar" target="_blank" rel="noopener noreferrer" className="btn-kb"><MessageCircle className="w-5 h-5" />{t('ส่งบิลทาง LINE', 'Send the bill on LINE')}</a>
                    <button type="button" onClick={startAgain} className="btn-kb-ghost">{t('กรอกใหม่อีกครั้ง', 'Send another request')}</button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-kb-dark">{t('ขอใบเสนอราคา', 'Get a quote')}</h3>
                    <p className="mt-1.5 text-gray-700 leading-relaxed">{t('กดเลือกเท่าที่รู้ ข้อไหนไม่รู้ข้ามได้', 'Tap what you know and skip the rest.')}</p>
                  </div>
                  {/* Hidden from people; bots that fill it in are ignored by the lead sheet */}
                  <input type="text" name="kb_trap" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

                  {quote.package && (
                    <div className="flex items-center gap-3 rounded-lg bg-kb-peach pl-4 pr-1 py-1">
                      <p className="flex-1 py-2 text-kb-dark">{t('แพ็คเกจที่เลือก', 'Selected package')} <strong className="block sm:inline">{quote.package}</strong></p>
                      <button type="button" onClick={() => setQuote({ ...quote, package: '' })} aria-label={t('เอาแพ็คเกจออก', 'Remove package')} className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-lg hover:bg-orange-100"><X className="w-5 h-5" /></button>
                    </div>
                  )}
                  {quote.calc && (
                    <p className="rounded-lg bg-kb-peach px-4 py-3 text-kb-dark leading-relaxed">
                      {t(`จากผลคำนวณ: ค่าไฟ ${baht(quote.calc.bill)} บาท ระบบ ${quote.calc.size}kW ประหยัดประมาณเดือนละ ${baht(quote.calc.monthly)} บาท`, `From the calculator: ${baht(quote.calc.bill)} THB bill, ${quote.calc.size}kW system, saves about ${baht(quote.calc.monthly)} THB a month`)}
                    </p>
                  )}

                  <Picker label={t('ค่าไฟต่อเดือน (บาท)', 'Monthly electricity bill (THB)')} options={BILLS} value={quote.bill} onPick={pick('bill')} columns="grid-cols-2" />
                  <Picker label={t('ติดตั้งที่ไหน', 'Where will it be installed?')} options={BUILDINGS} value={quote.building} onPick={pick('building')} columns="grid-cols-2" />
                  <Picker label={t('ใช้ไฟมากช่วงไหน', 'When do you use the most power?')} options={USAGE} value={quote.usage} onPick={pick('usage')} columns="grid-cols-3" />
                  <Picker label={t('ระบบไฟ', 'Electrical supply')} options={PHASES} value={quote.phase} onPick={pick('phase')} columns="grid-cols-3" />
                  <div>
                    <label htmlFor="contact-province" className={labelClass}>{t('จังหวัด', 'Province')}</label>
                    <div className="relative">
                      <select id="contact-province" value={quote.province} onChange={(e) => pick('province')(e.target.value)} className={`${inputClass} appearance-none pr-12`}>
                        <option value="">{t('เลือกจังหวัด', 'Choose a province')}</option>
                        {[...allProvinces].sort((a, b) => t(a).localeCompare(t(b), lang)).map((p) => <option key={p.th} value={p.th}>{t(p)}</option>)}
                      </select>
                      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 pointer-events-none" />
                    </div>
                  </div>

                  <div className="border-t border-gray-300 pt-5 grid sm:grid-cols-2 gap-5 sm:gap-4">
                    <div>
                      <label htmlFor="contact-name" className={labelClass}>{t('ชื่อ', 'Name')}</label>
                      <input type="text" id="contact-name" name="name" autoComplete="name" value={formData.name} onChange={handleChange} required className={inputClass} />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className={labelClass}>{t('เบอร์โทรศัพท์', 'Phone number')}</label>
                      <input type="tel" id="contact-phone" name="phone" autoComplete="tel" value={formData.phone} onChange={handleChange} required aria-invalid={phoneError} aria-describedby={phoneError ? 'contact-phone-error' : undefined} className={inputClass} />
                      {phoneError && <p id="contact-phone-error" role="alert" className="mt-1.5 text-red-700">{t('เบอร์ไม่ครบ กรอก 9-10 หลัก', 'Number too short: enter 9-10 digits')}</p>}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-email" className={labelClass}>{t('อีเมล (ไม่บังคับ)', 'Email (optional)')}</label>
                    <input type="email" id="contact-email" name="email" autoComplete="email" value={formData.email} onChange={handleChange} className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="contact-message" className={labelClass}>{t('อยากบอกอะไรเพิ่ม (ไม่บังคับ)', 'Anything else? (optional)')}</label>
                    <textarea id="contact-message" name="message" value={formData.message} onChange={handleChange} rows={3} className={`${inputClass} resize-none`} placeholder={t('เช่น มีรถ EV อยากสำรองไฟตอนไฟดับ', 'e.g. I have an EV, or want backup power')} />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className={`btn-kb w-full py-4 ${loading ? 'opacity-70 cursor-not-allowed hover:translate-y-0' : ''}`}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        {t('กำลังส่ง...', 'Sending...')}
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        {t('ขอใบเสนอราคา', 'Get my quote')}
                      </>
                    )}
                  </button>
                  {error && (
                    <div role="alert" className="rounded-lg border border-kb-orange bg-white p-5">
                      <p className="font-bold text-kb-dark">{t('ระบบส่งข้อความขัดข้อง ข้อความยังไม่ถึงเรา', 'The form is not working right now, so we have not received your message')}</p>
                      <p className="mt-1 text-base text-gray-700">{canPrefillLine()
                        ? t('ส่งทาง LINE แทนได้เลย เราใส่ข้อความที่คุณพิมพ์ไว้ให้แล้ว หรือโทรหาเรา', 'Send it on LINE instead (your message is already filled in), or call us.')
                        : t('กดส่งทาง LINE แล้ววางข้อความในแชตได้เลย เราคัดลอกให้ตอนกด หรือโทรหาเรา', 'Press Send on LINE and paste your message in the chat (we copy it when you press), or call us.')}</p>
                      <div className="mt-4 flex flex-col sm:flex-row gap-3">
                        <a href={lineUrl(lineMessage)} onClick={() => { if (!canPrefillLine()) navigator.clipboard?.writeText(lineMessage).catch(() => {}); }} target="_blank" rel="noopener noreferrer" className="btn-kb flex-1 whitespace-nowrap">
                          <MessageCircle className="w-5 h-5" />
                          {t('ส่งทาง LINE', 'Send on LINE')}
                        </a>
                        <a href="tel:0872500566" className="btn-kb-ghost flex-1 whitespace-nowrap">
                          <Phone className="w-5 h-5" />
                          087-250-0566
                        </a>
                      </div>
                    </div>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
