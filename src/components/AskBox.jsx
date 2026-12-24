import React, { useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { useLang } from '../i18n';
import { baht, prices } from '../data/prices';

// Bill ranges and sizes follow the FAQ; prices are the On-Grid starting prices.
const BILLS = [
  { bill: { th: 'ไม่ถึง 2,500', en: 'Under 2,500' }, size: '3kW', price: baht(prices.ongrid[3]) },
  { bill: { th: '2,500-4,000', en: '2,500-4,000' }, size: '5kW', price: baht(prices.ongrid[5]) },
  { bill: { th: '4,000-6,000', en: '4,000-6,000' }, size: '8kW', price: baht(prices.ongrid[8]) },
  { bill: { th: 'มากกว่า 6,000', en: 'Over 6,000' } },
];

// Only the LINE phone app can open a chat with the message already typed; computers get the add-friend page.
const lineUrl = (text) => (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
  ? `https://line.me/R/oaMessage/%40kbsolar/?${encodeURIComponent(text)}`
  : 'https://line.me/R/ti/p/@kbsolar');

/** Pick a bill, see a likely size and price, then ask on LINE, by phone or through the form. `about` names the page. */
const AskBox = ({ about, className = '' }) => {
  const { t } = useLang();
  const [picked, setPicked] = useState(null);
  const message = [
    t('สนใจติดตั้งโซลาร์เซลล์', 'I am interested in a solar system.'),
    picked && t(`ค่าไฟเดือนละ ${picked.bill.th} บาท`, `Monthly electricity bill: ${picked.bill.en} THB`),
    t(`ดูจากหน้า: ${about}`, `From the page: ${about}`),
  ].filter(Boolean).join('\n');

  return (
    <section className={`bg-kb-peach text-kb-dark rounded-2xl p-6 sm:p-10 ${className}`}>
      <h2 className="text-2xl lg:text-3xl font-bold !leading-[1.35]">{t('ค่าไฟบ้านคุณเดือนละเท่าไหร่', 'How much is your monthly electricity bill?')}</h2>
      <div role="group" aria-label={t('ค่าไฟต่อเดือน (บาท)', 'Monthly bill (THB)')} className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
        {BILLS.map((b) => (
          <button
            key={b.bill.en}
            type="button"
            aria-pressed={picked === b}
            onClick={() => setPicked(b)}
            className={`min-h-[3rem] rounded-xl px-2 py-2 font-semibold whitespace-nowrap transition-colors ${picked === b ? 'bg-kb-orange text-kb-dark' : 'bg-white text-kb-dark hover:bg-orange-100'}`}
          >
            {t(b.bill)}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-6 min-h-[3.5rem] text-lg text-gray-700 leading-relaxed">
        {!picked && t('เลือกช่วงค่าไฟ (บาท) แล้วดูขนาดกับราคาเริ่มต้นได้ทันที', 'Pick a range (THB) to see a likely size and starting price.')}
        {picked?.size && t(`น่าจะเหมาะกับระบบ On-Grid ${picked.size} ราคาเริ่มต้น ${picked.price} บาท ส่งรูปบิลค่าไฟมาให้ครูบอลดูขนาดที่แน่นอนได้`, `An on-grid ${picked.size} system is a likely fit, from ${picked.price} THB. Send Kru Ball a photo of your bill to confirm the size.`)}
        {picked && !picked.size && t('น่าจะต้องใช้ระบบ 8-10kW ขึ้นไป ส่งรูปบิลค่าไฟมาให้ครูบอลออกแบบและเสนอราคาให้', 'You will likely need 8-10kW or more. Send Kru Ball a photo of your bill for a design and a quote.')}
      </p>
      <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap gap-3">
        <a href={lineUrl(message)} target="_blank" rel="noopener noreferrer" className="btn-kb"><MessageCircle className="w-5 h-5" />{t('ส่งให้ครูบอลทาง LINE', 'Send to Kru Ball on LINE')}</a>
        <a href="tel:0872500566" className="btn-kb-ghost"><Phone className="w-5 h-5" />{t('โทร 087-250-0566', 'Call 087-250-0566')}</a>
      </div>
      <p className="mt-5 text-gray-700">
        {t('ไม่สะดวกตอนนี้ ', 'Not a good time? ')}
        <a href="/#contact" onClick={() => sessionStorage.setItem('contactMessage', message)} className="inline-block py-2 font-semibold text-kb-dark underline decoration-kb-orange decoration-2 underline-offset-4">{t('ฝากเบอร์ให้เราโทรกลับ', 'Leave your number and we will call back')}</a>
      </p>
    </section>
  );
};

export default AskBox;
