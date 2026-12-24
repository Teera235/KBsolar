// News items (news: true) and articles, in the order the home page shows them.
// The full text of an article lives in components/BlogDetail.jsx under the same slug.
export const blogPosts = [
  {
    id: 1,
    slug: 'rracks-solarhub-event',
    news: true,
    title: {
      th: 'KB Solar และ SolarHub ร่วมงาน Rracks เม้าท์ติ้งที่รับประกันนาน 25 ปี',
      en: 'KB Solar and SolarHub join the Rracks event for mounting systems with a 25-year warranty'
    },
    description: {
      th: '"ครูบอล" อินฟูไฮบริด แห่ง KB Solar และ อ.อิสระ แห่ง SolarHub มางานของ Rracks เม้าท์ติ้งที่รับประกันนาน 25 ปี การติดตั้งหลังคาโซล่าเซลล์ (Solar Rooftop) ได้รับความนิยมเพิ่มขึ้นอย่างมากในประเทศไทย',
      en: '"Kru Ball" (Infu Hybrid) of KB Solar and Ajarn Itsara of SolarHub attended the Rracks event, showcasing mounting systems with a 25-year warranty. Solar rooftop installations have become far more popular in Thailand.'
    },
    image: '/Blog/solar-house-1.jpg',
    badge: { th: 'ข่าวประชาสัมพันธ์', en: 'NEWS RELEASE' }
  },
  {
    id: 2,
    slug: 'solar-design-kasetsart-lvtopsun',
    news: true,
    title: {
      th: 'การออกแบบระบบโซลาร์ และคำนวณจุดคุ้มทุนการติดตั้ง รวมถึงการเลือกใช้ระบบที่เหมาะสม',
      en: 'Designing solar systems, calculating the break-even point and choosing the right system'
    },
    description: {
      th: 'การออกแบบระบบโซลาร์ และคำนวณจุดคุ้มทุนการติดตั้ง รวมถึงการเลือกใช้ระบบที่เหมาะสมด้วยที่คณะวิศวกรรมศาสตร์ มหาวิทยาลัยเกษตรศาสตร์ ขอบคุณ LVTOPSUN ที่จัดกิจกรรมดีๆในครั้งนี้ครับ',
      en: 'Designing solar systems, calculating the break-even point of an installation and choosing the right system, at the Faculty of Engineering, Kasetsart University. Thank you to LVTOPSUN for organizing this great event.'
    },
    image: '/Blog/lvtopsun-kasetsart.png',
    badge: { th: 'ข่าวประชาสัมพันธ์', en: 'NEWS RELEASE' }
  },
  {
    id: 3,
    slug: 'solar-user-training',
    news: true,
    title: {
      th: 'เทรนนิ่งจนกว่าผู้ใช้จะเข้าใจและเข้าถึงลดได้ตามเป้า',
      en: 'Training until users understand the system and reach their savings target'
    },
    description: {
      th: 'การฝึกอบรมและให้ความรู้เกี่ยวกับระบบโซลาร์เซลล์ เพื่อให้ผู้ใช้เข้าใจการใช้งานและสามารถลดค่าไฟฟ้าได้ตามเป้าหมายที่ตั้งไว้ พร้อมการดูแลและให้คำปรึกษาอย่างต่อเนื่อง',
      en: 'Training and education on solar systems so users understand how to use them and can cut their electricity bills to the target they set, with ongoing support and advice.'
    },
    image: '/Blog/training-solar.png',
    badge: { th: 'ข่าวประชาสัมพันธ์', en: 'NEWS RELEASE' }
  },
  {
    id: 4,
    slug: 'bess-hybrid-125kw-261kwh',
    news: true,
    title: {
      th: 'BESS hybrid C&I 125kW/261kWh ระบบกักเก็บพลังงาน เพื่อธุรกิจที่ยั่งยืน',
      en: 'BESS hybrid C&I 125kW/261kWh: energy storage for a sustainable business'
    },
    description: {
      th: 'ความมั่นคงทางพลังงานคือสิ่งสำคัญต่อธุรกิจ กุมภานี้พบกันครับ first site ที่ไทย จัดให้แบบพิเศษ รอชมได้เลยครับ Solis Inverter hybrid 125kW BESS Battery 261kWh LVTOPSUN Aiko ABC technology 124.45kWp Backup Systems & AC charger',
      en: 'Energy security matters to every business. See you this February at the first site of its kind in Thailand, a special project worth the wait. Solis Inverter hybrid 125kW, BESS Battery 261kWh, LVTOPSUN Aiko ABC technology 124.45kWp, Backup Systems & AC charger.'
    },
    image: '/Blog/bess-hybrid-ci.png',
    badge: { th: 'บทความ', en: 'BLOG' }
  },
  {
    id: 5,
    title: {
      th: 'ทำไม On-Grid ถึงเป็นตัวเลือกอันดับ 1 ของคนไทย',
      en: 'Why On-Grid is the No. 1 choice in Thailand'
    },
    subtitle: {
      th: 'ประหยัดสูงสุด คืนทุนเร็วที่สุด',
      en: 'The biggest savings and the fastest payback'
    },
    description: {
      th: 'ระบบโซล่าเซลล์แบบเชื่อมต่อกับโครงข่าย (Solar Panels On-Grid) สามารถขายไฟส่วนเกินคืนให้การไฟฟ้าได้ ประหยัดค่าไฟสูงสุด 80-95%',
      en: 'A grid-connected solar system (Solar Panels On-Grid) can sell surplus power back to the utility and cut your power bill by up to 80-95%.'
    },
    image: '/Blog/0n-grid.webp',
    slug: 'on-grid-solar-system'
  },
  {
    id: 6,
    title: {
      th: 'Off-Grid คือคำตอบสำหรับความเป็นอิสระ',
      en: 'Off-Grid: The Answer for Energy Independence'
    },
    subtitle: {
      th: 'อิสระเต็มที่ ไม่ต้องพึ่งการไฟฟ้า',
      en: 'Fully independent, no need to rely on the utility'
    },
    description: {
      th: 'ระบบโซล่าเซลล์แบบอิสระที่ไม่ต้องพึ่งพาการไฟฟ้า (Solar Cell Rooftop Home) มีแบตเตอรี่เก็บพลังงาน',
      en: 'A standalone solar system that does not depend on the utility (Solar Cell Rooftop Home), with batteries to store energy.'
    },
    image: '/media/work/14-07-2025-4.webp',
    slug: 'off-grid-solar-system'
  },
  {
    id: 7,
    title: {
      th: 'Hybrid Solar System ตอบโจทย์ทุกความต้องการ',
      en: 'Hybrid Solar System: covers every need'
    },
    subtitle: {
      th: 'ระบบที่ให้คุณทั้งประหยัดและมีไฟสำรอง',
      en: 'A system that saves you money and gives you backup power'
    },
    description: {
      th: 'ระบบโซล่าเซลล์ที่ผสมผสาน (Solar Panels Hybrid) สามารถใช้พลังงานจากโซลาร์เซลล์ แบตเตอรี่ และโครงข่ายการไฟฟ้าร่วมกันได้',
      en: 'A combined solar system (Solar Panels Hybrid) that can use power from solar panels, batteries and the utility grid together.'
    },
    image: '/media/work/27-10-2025-4.webp',
    slug: 'hybrid-solar-system'
  }
];
