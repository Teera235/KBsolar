import { baht, prices, sizeForBill } from './data/prices';

// The pickers of the quote form. AskBox and the calculator hand their answers to the form with sendToQuote().
// Bill ranges follow sizeForBill(); prices are the On-Grid starting prices.
export const BILLS = [
  { id: 'to2500', kw: 3, label: { th: 'ไม่ถึง 2,500', en: 'Under 2,500' }, size: '3kW', price: baht(prices.ongrid[3]) },
  { id: 'to4000', kw: 5, label: { th: '2,500-4,000', en: '2,500-4,000' }, size: '5kW', price: baht(prices.ongrid[5]) },
  { id: 'to6000', kw: 8, label: { th: '4,000-6,000', en: '4,000-6,000' }, size: '8kW', price: baht(prices.ongrid[8]) },
  { id: 'over6000', kw: null, label: { th: 'มากกว่า 6,000', en: 'Over 6,000' } },
];
// Same ids as the calculator's building types
export const BUILDINGS = [
  { id: 'residential', label: { th: 'บ้านพักอาศัย', en: 'Home' } },
  { id: 'commercial', label: { th: 'ร้านค้า / สำนักงาน', en: 'Shop / office' } },
  { id: 'industrial', label: { th: 'โรงงาน', en: 'Factory' } },
  { id: 'agricultural', label: { th: 'สวน / ฟาร์ม', en: 'Farm' } },
];
export const USAGE = [
  { id: 'day', label: { th: 'กลางวัน', en: 'Daytime' } },
  { id: 'night', label: { th: 'กลางคืน', en: 'Night' } },
  { id: 'both', label: { th: 'พอๆ กัน', en: 'About equal' } },
];
export const PHASES = [
  { id: '1', label: { th: '1 เฟส', en: '1-phase' } },
  { id: '3', label: { th: '3 เฟส', en: '3-phase' } },
  { id: 'unknown', label: { th: 'ไม่แน่ใจ', en: 'Not sure' } },
];

export const emptyQuote = { bill: '', building: '', usage: '', phase: '', province: '', package: '', calc: null, about: '' };

/** Turns a calculator result into form answers, keeping its exact figures in `calc`. */
export const quoteFromCalculator = ({ bill, building, dayPercent, phase, size, monthly }) => ({
  bill: BILLS.find((b) => b.kw === sizeForBill(bill)).id,
  building,
  usage: dayPercent >= 60 ? 'day' : dayPercent <= 40 ? 'night' : 'both',
  phase,
  calc: { bill, dayPercent, size, monthly },
});

const KEY = 'quote';

/** Hands answers to the form: straight away when it is on this page, otherwise when the home page opens. */
export function sendToQuote(answers) {
  try { sessionStorage.setItem(KEY, JSON.stringify(answers)); } catch (e) {}
  window.dispatchEvent(new Event('quote'));
}

export function takeQuote() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY));
    sessionStorage.removeItem(KEY);
    return saved;
  } catch (e) {
    return null;
  }
}

/** The answers as text lines, for the email, the lead sheet and LINE. */
export function quoteText(q, t) {
  const label = (list, id) => { const o = list.find((x) => x.id === id); return o && t(o.label); };
  const bill = BILLS.find((b) => b.id === q.bill);
  return [
    q.package && `${t('แพ็คเกจที่เลือก', 'Package')}: ${q.package}`,
    bill && `${t('ค่าไฟต่อเดือน', 'Monthly bill')}: ${q.calc ? baht(q.calc.bill) : t(bill.label)} ${t('บาท', 'THB')}`,
    q.building && `${t('สถานที่', 'Building')}: ${label(BUILDINGS, q.building)}`,
    q.usage && `${t('ใช้ไฟมากช่วง', 'Uses most power')}: ${label(USAGE, q.usage)}${q.calc ? ` (${t('กลางวัน', 'daytime')} ${q.calc.dayPercent}%)` : ''}`,
    q.phase && `${t('ระบบไฟ', 'Supply')}: ${label(PHASES, q.phase)}`,
    q.province && `${t('จังหวัด', 'Province')}: ${q.province}`,
    q.calc
      ? `${t('ผลจากหน้าคำนวณ', 'Calculator result')}: ${q.calc.size}kW ${t('ประหยัดประมาณเดือนละ', 'saves about')} ${baht(q.calc.monthly)} ${t('บาท', 'THB a month')}`
      : bill && !q.package && `${t('ขนาดที่น่าจะเหมาะ (ดูจากค่าไฟ)', 'Likely size (from the bill)')}: ${bill.size || t('8-10kW ขึ้นไป', '8-10kW or more')}`,
    q.about && `${t('มาจากหน้า', 'From the page')}: ${q.about}`,
  ].filter(Boolean).join('\n');
}
