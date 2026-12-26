// The page for factories, hotels, shops and offices (/solar-factory-hotel-shop).
// scripts/prerender.js reads the title, description and questions too, for search engines.
import { projects } from './projects';

const job = (id) => projects.find((p) => p.id === id);
// Cards named by the kind of business instead of the equipment
const cards = [
  [9, { th: 'โรงแรม On-Grid 50kW', en: 'Hotel, 50kW on-grid' }],
  [71, { th: 'รีสอร์ท 25kW + สถานีชาร์จรถ', en: 'Resort, 25kW + EV station' }],
  [83, { th: 'บริษัทไอที 25kW + ที่ชาร์จรถ 4 คัน', en: 'IT company, 25kW + 4 EV chargers' }],
  [69, { th: 'ร้านเต้าหู้ 25kW + แบตเตอรี่ 54kWh', en: 'Tofu maker, 25kW + 54kWh battery' }],
  [38, { th: '7-Eleven Micro Inverter 39kW', en: '7-Eleven, 39kW micro inverters' }],
  [10, { th: 'สำนักงาน On-Grid 5kW', en: 'Office, 5kW on-grid' }],
].map(([id, title]) => ({ ...job(id), title }));

// Three real jobs. Sizes and savings come from the job itself.
const examples = [
  {
    job: job(6), image: '/media/work/5-05-2025-2.webp',
    h: { th: 'โรงงาน ลดไฟช่วงแพง', en: 'A factory avoiding peak rates' },
    p: { th: 'ชาร์จแบตเตอรี่ช่วงค่าไฟถูก แล้วดึงมาใช้ช่วงค่าไฟแพงที่แผงผลิตไม่พอ', en: 'Charges batteries when power is cheap, then uses them at peak rates when the panels are not enough.' },
    system: { th: 'Hybrid 100kW', en: 'Hybrid 100kW' }, battery: '256 kWh',
  },
  {
    job: job(37), image: '/media/work/10-11-2025-5.webp',
    h: { th: 'โรงแรม ไฟดับก็รับแขกได้', en: 'A hotel that stays open in an outage' },
    p: { th: 'มีไฟสำรองให้ชั้น 1 ไฟดับก็ยังเช็กอินให้ลูกค้าได้', en: 'Backup power covers the first floor, so guests can still check in.' },
    system: { th: 'Hybrid 50kW', en: 'Hybrid 50kW' }, battery: '52.2 kWh',
  },
  {
    job: job(75), image: '/media/work/2-12-2026-3.webp',
    h: { th: 'ร้านค้า ต่อเพิ่มจากของเดิม', en: 'A shop adding to what it had' },
    p: { th: 'เก็บชุดเดิม 16kW ไว้ แล้วเพิ่มแผงกับแบตเตอรี่ ค่าไฟจากราว 20,000 เหลือราว 1,000 บาท', en: 'Kept its 16kW system and added panels and batteries. The bill fell from about 20,000 to about 1,000 THB.' },
    system: { th: 'เพิ่ม Hybrid 25kW', en: 'Added hybrid 25kW' }, battery: '54 kWh',
  },
];

export const businessJobs = [...examples.map((e) => e.job), ...cards];

export const business = {
  slug: 'solar-factory-hotel-shop',
  image: '/media/work/5-05-2025-3.webp',
  title: { th: 'ติดตั้งโซลาร์เซลล์โรงงาน โรงแรม และร้านค้า', en: 'Solar for factories, hotels and shops' },
  pageTitle: 'ติดตั้งโซลาร์เซลล์โรงงาน โรงแรม ร้านค้า ผลงานจริง | KB Solar Energy',
  pageDescription: 'รับติดตั้งโซลาร์เซลล์โรงงาน โรงแรม ร้านค้า และสำนักงาน ดูงานจริงพร้อมค่าไฟที่ลดได้ วิธีดูบิลค่าไฟธุรกิจ และเรื่องที่ต้องเช็กก่อนติด โทร 087-250-0566',
  examples,
  cards,

  // MEA tariff 3.2.3 (30-999 kW, below 12 kV), read on 26 December 2026, before Ft and VAT
  rates: [
    { name: { th: 'ช่วงแพง', en: 'Peak' }, value: '4.33', unit: { th: 'บาท/หน่วย', en: 'THB/unit' }, p: { th: 'จันทร์-ศุกร์ 9.00-22.00 น. ไฟจากแผงช่วยได้ตรงช่วงนี้มากที่สุด', en: 'Monday to Friday, 9:00-22:00. This is where panels help most.' } },
    { name: { th: 'ช่วงถูก', en: 'Off-peak' }, value: '2.64', unit: { th: 'บาท/หน่วย', en: 'THB/unit' }, p: { th: 'กลางคืน เสาร์-อาทิตย์ และวันหยุดราชการส่วนใหญ่ ใช้ชาร์จแบตเตอรี่ไว้ได้', en: 'Nights, weekends and most public holidays. A good time to charge batteries.' } },
    { name: { th: 'ค่าไฟช่วงที่ใช้สูงสุด', en: 'Demand charge' }, value: '210', unit: { th: 'บาท/kW', en: 'THB/kW' }, p: { th: 'คิดจาก 15 นาทีที่ใช้ไฟมากที่สุดของเดือนในช่วงแพง ถ้าเมฆบังพอดี แผงอย่างเดียวช่วยไม่ได้ ต้องมีแบตเตอรี่ช่วยจ่าย', en: 'Set by your highest 15 minutes of the month in peak hours. If a cloud passes just then, panels alone cannot help; a battery can.' } },
  ],
  ratesSource: 'https://www.mea.or.th/en/our-services/service-rates/other/-UdKtmgAJkT6C',

  checks: [
    {
      h: { th: 'ใช้ไฟมากช่วงไหน', en: 'When you use the most power' },
      p: { th: 'ถ้าเปิดเครื่องจักรหรือแอร์ตอนกลางวันทุกวัน แผงอย่างเดียวก็ช่วยได้มาก ถ้าใช้ไฟหนักตอนค่ำอย่างโรงแรม ค่อยเทียบว่าเพิ่มแบตเตอรี่แล้วคุ้มไหม', en: 'If machines or air conditioning run every day, panels alone do a lot. If the load is in the evening, as in a hotel, compare what a battery would add.' },
    },
    {
      h: { th: 'หลังคารับได้แค่ไหน', en: 'What the roof can take' },
      p: { th: 'ดูพื้นที่ว่าง เงาตึกข้าง ๆ อายุหลังคา และโครงเหล็กด้านใน ถ้าใกล้ต้องเปลี่ยนหลังคา ควรเปลี่ยนก่อนติดแผง', en: 'Look at free space, shade from nearby buildings, the roof\'s age and the steel beneath. If the roof is nearly due for replacement, replace it first.' },
    },
    {
      h: { th: 'ไฟดับแล้วอะไรต้องไม่หยุด', en: 'What must not stop in an outage' },
      p: { th: 'เลือกเฉพาะจุดสำคัญ เช่น เคาน์เตอร์ ตู้แช่ หรือคอมพิวเตอร์ จะใช้แบตเตอรี่น้อยกว่าสำรองไฟทั้งอาคาร', en: 'Pick the essentials, such as the front desk, freezers or computers. That needs far less battery than backing up the whole building.' },
    },
  ],

  faq: [
    {
      q: { th: 'ติดโซลาร์โรงงานหรือโรงแรมราคาเท่าไหร่', en: 'What does solar for a factory or hotel cost?' },
      a: {
        th: 'เราเสนอราคาเป็นรายงาน เพราะขึ้นกับหลังคา ระบบไฟเดิม และแบตเตอรี่ที่ต้องใช้ แพ็คเกจบนเว็บเป็นขนาด 3-8 kW ไฟ 1 เฟส ร้านเล็กหรือสำนักงานเล็กใช้ดูเป็นแนวทางได้',
        en: 'We quote each site, because the price depends on the roof, the existing wiring and the battery you need. The packages on this site are 3-8 kW, single-phase, and are a fair guide for a small shop or office.',
      },
      link: { to: '/#packages', th: 'ดูราคาแพ็คเกจ 3-8 kW', en: 'See 3-8 kW package prices' },
    },
    {
      q: { th: 'ระบบใหญ่ต้องขออนุญาตอะไรเพิ่มไหม', en: 'Does a larger system need more permits?' },
      a: {
        th: 'ทุกระบบที่ต่อกับไฟหลวงต้องขอเชื่อมต่อกับการไฟฟ้า ถ้าขนาดรวมตั้งแต่ 200 kVA แต่ไม่ถึง 1,000 kVA ต้องขอใบอนุญาตผลิตพลังงานควบคุม (พค.2) เพิ่มอีกใบ',
        en: 'Every system wired to the grid needs approval from the electricity authority. From 200 kVA to under 1,000 kVA in total, you also need a controlled energy production licence (Por Khor 2).',
      },
      link: { to: '/blog/solar-permit', th: 'ดูขั้นตอนขอกับการไฟฟ้า', en: 'See the steps with the authority' },
    },
    {
      q: { th: 'บริษัทใช้สิทธิลดหย่อนภาษี 200,000 บาทได้ไหม', en: 'Can a company claim the 200,000 THB tax deduction?' },
      a: {
        th: 'ไม่ได้ สิทธินั้นให้บุคคลธรรมดาที่ติดกับบ้าน บริษัทมีมาตรการอื่นของกรมสรรพากรและ BOI ซึ่งมีเงื่อนไขเรื่องอุปกรณ์และเอกสาร ควรให้ฝ่ายบัญชีเช็กก่อนเซ็นสัญญา',
        en: 'No. That one is for individuals installing at home. Companies have other measures from the Revenue Department and the BOI, with conditions on equipment and paperwork, so have your accountant check before you sign.',
      },
      link: { to: '/blog/solar-subsidy-or-tax-deduction', th: 'ดูเงื่อนไขของบ้านพักอาศัย', en: 'See the conditions for homes' },
    },
    {
      q: { th: 'ไฟดับแล้วโซลาร์ยังจ่ายไฟให้ไหม', en: 'Does solar keep working in an outage?' },
      a: {
        th: 'ระบบ On-Grid จะหยุดตามไฟหลวงเพื่อความปลอดภัยของช่างไฟ ถ้าต้องการใช้ไฟต่อ ต้องเป็นระบบ Hybrid ที่มีแบตเตอรี่ และเลือกไว้ก่อนว่าจุดไหนต้องมีไฟ',
        en: 'An on-grid system shuts down with the grid to protect line workers. To keep going you need a hybrid system with a battery, and to choose in advance which circuits stay on.',
      },
      link: { to: '/projects/hybrid-50kw-3-phase-hotel-samut-prakan-37', th: 'ดูโรงแรมที่สำรองไฟชั้น 1', en: 'See the hotel with first-floor backup' },
    },
    {
      q: { th: 'มีโซลาร์อยู่แล้ว ติดเพิ่มได้ไหม', en: 'We already have solar. Can we add more?' },
      a: {
        th: 'ได้ แต่ต้องดูอุปกรณ์เดิมก่อน ร้านเครื่องเขียนที่อำนาจเจริญและร้านเต้าหู้ที่นครปฐมใช้ชุดเดิมต่อ แล้วเพิ่มแผงกับแบตเตอรี่ให้ทำงานร่วมกัน',
        en: 'Yes, once we have checked what you have. A stationery shop in Amnat Charoen and a tofu maker in Nakhon Pathom both kept their old systems and added panels and batteries to work alongside.',
      },
      link: { to: '/add-battery-to-solar', th: 'ดูวิธีเพิ่มแบตเตอรี่ให้ระบบเดิม', en: 'See how to add a battery' },
    },
  ],

  // `quote` is the matching answer in the quote form; its bill ranges stop at 6,000 THB
  ask: {
    title: { th: 'ให้ครูบอลประเมินให้ก่อน', en: 'Get a first estimate from Kru Ball' },
    intro: { th: 'สนใจติดตั้งโซลาร์เซลล์ให้ธุรกิจ', en: 'I am interested in solar for my business.' },
    note: { th: 'ส่งบิลค่าไฟกับรูปหลังคามาด้วย จะประเมินได้ใกล้เคียงขึ้น', en: 'Add your electricity bill and a photo of the roof for a closer estimate.' },
    groups: [
      {
        label: { th: 'จะติดที่ไหน', en: 'Where is it for?' }, className: 'sm:grid-cols-3',
        say: (o, lang) => (lang === 'th' ? `สถานที่: ${o}` : `Building: ${o}`),
        options: [
          { th: 'โรงงาน', en: 'Factory', quote: { building: 'industrial' } },
          { th: 'โรงแรม / รีสอร์ท', en: 'Hotel / resort', quote: { building: 'commercial' } },
          { th: 'ร้านค้า / สำนักงาน', en: 'Shop / office', quote: { building: 'commercial' } },
        ],
      },
      {
        label: { th: 'ค่าไฟเดือนละประมาณ (บาท)', en: 'Monthly bill, roughly (THB)' }, className: 'grid-cols-2 sm:grid-cols-4',
        say: (o, lang) => (lang === 'th' ? `ค่าไฟเดือนละ ${o} บาท` : `Monthly electricity bill: ${o} THB`),
        options: [
          { th: 'ไม่ถึง 10,000', en: 'Under 10,000' },
          { th: '10,000-50,000', en: '10,000-50,000', quote: { bill: 'over6000' } },
          { th: '50,000-100,000', en: '50,000-100,000', quote: { bill: 'over6000' } },
          { th: 'มากกว่า 100,000', en: 'Over 100,000', quote: { bill: 'over6000' } },
        ],
      },
    ],
  },
};
