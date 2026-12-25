// Extra text for the Korat page (/projects/province/nakhon-ratchasima), our home province.
// scripts/prerender.js reads the questions too, for search engines.
import { baht, prices } from './prices';

const lowest = baht(prices.ongrid[3]);

export const korat = {
  slug: 'nakhon-ratchasima',
  pageTitle: `รับติดตั้งโซลาร์เซลล์ โคราช ราคาเริ่มต้น ${lowest} บาท | KB Solar Energy`,
  pageDescription: (jobs) => `รับติดตั้งโซลาร์เซลล์ โคราช นครราชสีมา โดยทีมครูบอลที่ ต.หนองจะบก ดูราคาเริ่มต้น ${lowest} บาท ผลงานจริง ${jobs} งาน และขั้นตอนขออนุญาต กฟภ. โทร 087-250-0566`,
  steps: [
    {
      h: { th: 'ส่งบิลค่าไฟกับที่อยู่มา', en: 'Send your bill and address' },
      p: { th: 'ส่งทาง LINE ได้เลย ครูบอลจะบอกขนาดกับราคาคร่าว ๆ ให้ก่อน', en: 'LINE is easiest. Kru Ball replies with a likely size and price.' },
    },
    {
      h: { th: 'สำรวจหน้างานฟรี', en: 'Free site survey' },
      p: { th: 'ช่างไปดูหลังคา โครงสร้าง ทิศแดด และตู้ไฟ แล้วจึงออกแบบและเสนอราคาจริง', en: 'We check the roof, its structure, the sun and your electrical panel, then send the design and the final price.' },
    },
    {
      h: { th: 'เรายื่นเอกสารกับ กฟภ. ให้', en: 'We file the papers with PEA' },
      p: { th: 'โคราชอยู่ในเขตการไฟฟ้าส่วนภูมิภาค ระบบที่ต่อกับไฟหลวงต้องขอเชื่อมต่อ ใช้เวลาประมาณ 2-4 สัปดาห์ ไม่คิดค่าดำเนินการเพิ่ม', en: 'Korat is served by the Provincial Electricity Authority. Any system wired to the grid needs its approval, which takes about 2-4 weeks. We do not charge extra for this.' },
    },
    {
      h: { th: 'ติดตั้ง ตรวจระบบ แล้วเริ่มใช้ไฟ', en: 'Install, inspect, switch on' },
      p: { th: 'บ้านทั่วไปใช้เวลาติดตั้ง 1-2 วัน ก่อนส่งงานเราสอนดูแอปและวิธีดูแลระบบ', en: 'A typical home takes 1-2 days. Before we leave, we show you the app and how to look after the system.' },
    },
  ],
  faq: [
    {
      q: { th: 'ติดโซลาร์เซลล์ที่โคราชลดค่าไฟได้เดือนละเท่าไหร่', en: 'How much does solar save a month in Korat?' },
      a: {
        th: 'จากงานที่เราติดตั้งในโคราช ระบบ On-Grid 5kW ลดค่าไฟได้ประมาณ 3,000-3,500 บาทต่อเดือน Hybrid 8kW ประมาณ 4,000-5,000 บาท และ Hybrid 10kW ประมาณ 7,000-7,500 บาท ตัวเลขจริงขึ้นกับการใช้ไฟของแต่ละบ้าน',
        en: 'In our Korat jobs, a 5kW on-grid system cuts the bill by about 3,000-3,500 THB a month, an 8kW hybrid by about 4,000-5,000 THB and a 10kW hybrid by about 7,000-7,500 THB. Your own figure depends on how you use power.',
      },
    },
    {
      q: { th: 'บ้านไฟดับบ่อย ควรเลือกระบบไหน', en: 'The power often goes out. Which system should I choose?' },
      a: {
        th: 'เลือกระบบ Hybrid ที่มีแบตเตอรี่ เพราะระบบ On-Grid จะหยุดจ่ายไฟทันทีเมื่อไฟหลวงดับ แม้แดดจะแรง ถ้าไฟไม่ค่อยดับและใช้ไฟกลางวันเป็นหลัก On-Grid ราคาถูกกว่าและคืนทุนเร็วกว่า',
        en: 'A hybrid system with a battery. An on-grid system stops as soon as the grid goes down, even in full sun. If outages are rare and you mostly use power by day, on-grid costs less and pays back sooner.',
      },
      link: { to: '/blog/solar-battery-worth-it', th: 'แบตเตอรี่คุ้มไหม', en: 'Is a battery worth it?' },
    },
    {
      q: { th: 'อยู่ต่างอำเภอ ไปติดตั้งให้ไหม', en: 'Do you work outside the city?' },
      a: {
        th: 'ไปได้ งานในโคราชของเรามีที่ปากช่องด้วย ส่งที่อยู่หรือปักหมุดมาทาง LINE แล้วเรานัดวันเข้าไปสำรวจ',
        en: 'Yes. Our Korat jobs include one in Pak Chong. Send your address or a map pin on LINE and we will arrange a survey.',
      },
      link: { to: '/projects/sigenergy-10kw-3-phase-ev-charger-pak-chong-67', th: 'ดูงานที่ปากช่อง', en: 'See the Pak Chong job' },
    },
    {
      q: { th: 'หลังคาแบบไหนติดได้บ้าง', en: 'Which roofs can take panels?' },
      a: {
        th: 'ติดได้ทั้งเมทัลชีท กระเบื้อง และคอนกรีต แต่ต้องดูโครงหลังคาก่อนทุกครั้ง โดยเฉพาะบ้านเก่า ซึ่งเราตรวจให้ในวันที่ไปสำรวจ',
        en: 'Metal sheet, tile and concrete all work, but the roof structure has to be checked first, above all on an older house. We do that at the survey.',
      },
    },
    {
      q: { th: 'ใช้เองไม่ขายไฟ ต้องขออนุญาตไหม', en: 'Do I need approval if I do not sell power?' },
      a: {
        th: 'ต้องขอ ถ้าระบบต่อกับไฟหลวง ทั้ง On-Grid และ Hybrid ส่วนระบบ Off-Grid ที่ไม่ต่อไฟหลวงไม่ต้องขอเชื่อมต่อ',
        en: 'Yes, if the system is wired to the grid, whether on-grid or hybrid. An off-grid system needs no connection approval.',
      },
      link: { to: '/blog/solar-permit', th: 'ดูเรื่องขออนุญาตทั้งหมด', en: 'Read the full permit guide' },
    },
  ],
};
