// The page for homes and shops that already have solar and want a battery (/add-battery-to-solar).
// scripts/prerender.js reads the title, description and questions too, for search engines.
import { projects } from './projects';

const job = (id) => projects.find((p) => p.id === id);
const cards = [
  [75, '2-12-2026-3', { th: 'ร้านเครื่องเขียน เพิ่ม 54kWh', en: 'Stationery shop, 54kWh added' }],
  [69, '3-07-2026-3', { th: 'ร้านเต้าหู้ เพิ่ม 54kWh', en: 'Tofu maker, 54kWh added' }],
  [84, '10-02-2026-2', { th: 'บ้านที่เปลี่ยนจาก Hybrid เดิม เป็นแบตเตอรี่ 36kWh', en: 'Home upgraded from an older hybrid to 36kWh' }],
].map(([id, image, title]) => ({ ...job(id), images: [`/media/work/${image}.webp`], title }));

export const addBattery = {
  slug: 'add-battery-to-solar',
  image: '/media/work/28-07-2025-3.webp',
  title: { th: 'มีโซลาร์แล้ว อยากเพิ่มแบตเตอรี่', en: 'Add a battery to your solar' },
  pageTitle: 'เพิ่มแบตเตอรี่โซลาร์เซลล์ให้ระบบเดิม ดูงานจริง | KB Solar Energy',
  pageDescription: 'ติดโซลาร์แล้วอยากเพิ่มแบตเตอรี่ ใช้ของเดิมต่อได้แค่ไหน ต้องเปลี่ยนอินเวอร์เตอร์ไหม ควรเพิ่มกี่ kWh ดูงานจริงที่เราเพิ่มจากระบบเดิม โทร 087-250-0566',

  // How much of the old system stays, from all of it to none
  examples: [
    {
      job: job(23), image: '/media/work/28-07-2025-5.webp',
      h: { th: 'ใช้ของเดิมต่อทั้งหมด', en: 'Keep everything' },
      p: { th: 'บ้านนี้มีระบบ Enphase และขายไฟอยู่แล้ว เราเพิ่มแผงกับแบตเตอรี่ให้ทำงานข้างกัน', en: 'This home already had Enphase and sold its surplus. We added panels and a battery to work alongside.' },
      rows: [[{ th: 'ใช้ต่อ', en: 'Kept' }, { th: 'ระบบเดิมทั้งชุด', en: 'The whole system' }], [{ th: 'เพิ่ม', en: 'Added' }, { th: 'แผง 12 แผง', en: '12 panels' }], [{ th: 'แบตเตอรี่', en: 'Battery' }, '14 kWh']],
    },
    {
      job: job(88), image: '/media/work/5-03-2026-3.webp',
      h: { th: 'ใช้แผงเดิม เปลี่ยนอินเวอร์เตอร์', en: 'Keep the panels, change the inverter' },
      p: { th: 'อินเวอร์เตอร์ใหม่ต่อได้ทั้งแผงเดิม แบตเตอรี่ และที่ชาร์จรถ', en: 'The new inverter runs the old panels, the battery and a car charger.' },
      rows: [[{ th: 'ใช้ต่อ', en: 'Kept' }, { th: 'แผง 7.5 kWp', en: '7.5 kWp of panels' }], [{ th: 'เปลี่ยน', en: 'Changed' }, { th: 'อินเวอร์เตอร์ 10kW', en: '10kW inverter' }], [{ th: 'แบตเตอรี่', en: 'Battery' }, '9 kWh']],
    },
    {
      job: job(65), image: '/media/work/18-10-2026-3.webp',
      h: { th: 'เปลี่ยนใหม่ทั้งชุด', en: 'Replace the whole system' },
      p: { th: 'รื้อแผงเก่าออก ใส่แผงใหม่ 10 แผง และติดตาข่ายกันนกใต้แผงไปด้วย', en: 'Old panels came off, ten new ones went on, with bird netting underneath.' },
      rows: [[{ th: 'รื้อออก', en: 'Removed' }, { th: 'แผงเก่า', en: 'Old panels' }], [{ th: 'เปลี่ยน', en: 'Changed' }, { th: 'แผงและอินเวอร์เตอร์ 10kW', en: 'Panels and 10kW inverter' }], [{ th: 'แบตเตอรี่', en: 'Battery' }, '9 kWh']],
    },
  ],
  cards,

  // Same figures as the article solar-battery-worth-it: a steady load of about 1.4 kW
  sizes: [
    { kwh: 5, hours: '3-4', p: { th: 'ผ่านช่วงหัวค่ำ หรือสำรองไฟตอนไฟดับไม่นาน', en: 'Covers the early evening or a short outage.' } },
    { kwh: 10, hours: '6-8', p: { th: 'ใช้ได้เกือบทั้งคืนสำหรับหลายบ้าน', en: 'Most of the night for many homes.' } },
    { kwh: 16, hours: '10-12', p: { th: 'ใช้ได้ถึงเช้า เหมาะกับบ้านที่เปิดแอร์นอนทั้งคืน', en: 'Lasts until morning. Suits homes that run air conditioning all night.' } },
  ],

  photos: [
    { h: { th: 'ป้ายข้างอินเวอร์เตอร์', en: 'The label on the inverter' }, p: { th: 'ให้เห็นยี่ห้อกับรุ่น ข้อนี้บอกได้มากที่สุดว่าต่อแบตเตอรี่เพิ่มได้ไหม', en: 'Show the make and model. This says most about whether it can take a battery.' } },
    { h: { th: 'ตู้ไฟและที่ว่างรอบ ๆ', en: 'The breaker box and the space around it' }, p: { th: 'ใช้ดูว่าจะวางแบตเตอรี่ตรงไหน และเดินสายอย่างไร', en: 'So we can see where a battery fits and how to run the cables.' } },
    { h: { th: 'แผงบนหลังคา', en: 'The panels on the roof' }, p: { th: 'ถ่ายจากพื้นก็ได้ บอกจำนวนแผงกับปีที่ติดมาด้วย', en: 'From the ground is fine. Add how many there are and the year they went up.' } },
    { h: { th: 'บิลค่าไฟเดือนล่าสุด', en: 'Your latest electricity bill' }, p: { th: 'ใช้ดูว่ายังซื้อไฟอยู่เดือนละเท่าไหร่', en: 'It shows how much power you still buy.' } },
  ],

  faq: [
    {
      q: { th: 'เพิ่มแบตเตอรี่ราคาเท่าไหร่', en: 'What does adding a battery cost?' },
      a: {
        th: 'เราเสนอราคาเป็นรายบ้าน เพราะบางบ้านเพิ่มแค่แบตเตอรี่ บางบ้านต้องเปลี่ยนอินเวอร์เตอร์ด้วย ส่งรูปป้ายอินเวอร์เตอร์มาก่อน เราบอกแนวทางกับราคาคร่าว ๆ ให้ได้',
        en: 'We quote each home, because some need only a battery and others need a new inverter too. Send a photo of the inverter label and we can suggest a route and a rough price.',
      },
    },
    {
      q: { th: 'ขายไฟให้การไฟฟ้าอยู่ เพิ่มแบตเตอรี่ได้ไหม', en: 'I sell power to the grid. Can I add a battery?' },
      a: {
        th: 'โครงการรับซื้อไฟปี 2569 ของการไฟฟ้านครหลวงระบุว่าติดแบตเตอรี่ร่วมได้ ถ้าเป็นสัญญารุ่นก่อนหรืออยู่ในเขตการไฟฟ้าส่วนภูมิภาค ให้สอบถามการไฟฟ้าก่อน',
        en: 'MEA says a battery is allowed under its 2026 buy-back programme. If you have an older contract, or PEA serves your area, ask the authority first.',
      },
      source: { href: 'https://www.mea.or.th/other-services/electricity-producers/solar-rooftop-500mw-2569/NHzRkoJBZ', th: 'ดูคำตอบของ กฟน.', en: 'See the MEA answer (in Thai)' },
    },
    {
      q: { th: 'ต้องแจ้งการไฟฟ้าใหม่ไหม', en: 'Do I have to tell the electricity authority?' },
      a: {
        th: 'ควรเช็กกับการไฟฟ้าก่อนติด โดยเฉพาะเมื่อเปลี่ยนอินเวอร์เตอร์หรือเพิ่มแผง เพราะอุปกรณ์จะไม่ตรงกับที่เคยยื่นไว้ และอินเวอร์เตอร์ใหม่ต้องเป็นรุ่นที่อยู่ในรายชื่อของการไฟฟ้า',
        en: 'Check with them before the work, above all if you change the inverter or add panels, because the equipment will no longer match your application. A new inverter must also be on their approved list.',
      },
      link: { to: '/blog/solar-permit', th: 'ดูเรื่องขออนุญาต', en: 'Read about permits' },
    },
    {
      q: { th: 'มีแบตเตอรี่แล้ว ไฟดับใช้ได้ทั้งบ้านไหม', en: 'Will a battery run the whole house in an outage?' },
      a: {
        th: 'ขึ้นกับขนาดอินเวอร์เตอร์และการเดินสาย แบตเตอรี่บางแบบช่วยแค่ลดค่าไฟ ไม่ได้สำรองไฟ บอกเราตั้งแต่แรกว่าตอนไฟดับอยากให้อะไรใช้ได้ เช่น ตู้เย็น ไฟ หรือแอร์ห้องนอน',
        en: 'It depends on the inverter size and the wiring. Some battery setups only lower the bill and give no backup. Tell us at the start what must stay on, such as the fridge, lights or bedroom air conditioning.',
      },
      link: { to: '/blog/solar-battery-worth-it', th: 'แบตเตอรี่คุ้มไหม ใช้กี่ kWh ถึงพอ', en: 'Is a battery worth it, and how big?' },
    },
    {
      q: { th: 'บริษัทอื่นติดไว้ KB Solar ทำต่อให้ได้ไหม', en: 'Another company installed mine. Can you take it on?' },
      a: {
        th: 'ส่งรูประบบมาให้เราดูก่อนได้ และเช็กใบรับประกันเดิมด้วย เพราะบางยี่ห้อหรือผู้ติดตั้งมีเงื่อนไขเรื่องการดัดแปลงระบบ',
        en: 'Send us photos and we will look at it first. Check your existing warranty too, because some makers and installers set conditions on changes to the system.',
      },
    },
  ],

  ask: {
    title: { th: 'ให้ครูบอลดูของเดิมให้ก่อน', en: 'Let Kru Ball look at what you have' },
    intro: { th: 'มีโซลาร์อยู่แล้ว สนใจเพิ่มแบตเตอรี่', en: 'I already have solar and would like to add a battery.' },
    note: { th: 'ส่งรูปป้ายข้างอินเวอร์เตอร์มาด้วย จะตอบได้เร็วขึ้น', en: 'Add a photo of the inverter label for a quicker answer.' },
    groups: [
      {
        label: { th: 'ระบบเดิมเป็นแบบไหน', en: 'What do you have now?' }, className: 'grid-cols-2 sm:grid-cols-4',
        say: (o, lang) => (lang === 'th' ? `ระบบเดิม: ${o}` : `Current system: ${o}`),
        options: [{ th: 'ไม่มีแบตเตอรี่', en: 'No battery' }, { th: 'มีแบตเตอรี่แล้ว', en: 'Has a battery' }, { th: 'ไมโครอินเวอร์เตอร์', en: 'Micro inverters' }, { th: 'ไม่แน่ใจ', en: 'Not sure' }],
      },
      {
        label: { th: 'อยากได้อะไรเพิ่ม', en: 'What do you want from it?' }, className: 'sm:grid-cols-3',
        say: (o, lang) => (lang === 'th' ? `อยากได้: ${o}` : `Wants: ${o}`),
        options: [{ th: 'ลดค่าไฟกลางคืน', en: 'Lower night bills' }, { th: 'มีไฟใช้ตอนไฟดับ', en: 'Power in outages' }, { th: 'ทั้งสองอย่าง', en: 'Both' }],
      },
    ],
  },
};
