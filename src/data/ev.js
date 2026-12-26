// The page for homes with an electric car or three-phase supply (/solar-ev-3-phase).
// scripts/prerender.js reads the title, description and questions too, for search engines.
import { projects } from './projects';

const says = (job, words) => words.test(JSON.stringify([job.title, job.equipment]));
export const evJobs = projects.filter((p) => says(p, /EV /));
export const threePhaseJobs = projects.filter((p) => says(p, /3 Phase/));

const job = (id) => projects.find((p) => p.id === id);
// A job card that opens with the photo of the charger instead of the roof
const withPhoto = ([id, image]) => ({ ...job(id), images: [`/media/work/${image}.webp`] });

export const ev = {
  slug: 'solar-ev-3-phase',
  image: '/media/work/16-07-2026-2-2.webp',
  title: { th: 'ติดโซลาร์เซลล์ชาร์จรถ EV และบ้านไฟ 3 เฟส', en: 'Solar for EV charging and three-phase homes' },
  pageTitle: `ติดโซลาร์เซลล์ชาร์จรถ EV บ้านไฟ 3 เฟส ผลงานจริง ${evJobs.length} งาน | KB Solar Energy`,
  pageDescription: `รับติดตั้งโซลาร์เซลล์พร้อมที่ชาร์จรถ EV และระบบ 3 เฟส ดูตัวอย่างงานจริง ที่ชาร์จ AC, DC และ V2H ต่างกันอย่างไร และเรื่องที่ต้องเช็กก่อนติด โทร 087-250-0566`,

  // Three real jobs, small to large. Sizes and savings come from the job itself.
  examples: [
    {
      job: job(66), image: '/media/work/18-12-2026-2-2.webp',
      h: { th: 'รถจอดบ้านตอนกลางวัน', en: 'The car is home by day' },
      p: { th: 'ใช้ไฟจากหลังคาในบ้านและชาร์จรถพร้อมกัน ไม่ต้องมีแบตเตอรี่', en: 'Rooftop power runs the house and charges the car, with no battery.' },
      system: { th: '5kW 1 เฟส', en: '5kW, 1-phase' }, charger: 'AC 7kW', battery: { th: 'ไม่มี', en: 'None' },
    },
    {
      job: job(46), image: '/media/work/15-12-2026-4.webp',
      h: { th: 'ใช้ไฟทั้งกลางวันและกลางคืน', en: 'Power used day and night' },
      p: { th: 'เก็บไฟไว้ใช้ตอนค่ำ และชาร์จรถด้วยไฟจากแผงโดยตรง', en: 'Stores power for the evening and charges the car straight from the panels.' },
      system: { th: '10kW 1 เฟส', en: '10kW, 1-phase' }, charger: 'DC 12.5kW', battery: '18 kWh',
    },
    {
      job: job(48), image: '/media/work/16-12-2026-2-3.webp',
      h: { th: 'บ้านหลังใหญ่ ไฟ 3 เฟส', en: 'A large three-phase home' },
      p: { th: 'จ่ายไฟได้ครบทุกเฟส และชาร์จรถได้เร็วขึ้น', en: 'Feeds all three phases and charges the car faster.' },
      system: { th: '20kW 3 เฟส', en: '20kW, 3-phase' }, charger: 'DC 25kW', battery: '18 kWh', upTo: true,
    },
  ],

  // Distance: 18 kWh per 100 km and about 10% lost while charging, as in the article charge-ev-with-solar
  chargers: [
    { name: 'AC 7kW', range: 35, p: { th: 'ชาร์จช้ากว่าแบบ DC เหมาะกับรถที่จอดบ้านหลายชั่วโมง', en: 'Slower than DC. Suits a car that stays home for hours.' } },
    { name: 'DC 12.5kW', range: 60, p: { th: 'ต่อกับระบบโซลาร์โดยตรง ใช้ได้กับบ้านไฟ 1 เฟส', en: 'Wired straight into the solar system. Works in a single-phase home.' } },
    { name: 'DC 25kW', range: 125, p: { th: 'เร็วที่สุดในสามแบบ บางรุ่นดึงไฟจากรถกลับมาใช้ในบ้านได้ (V2H)', en: 'The fastest of the three. Some models can power the house from the car (V2H).' } },
  ],

  checks: [
    {
      h: { th: 'บ้านเป็นไฟกี่เฟส', en: 'Which supply you have' },
      p: { th: 'มิเตอร์ที่เขียนว่า 3 เฟส 4 สาย หรือ 380V / 400V คือไฟ 3 เฟส ควรใช้อินเวอร์เตอร์ 3 เฟส ไม่อย่างนั้นไฟจากโซลาร์จะไปถึงแค่เฟสเดียว', en: 'A meter marked 3 phase 4 wire, or 380V / 400V, is three-phase. It should have a three-phase inverter, or solar reaches only one phase.' },
      link: { to: '/blog/single-phase-or-three-phase-solar', th: 'วิธีดูมิเตอร์ 1 เฟสกับ 3 เฟส', en: 'How to read your meter' },
    },
    {
      h: { th: 'มิเตอร์รับที่ชาร์จไหวไหม', en: 'Whether the meter can take a charger' },
      p: { th: 'มิเตอร์ 15(45) แบบ 1 เฟส กับที่ชาร์จ 7 kW เครื่องเดียวก็ใช้เกือบเต็มแล้ว บางบ้านต้องขอเพิ่มขนาดมิเตอร์ก่อน', en: 'One 7 kW charger nearly fills a 15(45) single-phase meter, so some homes need a larger meter first.' },
    },
    {
      h: { th: 'รถจอดบ้านช่วงไหน', en: 'When the car is at home' },
      p: { th: 'จอดกลางวันใช้ไฟจากแผงได้เลย ถ้าจอดเฉพาะกลางคืน ให้เทียบกับมิเตอร์ TOU ก่อนตัดสินใจซื้อแบตเตอรี่เพิ่ม', en: 'By day it charges straight from the panels. If only at night, compare a time-of-use meter before buying more battery.' },
      link: { to: '/blog/charge-ev-with-solar', th: 'ขับวันละกี่กิโล ต้องเพิ่มแผงเท่าไหร่', en: 'How many panels your driving needs' },
    },
  ],

  evCards: [[70, '16-07-2026-2-3'], [67, '1-06-2026-2'], [88, '5-03-2026-4'], [43, '30-12-2025-4'], [84, '10-02-2026-2'], [78, '20-03-2026-3']].map(withPhoto),
  threePhaseCards: [76, 52, 60, 44, 75, 3].map(job),

  faq: [
    {
      q: { th: 'ราคาติดโซลาร์พร้อมที่ชาร์จรถเท่าไหร่', en: 'What does solar with an EV charger cost?' },
      a: {
        th: 'แพ็คเกจบนเว็บเป็นระบบ 1 เฟส ขนาด 3-8 kW และไม่มีที่ชาร์จรถอยู่ในชุด งานที่มีที่ชาร์จหรือเป็นไฟ 3 เฟสเราเสนอราคาเป็นรายบ้าน เพราะขึ้นกับขนาดมิเตอร์ ระยะเดินสาย และรุ่นที่ชาร์จ ส่งบิลค่าไฟกับรูปมิเตอร์มา เราบอกราคาคร่าว ๆ ให้ก่อนได้',
        en: 'The packages on this site are single-phase, 3-8 kW, with no EV charger. We quote chargers and three-phase work house by house, because the price depends on the meter, the cable run and the charger. Send your bill and a photo of the meter for a first estimate.',
      },
      link: { to: '/#packages', th: 'ดูราคาแพ็คเกจ 1 เฟส', en: 'See single-phase package prices' },
    },
    {
      q: { th: 'ต้องเปลี่ยนเป็นไฟ 3 เฟสก่อนติดที่ชาร์จไหม', en: 'Do I need three-phase supply for a charger?' },
      a: {
        th: 'ไม่จำเป็นทุกบ้าน เราติดที่ชาร์จ AC 7kW และ DC 12.5kW ให้บ้านไฟ 1 เฟสมาแล้ว แต่ถ้าบ้านเปิดแอร์หลายตัวและจะใช้ที่ชาร์จขนาดใหญ่ ควรเปลี่ยนมิเตอร์ก่อนติดโซลาร์ จะได้ไม่ต้องซื้ออินเวอร์เตอร์สองครั้ง',
        en: 'Not always. We have fitted 7kW AC and 12.5kW DC chargers in single-phase homes. If you run several air conditioners and want a large charger, upgrade the meter before going solar so you do not buy an inverter twice.',
      },
    },
    {
      q: { th: 'มีโซลาร์อยู่แล้ว เพิ่มที่ชาร์จรถได้ไหม', en: 'I already have solar. Can I add a charger?' },
      a: {
        th: 'ได้ แต่ต้องดูอุปกรณ์เดิมก่อน ตัวอย่างบ้านที่สายไหม เราใช้แผงเดิม 7.5 kWp ต่อ แล้วเปลี่ยนเฉพาะอินเวอร์เตอร์ พร้อมเพิ่มแบตเตอรี่กับที่ชาร์จรถ',
        en: 'Yes, once we have checked what you have. In one Sai Mai home we kept the existing 7.5 kWp of panels, replaced the inverter, and added a battery and a car charger.',
      },
      link: { to: '/projects/sigenergy-10kw-battery-9kwh-ev-charger-sai-mai-bangkok-88', th: 'ดูงานที่สายไหม', en: 'See the Sai Mai job' },
    },
    {
      q: { th: 'ไฟดับ ใช้ไฟจากรถเลี้ยงบ้านได้ไหม', en: 'Can the car power the house in an outage?' },
      a: {
        th: 'ได้ ถ้าใช้ที่ชาร์จแบบ V2H และรถเป็นรุ่นที่รองรับการจ่ายไฟออก บอกยี่ห้อกับรุ่นรถมา เราเช็กให้ก่อนเสนอราคา',
        en: 'Yes, with a V2H charger and a car that can send power out. Tell us the make and model and we will check before quoting.',
      },
    },
  ],
};
