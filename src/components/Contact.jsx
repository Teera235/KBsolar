import { useState, useEffect, useRef } from 'react';
import { Phone, MessageCircle, Youtube, MapPin, Send, CheckCircle, Loader2, Package } from 'lucide-react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { track } from '../track';
import { backupLead } from '../leads';
import { useLang } from '../i18n';
import { canPrefillLine, lineUrl } from '../line';
import { SectionHeading } from './ui';

// EmailJS Configuration
const EMAILJS_SERVICE_ID = 'service_wq7tzqn';
const EMAILJS_TEMPLATE_ID = 'template_ogtjk99';
const EMAILJS_PUBLIC_KEY = 'y2FtE_VnYEDX04vbG';

// Prefill text for the message box when a package is picked (visitor-editable, so shown in the visitor's language)
const buildPackageMessage = (packageData, tr) => {
  let messageText = `${tr('สนใจแพ็คเกจ:', 'Interested in package:')} ${packageData.name}\n\n`;
  if (packageData.specs) {
    const sp = packageData.specs;
    messageText += `${tr('รายละเอียด:', 'Details:')}\n`;
    messageText += `- ${tr('ประหยัด/เดือน:', 'Savings/month:')} ฿${sp.saving}\n`;
    messageText += `- ${tr('แผงโซลาร์:', 'Solar panels:')} ${sp.panels}\n`;
    messageText += `- ${tr('พื้นที่ติดตั้ง:', 'Installation area:')} ${sp.area}\n`;
    messageText += `- ${tr('ผลิตไฟได้:', 'Generation:')} ${sp.production}\n`;
    messageText += `- ${tr('คืนทุน:', 'Payback:')} ${sp.payback}\n`;
    if (sp.backup) {
      messageText += `- ${tr('สำรองไฟได้:', 'Backup power:')} ${sp.backup}\n`;
    }
    messageText += `\n`;
  }
  return messageText;
};

const Contact = () => {
  const { t, lang } = useLang();
  // The package-prefill effect runs once; read the current language through a ref
  const tRef = useRef(t);
  tRef.current = t;
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
    selectedPackage: null
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  // Listen for package selection event
  useEffect(() => {
    // Check sessionStorage on mount
    const savedPackage = sessionStorage.getItem('selectedPackage');
    if (savedPackage) {
      try {
        const packageData = JSON.parse(savedPackage);
        const messageText = buildPackageMessage(packageData, tRef.current);
        setFormData(prev => ({
          ...prev,
          selectedPackage: packageData,
          message: messageText
        }));
        // Clear after reading
        sessionStorage.removeItem('selectedPackage');
      } catch (e) {
        console.error('Error parsing package data:', e);
      }
    }

    // A message carried over from the box at the end of an article
    const carried = sessionStorage.getItem('contactMessage');
    if (carried) {
      setFormData(prev => ({ ...prev, message: carried }));
      sessionStorage.removeItem('contactMessage');
    }

    // Listen for custom event
    const handlePackageSelected = (event) => {
      const packageData = event.detail;
      const messageText = buildPackageMessage(packageData, tRef.current);
      setFormData(prev => ({
        ...prev,
        selectedPackage: packageData,
        message: messageText
      }));
    };

    window.addEventListener('packageSelected', handlePackageSelected);
    return () => window.removeEventListener('packageSelected', handlePackageSelected);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(false);

    const message = formData.selectedPackage
      ? `แพ็คเกจที่เลือก: ${formData.selectedPackage.name}\n\n${formData.message}`
      : formData.message;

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
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', phone: '', email: '', message: '', selectedPackage: null });
      }, 5000);
    } else {
      setError(true);
    }
    setLoading(false);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // If the email service is down, the same message can go to the shop's LINE account
  const lineMessage = [
    `${t('ชื่อ', 'Name')}: ${formData.name}`,
    `${t('โทร', 'Phone')}: ${formData.phone}`,
    formData.email && `${t('อีเมล', 'Email')}: ${formData.email}`,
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

          {/* Contact Form */}
          <div>
            <div className="rounded-2xl bg-kb-light p-6 sm:p-8 lg:p-10">
              <h3 className="text-2xl sm:text-3xl font-bold text-kb-dark mb-6 sm:mb-8">{t('ขอรับการประเมินระบบโซลาร์', 'Request Solar Assessment')}</h3>
              
              {/* Selected Package Display */}
              {formData.selectedPackage && (
                <motion.div 
                  className="mb-4 p-4 bg-gradient-to-r from-kb-orange/10 to-amber-500/10 border-l-4 border-kb-orange rounded-lg"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-kb-orange rounded-lg flex items-center justify-center flex-shrink-0">
                      <Package className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-kb-dark mb-1">{t('คุณได้เลือกแพ็คเกจ:', 'You selected the package:')}</p>
                      <p className="text-lg font-bold text-kb-orange mb-2">{formData.selectedPackage.name}</p>
                      <p className="text-sm text-gray-600">{t('ทีมงานจะติดต่อกลับเพื่อให้คำปรึกษาและประเมินราคาฟรี', 'Our team will contact you for a free consultation and quote.')}</p>
                    </div>
                  </div>
                </motion.div>
              )}
              
              {submitted ? (
                <motion.div 
                  className="flex flex-col items-center justify-center py-12"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                >
                  <motion.div 
                    className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 0.5 }}
                  >
                    <CheckCircle className="w-8 h-8 text-green-500" />
                  </motion.div>
                  <p className="text-kb-dark font-semibold text-lg">{t('ส่งข้อความสำเร็จ!', 'Message sent!')}</p>
                  <p className="text-kb-gray">{t('เราจะติดต่อกลับโดยเร็วที่สุด', 'We will get back to you as soon as possible.')}</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Hidden from people; bots that fill it in are ignored by the lead sheet */}
                  <input type="text" name="kb_trap" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                  <motion.div
                  >
                    <label htmlFor="contact-name" className="block text-base font-medium text-kb-dark mb-1">{t('ชื่อ-นามสกุล', 'Full name')}</label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:border-kb-orange focus:ring-2 focus:ring-kb-orange/40 outline-none transition"
                      placeholder={t('กรุณากรอกชื่อ', 'Enter your name')}
                    />
                  </motion.div>
                  <motion.div
                  >
                    <label htmlFor="contact-phone" className="block text-base font-medium text-kb-dark mb-1">{t('เบอร์โทรศัพท์', 'Phone number')}</label>
                    <input
                      type="tel"
                      id="contact-phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:border-kb-orange focus:ring-2 focus:ring-kb-orange/40 outline-none transition"
                      placeholder="08X-XXX-XXXX"
                    />
                  </motion.div>
                  <motion.div
                  >
                    <label htmlFor="contact-email" className="block text-base font-medium text-kb-dark mb-1">{t('อีเมล (ไม่บังคับ)', 'Email (optional)')}</label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:border-kb-orange focus:ring-2 focus:ring-kb-orange/40 outline-none transition"
                      placeholder="email@example.com"
                    />
                  </motion.div>
                  <motion.div
                  >
                    <label htmlFor="contact-message" className="block text-base font-medium text-kb-dark mb-1">{t('ข้อความ', 'Message')}</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:border-kb-orange focus:ring-2 focus:ring-kb-orange/40 outline-none transition resize-none"
                      placeholder={t('สนใจติดตั้งระบบโซลาร์เซลล์ / ต้องการคำปรึกษา...', 'Interested in a solar system / need advice...')}
                    />
                  </motion.div>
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
                        {t('ส่งข้อความ', 'Send Message')}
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
