import { Building2, Home, Factory, Hotel, Eye, Globe } from 'lucide-react';
import { placeName } from './places';

export const categories = [
  { id: 'all', name: { th: 'ทั้งหมด', en: 'All' }, icon: Eye },
  { id: 'residential', name: { th: 'บ้านพักอาศัย', en: 'Residential' }, icon: Home },
  { id: 'commercial', name: { th: 'อาคารพาณิชย์', en: 'Commercial' }, icon: Building2 },
  { id: 'hotel', name: { th: 'โรงแรม', en: 'Hotels' }, icon: Hotel },
  { id: 'industrial', name: { th: 'โรงงาน', en: 'Factories' }, icon: Factory },
  { id: 'international', name: { th: 'ต่างประเทศ', en: 'International' }, icon: Globe },
];

// `slug` is the job's web address (/projects/<slug>). Never change one that is already published.
// `date` is the photo folder and the day the job was posted.
const rawProjects = [
  // 2026 jobs, from the "I am teacher" Facebook page. `date` is the posting date (also the photo folder).
  {
    id: 48, slug: 'sigenergy-20kw-3-phase-ev-charger-bangkok-48', category: 'residential', date: '16-12-2026-2',
    title: 'Sigenergy 20kW 3 Phase + EV Charger', location: 'กรุงเทพมหานคร',
    description: { th: 'ระบบ Sigenergy 20kW 3 Phase แบตเตอรี่ 9kWh จำนวน 2 ลูก พร้อมที่ชาร์จรถไฟฟ้า DC 25kW ประหยัดค่าไฟได้สูงสุดประมาณ 8,000 บาท/เดือน', en: 'Sigenergy 20kW 3 Phase with two 9kWh batteries and a 25kW DC EV charger, saving up to about 8,000 THB/month.' },
    systemSize: '22.78', annualEnergy: '34,170', costSaving: '8,000',
    images: ['/projects/16-12-2026-2/1.webp', '/projects/16-12-2026-2/2.webp', '/projects/16-12-2026-2/3.webp', '/projects/16-12-2026-2/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 20kW 3 Phase' },
      { name: 'Gateway', detail: 'C&I 60kW' },
      { name: 'Battery', detail: { th: 'Sigenergy 9kWh x 2 ลูก', en: 'Sigenergy 9kWh x 2 units' } },
      { name: 'EV DC Charger', detail: '25kW 10m Cable CCS2' },
      { name: 'Solar Panel', detail: { th: 'AIKO 670W x 34 แผง', en: 'AIKO 670W x 34 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Controller 10 ปี', en: 'Controller 10 years' },
      { th: 'Gateway 2 ปี', en: 'Gateway 2 years' },
      { th: 'EV Charger 2 ปี', en: 'EV Charger 2 years' },
      { th: 'แบตเตอรี่ 10 ปี', en: 'Battery 10 years' },
      { th: 'แผง 15-30 ปี', en: 'Panels 15-30 years' },
    ]
  },
  {
    id: 52, slug: 'sigenstor-neo-10kw-3-phase-battery-15kwh-chachoengsao-52', category: 'residential', date: '19-12-2026',
    title: 'SigenStor Neo 10kW 3 Phase + Battery 15kWh', location: 'ฉะเชิงเทรา',
    description: { th: 'ระบบ SigenStor Neo 10kW 3 Phase พร้อมแบตเตอรี่ 7.5kWh จำนวน 2 ลูก ผลิตและเก็บไฟจากแสงแดดไว้ใช้ในบ้าน', en: 'SigenStor Neo 10kW 3 Phase with two 7.5kWh batteries, producing and storing solar power for the home.' },
    systemSize: '12.15', annualEnergy: '18,225', costSaving: '5,000 - 7,000',
    images: ['/projects/19-12-2026/1.webp', '/projects/19-12-2026/2.webp', '/projects/19-12-2026/3.webp', '/projects/19-12-2026/4.webp'],
    equipment: [
      { name: 'Inverter', detail: 'SigenStor Neo 10kW 3 Phase' },
      { name: 'Battery', detail: { th: 'Sigenergy 7.5kWh x 2 ลูก', en: 'Sigenergy 7.5kWh x 2 units' } },
      { name: 'Solar Panel', detail: { th: 'AIKO 675W x 18 แผง', en: 'AIKO 675W x 18 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 10 ปี', en: 'Inverter 10 years' },
      { th: 'แบตเตอรี่ 10 ปี', en: 'Battery 10 years' },
      { th: 'แผง 15-30 ปี', en: 'Panels 15-30 years' },
    ]
  },
  {
    id: 51, slug: 'sigenergy-10kw-battery-9kwh-nonthaburi-51', category: 'residential', date: '19-12-2026-2',
    title: 'Sigenergy 10kW + Battery 9kWh', location: 'นนทบุรี',
    description: { th: 'ระบบ Sigenergy 10kW 1 Phase พร้อมแบตเตอรี่ 9kWh ใช้ไฟจากแดดตอนกลางวัน เก็บที่เหลือไว้ใช้กลางคืน และมีไฟสำรองเมื่อไฟดับ', en: 'Sigenergy 10kW 1 Phase with a 9kWh battery: solar by day, stored power at night, and backup during outages.' },
    systemSize: '9.45', annualEnergy: '14,175', costSaving: '4,500 - 5,000',
    images: ['/projects/19-12-2026-2/1.webp', '/projects/19-12-2026-2/2.webp', '/projects/19-12-2026-2/3.webp', '/projects/19-12-2026-2/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 10kW 1 Phase' },
      { name: 'Gateway', detail: 'Home SP-F' },
      { name: 'Battery', detail: 'Sigenergy 9kWh' },
      { name: 'Solar Panel', detail: { th: 'AIKO 675W x 14 แผง', en: 'AIKO 675W x 14 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Controller 10 ปี', en: 'Controller 10 years' },
      { th: 'Gateway 2 ปี', en: 'Gateway 2 years' },
      { th: 'แบตเตอรี่ 10 ปี', en: 'Battery 10 years' },
      { th: 'แผง 15-30 ปี', en: 'Panels 15-30 years' },
    ]
  },
  {
    id: 50, slug: 'sigenergy-5kw-battery-9kwh-samut-sakhon-50', category: 'residential', date: '18-12-2026',
    title: 'Sigenergy 5kW + Battery 9kWh', location: 'สมุทรสาคร',
    description: { th: 'ระบบ Sigenergy 5kW 1 Phase พร้อมแบตเตอรี่ 9kWh เก็บไฟส่วนเกินไว้ใช้ในช่วงที่ไม่มีแดด', en: 'Sigenergy 5kW 1 Phase with a 9kWh battery that stores surplus power for when the sun is down.' },
    systemSize: '6.75', annualEnergy: '10,125', costSaving: '2,500 - 3,500',
    images: ['/projects/18-12-2026/1.webp', '/projects/18-12-2026/2.webp', '/projects/18-12-2026/3.webp', '/projects/18-12-2026/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 5kW 1 Phase' },
      { name: 'Gateway', detail: 'Home Single Phase 12K' },
      { name: 'Battery', detail: 'Sigenergy 9kWh' },
      { name: 'Solar Panel', detail: { th: 'AIKO 675W x 10 แผง', en: 'AIKO 675W x 10 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Controller 10 ปี', en: 'Controller 10 years' },
      { th: 'Gateway 2 ปี', en: 'Gateway 2 years' },
      { th: 'แบตเตอรี่ 10 ปี', en: 'Battery 10 years' },
      { th: 'แผง 15-30 ปี', en: 'Panels 15-30 years' },
    ]
  },
  {
    id: 49, slug: 'sigenergy-5kw-battery-9kwh-samut-prakan-49', category: 'residential', date: '16-12-2026',
    title: 'Sigenergy 5kW + Battery 9kWh', location: 'สมุทรปราการ',
    description: { th: 'ระบบ Sigenergy 5kW 1 Phase พร้อมแบตเตอรี่ 9kWh ช่วยลดค่าแอร์ทั้งกลางวันและกลางคืน และมีไฟใช้ต่อเมื่อไฟดับ', en: 'Sigenergy 5kW 1 Phase with a 9kWh battery, easing air-conditioning costs day and night and keeping power on during outages.' },
    systemSize: '6.55', annualEnergy: '9,825', costSaving: '2,500 - 3,500',
    images: ['/projects/16-12-2026/1.webp', '/projects/16-12-2026/2.webp', '/projects/16-12-2026/3.webp', '/projects/16-12-2026/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 5kW 1 Phase' },
      { name: 'Gateway', detail: 'Home Single Phase 12K' },
      { name: 'Battery', detail: 'Sigenergy 9kWh' },
      { name: 'Solar Panel', detail: { th: 'AIKO 655W x 10 แผง', en: 'AIKO 655W x 10 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Controller 10 ปี', en: 'Controller 10 years' },
      { th: 'Gateway 2 ปี', en: 'Gateway 2 years' },
      { th: 'แบตเตอรี่ 10 ปี', en: 'Battery 10 years' },
      { th: 'แผง 15-30 ปี', en: 'Panels 15-30 years' },
    ]
  },
  {
    id: 44, slug: 'sigenergy-10kw-3-phase-battery-9kwh-chonburi-44', category: 'residential', date: '14-12-2026-2',
    title: 'Sigenergy 10kW 3 Phase + Battery 9kWh', location: 'ชลบุรี',
    description: { th: 'ระบบ Sigenergy 10kW 3 Phase พร้อมแบตเตอรี่ 9kWh สำหรับบ้านไฟ 3 เฟส ใช้ไฟจากแดดได้ทั้งกลางวันและกลางคืน', en: 'Sigenergy 10kW 3 Phase with a 9kWh battery for a three-phase home, using solar power day and night.' },
    systemSize: '9.38', annualEnergy: '14,070', costSaving: '3,500 - 4,500',
    images: ['/projects/14-12-2026-2/1.webp', '/projects/14-12-2026-2/2.webp', '/projects/14-12-2026-2/3.webp', '/projects/14-12-2026-2/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 10kW 3 Phase' },
      { name: 'Gateway', detail: 'Home 3 Phase 30K' },
      { name: 'Battery', detail: 'Sigenergy 9kWh' },
      { name: 'Solar Panel', detail: { th: 'AIKO 670W x 14 แผง', en: 'AIKO 670W x 14 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Controller 10 ปี', en: 'Controller 10 years' },
      { th: 'Gateway 2 ปี', en: 'Gateway 2 years' },
      { th: 'แบตเตอรี่ 10 ปี', en: 'Battery 10 years' },
      { th: 'แผง 15-30 ปี', en: 'Panels 15-30 years' },
    ]
  },
  {
    id: 47, slug: 'sigenergy-10kw-battery-9kwh-nonthaburi-47', category: 'residential', date: '16-12-2026-3',
    title: 'Sigenergy 10kW + Battery 9kWh', location: 'นนทบุรี',
    description: { th: 'ระบบ Sigenergy 10kW 1 Phase พร้อมแบตเตอรี่ 9kWh ลดการดึงไฟจากการไฟฟ้าในช่วงเย็นและกลางคืน', en: 'Sigenergy 10kW 1 Phase with a 9kWh battery, drawing less grid power in the evening and at night.' },
    systemSize: '6.5', annualEnergy: '9,750', costSaving: '2,500 - 3,500',
    images: ['/projects/16-12-2026-3/1.webp', '/projects/16-12-2026-3/2.webp', '/projects/16-12-2026-3/3.webp', '/projects/16-12-2026-3/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 10kW 1 Phase' },
      { name: 'Gateway', detail: 'Home Single Phase 12K' },
      { name: 'Battery', detail: 'Sigenergy 9kWh' },
      { name: 'Solar Panel', detail: { th: 'AIKO 650W x 10 แผง', en: 'AIKO 650W x 10 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Controller 10 ปี', en: 'Controller 10 years' },
      { th: 'Gateway 2 ปี', en: 'Gateway 2 years' },
      { th: 'แบตเตอรี่ 10 ปี', en: 'Battery 10 years' },
      { th: 'แผง 15-30 ปี', en: 'Panels 15-30 years' },
    ]
  },
  {
    id: 46, slug: 'sigenergy-10kw-battery-18kwh-ev-charger-bangkok-46', category: 'residential', date: '15-12-2026',
    title: 'Sigenergy 10kW + Battery 18kWh + EV Charger', location: 'กรุงเทพมหานคร',
    description: { th: 'ระบบ Sigenergy 10kW 1 Phase แบตเตอรี่รวม 18kWh พร้อมที่ชาร์จรถไฟฟ้า DC 12.5kW ชาร์จรถด้วยไฟจากแสงแดดโดยตรง', en: 'Sigenergy 10kW 1 Phase with 18kWh of batteries and a 12.5kW DC EV charger that charges the car straight from solar.' },
    systemSize: '9.75', annualEnergy: '14,625', costSaving: '4,500 - 5,000',
    images: ['/projects/15-12-2026/1.webp', '/projects/15-12-2026/2.webp', '/projects/15-12-2026/3.webp', '/projects/15-12-2026/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 10kW 1 Phase' },
      { name: 'Gateway', detail: 'HomePro SP-F' },
      { name: 'Battery', detail: { th: 'Sigenergy 9kWh x 2 ลูก', en: 'Sigenergy 9kWh x 2 units' } },
      { name: 'EV DC Charger', detail: '12.5kW' },
      { name: 'Solar Panel', detail: { th: 'AIKO 650W x 15 แผง', en: 'AIKO 650W x 15 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Controller 10 ปี', en: 'Controller 10 years' },
      { th: 'Gateway 2 ปี', en: 'Gateway 2 years' },
      { th: 'EV Charger 2 ปี', en: 'EV Charger 2 years' },
      { th: 'แบตเตอรี่ 10 ปี', en: 'Battery 10 years' },
      { th: 'แผง 15-30 ปี', en: 'Panels 15-30 years' },
    ]
  },
  {
    id: 45, slug: 'sigenergy-10kw-3-phase-battery-18kwh-bangkok-45', category: 'residential', date: '14-12-2026',
    title: 'Sigenergy 10kW 3 Phase + Battery 18kWh', location: 'กรุงเทพมหานคร',
    description: { th: 'ระบบ Sigenergy 10kW 3 Phase แบตเตอรี่ 9kWh จำนวน 2 ลูก เสริม Optimizer และสวิตช์ตัดไฟฉุกเฉิน', en: 'Sigenergy 10kW 3 Phase with two 9kWh batteries, plus optimizers and an emergency cut-off switch.' },
    systemSize: '9.38', annualEnergy: '14,070', costSaving: '3,500 - 4,500',
    images: ['/projects/14-12-2026/1.webp', '/projects/14-12-2026/2.webp', '/projects/14-12-2026/3.webp', '/projects/14-12-2026/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 10kW 3 Phase' },
      { name: 'Gateway', detail: 'C&I 60kW' },
      { name: 'Battery', detail: { th: 'Sigenergy 9kWh x 2 ลูก', en: 'Sigenergy 9kWh x 2 units' } },
      { name: 'Optimizer', detail: 'AMCP1200-1500' },
      { name: 'Solar Panel', detail: { th: 'AIKO 670W x 14 แผง', en: 'AIKO 670W x 14 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Controller 10 ปี', en: 'Controller 10 years' },
      { th: 'Gateway 2 ปี', en: 'Gateway 2 years' },
      { th: 'แบตเตอรี่ 10 ปี', en: 'Battery 10 years' },
      { th: 'แผง 15-30 ปี', en: 'Panels 15-30 years' },
    ]
  },
  {
    id: 53, slug: 'sigenstor-neo-6kw-battery-15kwh-ayutthaya-53', category: 'residential', date: '24-12-2026',
    title: 'SigenStor Neo 6kW + Battery 15kWh', location: 'พระนครศรีอยุธยา',
    description: { th: 'ระบบ SigenStor Neo 6kW พร้อมแบตเตอรี่ 7.5kWh จำนวน 2 ลูก เก็บไฟจากแสงแดดไว้ใช้ช่วงเย็นและกลางคืน', en: 'SigenStor Neo 6kW with two 7.5kWh batteries, storing daytime solar for the evening and night.' },
    systemSize: '6.75', annualEnergy: '10,125', costSaving: '2,500 - 3,500',
    images: ['/projects/24-12-2026/1.webp', '/projects/24-12-2026/2.webp', '/projects/24-12-2026/3.webp', '/projects/24-12-2026/4.webp'],
    equipment: [
      { name: 'Inverter', detail: 'SigenStor Neo 6kW' },
      { name: 'Battery', detail: { th: 'Sigenergy 7.5kWh x 2 ลูก', en: 'Sigenergy 7.5kWh x 2 units' } },
      { name: 'Solar Panel', detail: { th: 'AIKO 675W x 10 แผง', en: 'AIKO 675W x 10 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 10 ปี', en: 'Inverter 10 years' },
      { th: 'แบตเตอรี่ 10 ปี', en: 'Battery 10 years' },
      { th: 'แผง 15-30 ปี', en: 'Panels 15-30 years' },
    ]
  },
  {
    id: 66, slug: 'sigenergy-5kw-ev-charger-pathum-thani-66', category: 'residential', date: '18-12-2026-2',
    title: 'Sigenergy 5kW + EV Charger', location: 'ปทุมธานี',
    description: { th: 'ระบบ Sigenergy 5kW 1 Phase พร้อมที่ชาร์จรถไฟฟ้า AC 7kW ใช้ไฟจากหลังคาทั้งในบ้านและชาร์จรถตอนกลางวัน', en: 'Sigenergy 5kW 1 Phase with a 7kW AC EV charger, using rooftop power for the home and for daytime car charging.' },
    systemSize: '6.5', annualEnergy: '9,750', costSaving: '3,500',
    images: ['/projects/18-12-2026-2/1.webp', '/projects/18-12-2026-2/2.webp', '/projects/18-12-2026-2/3.webp', '/projects/18-12-2026-2/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 5kW 1 Phase' },
      { name: 'Gateway', detail: 'HomePro SP-F' },
      { name: 'EV AC Charger', detail: '7kW' },
      { name: 'Solar Panel', detail: { th: 'AIKO 650W x 10 แผง', en: 'AIKO 650W x 10 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Controller 10 ปี', en: 'Controller 10 years' },
      { th: 'Gateway 2 ปี', en: 'Gateway 2 years' },
      { th: 'EV Charger 2 ปี', en: 'EV Charger 2 years' },
      { th: 'แผง 15-30 ปี', en: 'Panels 15-30 years' },
    ]
  },
  {
    id: 76, slug: 'sigenergy-25kw-3-phase-battery-54kwh-bangkok-76', category: 'residential', date: '11-12-2026',
    title: 'Sigenergy 25kW 3 Phase + Battery 54kWh', location: 'กรุงเทพมหานคร',
    description: { th: 'บ้านย่านตลิ่งชัน ระบบ Sigenergy 25kW 3 Phase แบตเตอรี่ 9kWh จำนวน 6 ลูก ติดตั้งไว้ในบ้านได้ แผงเต็มหลังคา 40 แผง', en: 'A home in Taling Chan: Sigenergy 25kW 3 Phase with six 9kWh batteries installed indoors and 40 panels across the roof.' },
    systemSize: '27', annualEnergy: '40,500', costSaving: '14,000 - 15,000', payback: '5-6',
    images: ['/projects/11-12-2026/1.webp', '/projects/11-12-2026/2.webp', '/projects/11-12-2026/3.webp', '/projects/11-12-2026/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 25kW 3 Phase' },
      { name: 'Gateway', detail: 'C60-2' },
      { name: 'Battery', detail: { th: 'Sigenergy 9kWh x 6 ลูก', en: 'Sigenergy 9kWh x 6 units' } },
      { name: 'Solar Panel', detail: { th: 'AIKO 675W x 40 แผง', en: 'AIKO 675W x 40 panels' } }
    ],
    warranty: [
      { th: 'Controller 10 ปี', en: 'Controller 10 years' },
      { th: 'Gateway 2 ปี', en: 'Gateway 2 years' },
      { th: 'แบตเตอรี่ 10 ปี', en: 'Battery 10 years' },
    ]
  },
  {
    id: 75, slug: 'sigenergy-25kw-3-phase-battery-54kwh-shop-amnat-charoen-75', category: 'commercial', date: '2-12-2026',
    title: 'Sigenergy 25kW 3 Phase + Battery 54kWh', location: 'อำนาจเจริญ',
    description: { th: 'ร้านอักษรสาส์น เพิ่มระบบ Sigenergy 25kW 3 Phase และแบตเตอรี่ 54kWh ทำงานร่วมกับ Hoymiles 16kW ชุดเดิม ค่าไฟจากราว 20,000 เหลือราว 1,000 บาทต่อเดือน', en: 'A stationery shop that added Sigenergy 25kW 3 Phase and 54kWh of batteries alongside its existing Hoymiles 16kW. Bills went from about 20,000 to about 1,000 THB a month.' },
    systemSize: '20', annualEnergy: '30,000', costSaving: '19,000', payback: '4-5',
    images: ['/projects/2-12-2026/1.webp', '/projects/2-12-2026/2.webp', '/projects/2-12-2026/3.webp', '/projects/2-12-2026/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 25kW 3 Phase' },
      { name: 'Gateway', detail: 'C60-2' },
      { name: 'Battery', detail: { th: 'Sigenergy 9kWh x 6 ลูก', en: 'Sigenergy 9kWh x 6 units' } },
      { name: 'Solar Panel', detail: { th: 'LONGi Hi-MO X10 x 30 แผง', en: 'LONGi Hi-MO X10 x 30 panels' } },
      { name: 'Inverter', detail: { th: 'Hoymiles 16kW (ชุดเดิม)', en: 'Hoymiles 16kW (existing)' } }
    ],
    warranty: []
  },
  {
    id: 74, slug: 'sigenergy-10kw-battery-9kwh-ev-charger-pathum-thani-74', category: 'residential', date: '19-10-2026',
    title: 'Sigenergy 10kW + Battery 9kWh + EV Charger', location: 'ปทุมธานี',
    description: { th: 'บ้านที่ลำลูกกา ระบบ Sigenergy 10kW 1 Phase แบบแขวนผนัง แบตเตอรี่ 9kWh พร้อมที่ชาร์จรถไฟฟ้า DC 12.5kW และตาข่ายกันนกใต้แผง', en: 'A home in Lam Luk Ka: wall-mounted Sigenergy 10kW 1 Phase with a 9kWh battery, a 12.5kW DC EV charger and bird netting under the panels.' },
    systemSize: '9.45', annualEnergy: '14,175',
    images: ['/projects/19-10-2026/1.webp', '/projects/19-10-2026/2.webp', '/projects/19-10-2026/3.webp', '/projects/19-10-2026/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 10kW 1 Phase' },
      { name: 'Gateway', detail: 'HomePro SP-F' },
      { name: 'Battery', detail: 'Sigenergy 9kWh' },
      { name: 'EV DC Charger', detail: '12.5kW' },
      { name: 'Solar Panel', detail: { th: 'AIKO 675W x 14 แผง', en: 'AIKO 675W x 14 panels' } }
    ],
    warranty: []
  },
  {
    id: 65, slug: 'sigenergy-10kw-battery-9kwh-upgrade-samut-prakan-65', category: 'residential', date: '18-10-2026',
    title: 'Sigenergy 10kW + Battery 9kWh', location: 'สมุทรปราการ',
    description: { th: 'ปรับปรุงระบบโซลาร์เดิมของบ้าน รื้อแผงเก่าออก เปลี่ยนเป็น Sigenergy 10kW พร้อมแบตเตอรี่ 9kWh และติดตาข่ายกันนกใต้แผง', en: 'An upgrade of an existing home system: old panels removed, replaced with Sigenergy 10kW and a 9kWh battery, plus bird netting under the panels.' },
    systemSize: '6.5', annualEnergy: '9,750',
    images: ['/projects/18-10-2026/1.webp', '/projects/18-10-2026/2.webp', '/projects/18-10-2026/3.webp', '/projects/18-10-2026/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 10kW 1 Phase' },
      { name: 'Gateway', detail: 'HomePro SP-F' },
      { name: 'Battery', detail: 'Sigenergy 9kWh' },
      { name: 'Solar Panel', detail: { th: 'AIKO 650W x 10 แผง', en: 'AIKO 650W x 10 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Controller 10 ปี', en: 'Controller 10 years' },
      { th: 'Gateway 2 ปี', en: 'Gateway 2 years' },
      { th: 'แบตเตอรี่ 10 ปี', en: 'Battery 10 years' },
      { th: 'แผง 15-30 ปี', en: 'Panels 15-30 years' },
    ]
  },
  {
    id: 86, slug: 'sigenergy-10kw-3-phase-samut-sakhon-86', category: 'residential', date: '11-10-2026',
    title: 'Sigenergy 10kW 3 Phase + Optimizer', location: 'สมุทรสาคร',
    description: { th: 'บ้านที่สมุทรสาคร ระบบ Sigenergy 10kW 3 Phase มี Optimizer และตาข่ายกันนกใต้แผง ติดตั้งเสร็จแม้ฝนตกทั้งวัน', en: 'A Samut Sakhon home with Sigenergy 10kW 3 Phase, optimizers and bird netting under the panels, finished on a day of steady rain.' },
    systemSize: '9.45', annualEnergy: '14,175',
    images: ['/projects/11-10-2026/1.webp', '/projects/11-10-2026/2.webp', '/projects/11-10-2026/3.webp', '/projects/11-10-2026/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 10kW 3 Phase' },
      { name: 'Gateway', detail: 'Home 3 Phase 30K' },
      { name: 'Battery', detail: { th: 'Sigenergy รุ่น 9kWh', en: 'Sigenergy 9kWh model' } },
      { name: 'Optimizer', detail: 'AMCP1200-1500' },
      { name: 'Solar Panel', detail: { th: 'AIKO 675W x 14 แผง', en: 'AIKO 675W x 14 panels' } }
    ],
    warranty: []
  },
  {
    id: 64, slug: 'sigenergy-10kw-battery-9kwh-samut-prakan-64', category: 'residential', date: '16-09-2026',
    title: 'Sigenergy 10kW + Battery 9kWh', location: 'สมุทรปราการ',
    description: { th: 'ระบบ Sigenergy 10kW 1 Phase พร้อมแบตเตอรี่ 9kWh เก็บไฟส่วนเกินไว้ใช้ช่วงที่ไม่มีแดด และสำรองไฟในชุดเดียวกัน', en: 'Sigenergy 10kW 1 Phase with a 9kWh battery: surplus power stored for after sunset, with backup in the same unit.' },
    systemSize: '9.38', annualEnergy: '14,070',
    images: ['/projects/16-09-2026/1.webp', '/projects/16-09-2026/2.webp', '/projects/16-09-2026/3.webp', '/projects/16-09-2026/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 10kW 1 Phase' },
      { name: 'Gateway', detail: 'HomePro SP-F 22K' },
      { name: 'Battery', detail: 'Sigenergy 9kWh' },
      { name: 'Solar Panel', detail: { th: 'AIKO 670W x 14 แผง', en: 'AIKO 670W x 14 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Controller 10 ปี', en: 'Controller 10 years' },
      { th: 'Gateway 2 ปี', en: 'Gateway 2 years' },
      { th: 'แบตเตอรี่ 10 ปี', en: 'Battery 10 years' },
      { th: 'แผง 15-30 ปี', en: 'Panels 15-30 years' },
    ]
  },
  {
    id: 73, slug: 'sigenergy-10kw-battery-27kwh-ev-charger-chachoengsao-73', category: 'residential', date: '8-09-2026',
    title: 'Sigenergy 10kW + Battery 27kWh + EV Charger', location: 'ฉะเชิงเทรา',
    description: { th: 'บ้านที่พนมสารคาม ระบบ Sigenergy 10kW 1 Phase แบตเตอรี่ 9kWh จำนวน 3 ลูก พร้อมที่ชาร์จรถไฟฟ้า DC 25kW ที่ดึงไฟจากรถกลับมาใช้ในบ้านได้ (V2H)', en: 'A home in Phanom Sarakham: Sigenergy 10kW 1 Phase with three 9kWh batteries and a 25kW DC EV charger that can feed power from the car back to the home (V2H).' },
    systemSize: '9.1', annualEnergy: '13,650',
    images: ['/projects/8-09-2026/1.webp', '/projects/8-09-2026/2.webp', '/projects/8-09-2026/3.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 10kW 1 Phase' },
      { name: 'Gateway', detail: 'HomePro SP-F' },
      { name: 'Battery', detail: { th: 'Sigenergy 9kWh x 3 ลูก', en: 'Sigenergy 9kWh x 3 units' } },
      { name: 'EV DC Charger', detail: '25kW V2H' },
      { name: 'Solar Panel', detail: { th: 'AIKO 650W x 14 แผง', en: 'AIKO 650W x 14 panels' } }
    ],
    warranty: []
  },
  {
    id: 72, slug: 'hybrid-8kw-battery-16kwh-carport-chachoengsao-72', category: 'residential', date: '2-09-2026',
    title: 'Hybrid 8kW + Battery 16kWh', location: 'ฉะเชิงเทรา',
    description: { th: 'บ้านที่แปลงยาวที่ไฟตกบ่อย ใช้แผงโซลาร์ทำเป็นหลังคาโรงรถ ระบบ Solis Hybrid 8kW พร้อมแบตเตอรี่ 16kWh และตู้สลับไฟอัตโนมัติ', en: 'A home in Plaeng Yao with frequent voltage drops: the panels form a carport roof, with Solis Hybrid 8kW, a 16kWh battery and an automatic transfer switch.' },
    systemSize: '9.17', annualEnergy: '13,755',
    images: ['/projects/2-09-2026/1.webp', '/projects/2-09-2026/2.webp', '/projects/2-09-2026/3.webp', '/projects/2-09-2026/4.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Solis Hybrid 8kW' },
      { name: 'Battery', detail: 'LVTOPSUN G4 16kWh' },
      { name: 'ATS', detail: { th: 'ตู้สลับไฟอัตโนมัติ', en: 'Automatic transfer switch' } },
      { name: 'Solar Panel', detail: { th: 'AIKO 655W x 14 แผง', en: 'AIKO 655W x 14 panels' } }
    ],
    warranty: []
  },
  {
    id: 63, slug: 'sigenergy-10kw-battery-18kwh-ev-charger-bangkok-63', category: 'residential', date: '25-08-2026',
    title: 'Sigenergy 10kW + Battery 18kWh + EV Charger', location: 'กรุงเทพมหานคร',
    description: { th: 'ระบบ Sigenergy 10kW 1 Phase แบตเตอรี่รวม 18kWh พร้อมที่ชาร์จรถไฟฟ้า DC 25kW คุมการใช้ไฟทั้งบ้านในระบบเดียว', en: 'Sigenergy 10kW 1 Phase with 18kWh of batteries and a 25kW DC EV charger, all managed as one system.' },
    systemSize: '9.1', annualEnergy: '13,650',
    images: ['/projects/25-08-2026/1.webp', '/projects/25-08-2026/2.webp', '/projects/25-08-2026/3.webp', '/projects/25-08-2026/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 10kW 1 Phase' },
      { name: 'Battery', detail: { th: 'Sigenergy 9kWh x 2 ลูก', en: 'Sigenergy 9kWh x 2 units' } },
      { name: 'EV DC Charger', detail: '25kW' },
      { name: 'Solar Panel', detail: { th: 'LONGi 650W x 14 แผง', en: 'LONGi 650W x 14 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Controller 10 ปี', en: 'Controller 10 years' },
      { th: 'EV Charger 2 ปี', en: 'EV Charger 2 years' },
      { th: 'แบตเตอรี่ 10 ปี', en: 'Battery 10 years' },
      { th: 'แผง 15-30 ปี', en: 'Panels 15-30 years' },
    ]
  },
  {
    id: 62, slug: 'sigenergy-5kw-battery-9kwh-nonthaburi-62', category: 'residential', date: '12-08-2026',
    title: 'Sigenergy 5kW + Battery 9kWh', location: 'นนทบุรี',
    description: { th: 'ระบบ Sigenergy 5kW 1 Phase พร้อมแบตเตอรี่ 9kWh ใช้ไฟจากแดดตอนกลางวัน เก็บส่วนเกินไว้ใช้ต่อ และมีไฟสำรองเมื่อไฟดับ', en: 'Sigenergy 5kW 1 Phase with a 9kWh battery: solar by day, surplus stored for later, and backup during outages.' },
    systemSize: '6.7', annualEnergy: '10,050',
    images: ['/projects/12-08-2026/1.webp', '/projects/12-08-2026/2.webp', '/projects/12-08-2026/3.webp', '/projects/12-08-2026/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 5kW 1 Phase' },
      { name: 'Gateway', detail: 'Home Single Phase 12K' },
      { name: 'Battery', detail: 'Sigenergy 9kWh' },
      { name: 'Solar Panel', detail: { th: 'AIKO 670W x 10 แผง', en: 'AIKO 670W x 10 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Controller 10 ปี', en: 'Controller 10 years' },
      { th: 'Gateway 2 ปี', en: 'Gateway 2 years' },
      { th: 'แบตเตอรี่ 10 ปี', en: 'Battery 10 years' },
      { th: 'แผง 15-30 ปี', en: 'Panels 15-30 years' },
    ]
  },
  {
    id: 61, slug: 'sigenergy-20kw-battery-9kwh-chonburi-61', category: 'residential', date: '5-08-2026', lead: 3,
    title: 'Sigenergy 20kW + Battery 9kWh', location: 'ชลบุรี',
    description: { th: 'ระบบ Sigenergy 20kW พร้อมแบตเตอรี่ 9kWh ติดแผง 14 แผงบนหลังคาเมทัลชีท ลดค่าไฟและมีไฟสำรอง', en: 'Sigenergy 20kW with a 9kWh battery and 14 panels on a metal-sheet roof, for lower bills and backup power.' },
    systemSize: '9.38', annualEnergy: '14,070',
    images: ['/projects/5-08-2026/1.webp', '/projects/5-08-2026/2.webp', '/projects/5-08-2026/3.webp', '/projects/5-08-2026/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 20kW' },
      { name: 'Gateway', detail: 'Home Single Phase 12K' },
      { name: 'Battery', detail: 'Sigenergy 9kWh' },
      { name: 'Solar Panel', detail: { th: 'AIKO 670W x 14 แผง', en: 'AIKO 670W x 14 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Controller 10 ปี', en: 'Controller 10 years' },
      { th: 'Gateway 2 ปี', en: 'Gateway 2 years' },
      { th: 'แบตเตอรี่ 10 ปี', en: 'Battery 10 years' },
      { th: 'แผง 15-30 ปี', en: 'Panels 15-30 years' },
    ]
  },
  {
    id: 60, slug: 'sigenergy-20kw-3-phase-battery-36kwh-bangkok-60', category: 'residential', date: '3-08-2026', lead: 3,
    title: 'Sigenergy 20kW 3 Phase + Battery 36kWh', location: 'กรุงเทพมหานคร',
    description: { th: 'ระบบ Sigenergy 20kW 3 Phase แบตเตอรี่ 9kWh จำนวน 4 ลูก สำหรับบ้านหลังใหญ่ที่ใช้ไฟมาก', en: 'Sigenergy 20kW 3 Phase with four 9kWh batteries, for a large home with high power use.' },
    systemSize: '22.78', annualEnergy: '34,170',
    images: ['/projects/3-08-2026/1.webp', '/projects/3-08-2026/2.webp', '/projects/3-08-2026/3.webp', '/projects/3-08-2026/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 20kW 3 Phase' },
      { name: 'Gateway', detail: 'C60-2' },
      { name: 'Battery', detail: { th: 'Sigenergy 9kWh x 4 ลูก', en: 'Sigenergy 9kWh x 4 units' } },
      { name: 'Solar Panel', detail: { th: 'AIKO 670W x 34 แผง', en: 'AIKO 670W x 34 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Controller 10 ปี', en: 'Controller 10 years' },
      { th: 'Gateway 2 ปี', en: 'Gateway 2 years' },
      { th: 'แบตเตอรี่ 10 ปี', en: 'Battery 10 years' },
      { th: 'แผง 15-30 ปี', en: 'Panels 15-30 years' },
    ]
  },
  {
    id: 71, slug: 'sigenergy-25kw-3-phase-resort-ev-station-kanchanaburi-71', category: 'hotel', date: '3-08-2026-2',
    title: 'Sigenergy 25kW 3 Phase + EV Station', location: 'กาญจนบุรี',
    description: { th: 'ทับทิมสยาม ริเวอร์แคว รีสอร์ท ติดโซลาร์ 60 แผง แบตเตอรี่ 45kWh ลดค่าไฟและรับมือไฟตกไฟดับ พร้อมเปิดสถานีชาร์จรถไฟฟ้าให้คนทั่วไปใช้ผ่านแอป', en: 'Tubtim Siam River Kwai Resort: 60 panels and 45kWh of batteries to cut bills and ride through outages, plus an EV charging station open to the public through an app.' },
    systemSize: '40.2', annualEnergy: '60,300',
    images: ['/projects/3-08-2026-2/1.webp', '/projects/3-08-2026-2/2.webp', '/projects/3-08-2026-2/3.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 25kW 3 Phase' },
      { name: 'Gateway', detail: 'C120-6' },
      { name: 'Battery', detail: { th: 'Sigenergy 9kWh x 5 ลูก', en: 'Sigenergy 9kWh x 5 units' } },
      { name: 'EV DC Charger', detail: '25kW' },
      { name: 'EV AC Charger', detail: { th: '22kW x 2 ตู้', en: '22kW x 2 units' } },
      { name: 'Solar Panel', detail: { th: 'AIKO 670W x 60 แผง', en: 'AIKO 670W x 60 panels' } }
    ],
    warranty: []
  },
  {
    id: 59, slug: 'sigenergy-10kw-battery-18kwh-bangkok-59', category: 'residential', date: '28-07-2026', lead: 3,
    title: 'Sigenergy 10kW + Battery 18kWh', location: 'กรุงเทพมหานคร',
    description: { th: 'ระบบ Sigenergy 10kW 1 Phase แบตเตอรี่ 9kWh จำนวน 2 ลูก เก็บไฟไว้ใช้กลางคืนและใช้ต่อได้เมื่อไฟดับ', en: 'Sigenergy 10kW 1 Phase with two 9kWh batteries, storing power for the night and for outages.' },
    systemSize: '9.38', annualEnergy: '14,070',
    images: ['/projects/28-07-2026/1.webp', '/projects/28-07-2026/2.webp', '/projects/28-07-2026/3.webp', '/projects/28-07-2026/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 10kW 1 Phase' },
      { name: 'Gateway', detail: 'HomePro SP-F 22K' },
      { name: 'Battery', detail: { th: 'Sigenergy 9kWh x 2 ลูก', en: 'Sigenergy 9kWh x 2 units' } },
      { name: 'Solar Panel', detail: { th: 'AIKO 670W x 14 แผง', en: 'AIKO 670W x 14 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Controller 10 ปี', en: 'Controller 10 years' },
      { th: 'Gateway 2 ปี', en: 'Gateway 2 years' },
      { th: 'แบตเตอรี่ 10 ปี', en: 'Battery 10 years' },
      { th: 'แผง 15-30 ปี', en: 'Panels 15-30 years' },
    ]
  },
  {
    id: 58, slug: 'sigenergy-10kw-battery-9kwh-nakhon-ratchasima-58', category: 'residential', date: '19-07-2026',
    title: 'Sigenergy 10kW + Battery 9kWh', location: 'นครราชสีมา',
    description: { th: 'งานบ้านเราที่โคราช ระบบ Sigenergy 10kW 1 Phase พร้อมแบตเตอรี่ 9kWh ผลิตไฟใช้เองและมีไฟสำรองเมื่อไฟขัดข้อง', en: 'A job in our home province: Sigenergy 10kW 1 Phase with a 9kWh battery, making its own power with backup for outages.' },
    systemSize: '9.1', annualEnergy: '13,650',
    images: ['/projects/19-07-2026/1.webp', '/projects/19-07-2026/2.webp', '/projects/19-07-2026/3.webp', '/projects/19-07-2026/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 10kW 1 Phase' },
      { name: 'Gateway', detail: 'HomePro SP-F 22K' },
      { name: 'Battery', detail: 'Sigenergy 9kWh' },
      { name: 'Solar Panel', detail: { th: 'AIKO 650W x 14 แผง', en: 'AIKO 650W x 14 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Controller 10 ปี', en: 'Controller 10 years' },
      { th: 'Gateway 2 ปี', en: 'Gateway 2 years' },
      { th: 'แบตเตอรี่ 10 ปี', en: 'Battery 10 years' },
      { th: 'แผง 15-30 ปี', en: 'Panels 15-30 years' },
    ]
  },
  {
    id: 57, slug: 'hybrid-8kw-battery-16kwh-nakhon-ratchasima-57', category: 'residential', date: '16-07-2026',
    title: 'Hybrid 8kW + Battery 16kWh', location: 'นครราชสีมา',
    description: { th: 'ระบบ Solis Hybrid On-Off Grid 8kW พร้อมแบตเตอรี่ 16kWh ใช้ไฟจากแดดตอนกลางวัน และสำรองไว้ใช้กลางคืนหรือเมื่อไฟดับ', en: 'Solis Hybrid On-Off Grid 8kW with a 16kWh battery: solar by day, stored power at night or during outages.' },
    systemSize: '9.1', annualEnergy: '13,650',
    images: ['/projects/16-07-2026/1.webp', '/projects/16-07-2026/2.webp', '/projects/16-07-2026/3.webp', '/projects/16-07-2026/4.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Solis Hybrid 8kW' },
      { name: 'Battery', detail: 'LV TOPSUN G4 16kWh' },
      { name: 'Solar Panel', detail: { th: 'AIKO 650W x 14 แผง', en: 'AIKO 650W x 14 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 5 ปี', en: 'Inverter 5 years' },
      { th: 'แบตเตอรี่ 10 ปี', en: 'Battery 10 years' },
      { th: 'แผง 15-30 ปี', en: 'Panels 15-30 years' },
    ]
  },
  {
    id: 70, slug: 'sigenergy-25kw-3-phase-battery-45kwh-ev-charger-ubon-ratchathani-70', category: 'residential', date: '16-07-2026-2',
    title: 'Sigenergy 25kW 3 Phase + Battery 45kWh + EV Charger', location: 'อุบลราชธานี',
    description: { th: 'บ้านและห้องเย็นที่เดชอุดม ระบบ Sigenergy 25kW 3 Phase แบตเตอรี่ 45kWh พร้อมที่ชาร์จรถไฟฟ้า DC 25kW ที่ดึงไฟจากรถกลับมาใช้ในบ้านได้ (V2H)', en: 'A home with a cold room in Det Udom: Sigenergy 25kW 3 Phase with 45kWh of batteries and a 25kW DC EV charger that can feed power from the car back to the home (V2H).' },
    systemSize: '26.2', annualEnergy: '39,300',
    images: ['/projects/16-07-2026-2/1.webp', '/projects/16-07-2026-2/2.webp', '/projects/16-07-2026-2/3.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 25kW 3 Phase' },
      { name: 'Gateway', detail: 'C60-2' },
      { name: 'Battery', detail: { th: 'Sigenergy 9kWh x 5 ลูก', en: 'Sigenergy 9kWh x 5 units' } },
      { name: 'EV DC Charger', detail: '25kW V2H' },
      { name: 'Solar Panel', detail: { th: 'AIKO 655W กว่า 40 แผง', en: 'AIKO 655W, over 40 panels' } }
    ],
    warranty: []
  },
  {
    id: 56, slug: 'sigenergy-on-grid-5kw-pathum-thani-56', category: 'residential', date: '12-07-2026', lead: 3,
    title: 'Sigenergy On-Grid 5kW', location: 'ปทุมธานี',
    description: { th: 'ระบบ Sigenergy On-Grid 5kW ที่ตำบลบางคูวัด ใช้ไฟจากแดดลดค่าไฟช่วงกลางวัน', en: 'Sigenergy On-Grid 5kW in Bang Khu Wat, using solar power to cut daytime electricity bills.' },
    systemSize: '6.7', annualEnergy: '10,050',
    images: ['/projects/12-07-2026/1.webp', '/projects/12-07-2026/2.webp', '/projects/12-07-2026/3.webp', '/projects/12-07-2026/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 5kW 1 Phase' },
      { name: 'Gateway', detail: 'Home Single Phase 12K' },
      { name: 'Solar Panel', detail: { th: 'AIKO 670W x 10 แผง', en: 'AIKO 670W x 10 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Controller 10 ปี', en: 'Controller 10 years' },
      { th: 'Gateway 2 ปี', en: 'Gateway 2 years' },
      { th: 'แผง 15-30 ปี', en: 'Panels 15-30 years' },
    ]
  },
  {
    id: 55, slug: 'sigenergy-25kw-3-phase-ev-charger-nakhon-pathom-55', category: 'residential', date: '7-07-2026', lead: 4,
    title: 'Sigenergy 25kW 3 Phase + EV Charger', location: 'นครปฐม',
    description: { th: 'ระบบ Sigenergy 25kW 3 Phase แบตเตอรี่ 9kWh จำนวน 2 ลูก พร้อมที่ชาร์จรถไฟฟ้า DC 25kW มีไฟใช้ต่อเมื่อไฟดับหรือไฟตก', en: 'Sigenergy 25kW 3 Phase with two 9kWh batteries and a 25kW DC EV charger, keeping power on through outages and voltage drops.' },
    systemSize: '12.06', annualEnergy: '18,090',
    images: ['/projects/7-07-2026/1.webp', '/projects/7-07-2026/2.webp', '/projects/7-07-2026/3.webp', '/projects/7-07-2026/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 25kW 3 Phase' },
      { name: 'Gateway', detail: 'Home 3 Phase 30K' },
      { name: 'Battery', detail: { th: 'Sigenergy 9kWh x 2 ลูก', en: 'Sigenergy 9kWh x 2 units' } },
      { name: 'EV DC Charger', detail: '25kW' },
      { name: 'Solar Panel', detail: { th: 'AIKO 670W x 18 แผง', en: 'AIKO 670W x 18 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Controller 10 ปี', en: 'Controller 10 years' },
      { th: 'Gateway 2 ปี', en: 'Gateway 2 years' },
      { th: 'EV Charger 2 ปี', en: 'EV Charger 2 years' },
      { th: 'แบตเตอรี่ 10 ปี', en: 'Battery 10 years' },
      { th: 'แผง 15-30 ปี', en: 'Panels 15-30 years' },
    ]
  },
  {
    id: 69, slug: 'sigenergy-25kw-3-phase-battery-54kwh-tofu-nakhon-pathom-69', category: 'commercial', date: '3-07-2026',
    title: 'Sigenergy 25kW 3 Phase + Battery 54kWh', location: 'นครปฐม',
    description: { th: 'ร้านเต้าหู้ต้ามู่ เพิ่มระบบ Sigenergy 25kW และแบตเตอรี่ 54kWh ทำงานร่วมกับโซลาร์ชุดเดิม ให้การผลิตเดินต่อได้เมื่อไฟขัดข้อง', en: 'Ta Mu tofu makers added Sigenergy 25kW and 54kWh of batteries alongside their existing solar, so production keeps going when the grid fails.' },
    systemSize: '12.06', annualEnergy: '18,090',
    images: ['/projects/3-07-2026/1.webp', '/projects/3-07-2026/2.webp', '/projects/3-07-2026/3.webp', '/projects/3-07-2026/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 25kW' },
      { name: 'Gateway', detail: 'C60-2' },
      { name: 'Battery', detail: { th: 'Sigenergy 9kWh x 6 ลูก', en: 'Sigenergy 9kWh x 6 units' } },
      { name: 'Solar Panel', detail: { th: 'AIKO 670W x 18 แผง', en: 'AIKO 670W x 18 panels' } }
    ],
    warranty: []
  },
  {
    id: 68, slug: 'sigenergy-10kw-battery-9kwh-smart-home-chiang-mai-68', category: 'residential', date: '29-06-2026',
    title: 'Sigenergy 10kW + Battery 9kWh', location: 'เชียงใหม่',
    description: { th: 'บ้านย่านสันทราย-แม่โจ้ ระบบ Sigenergy 10kW 1 Phase แบตเตอรี่ 9kWh ต่อกับ Smart Home และตั้งชาร์จรถไฟฟ้าอัตโนมัติจากไฟโซลาร์', en: 'A home in the San Sai and Mae Jo area: Sigenergy 10kW 1 Phase with a 9kWh battery, linked to a smart home that charges the car automatically.' },
    systemSize: '6.7', annualEnergy: '10,050',
    images: ['/projects/29-06-2026/1.webp', '/projects/29-06-2026/2.webp', '/projects/29-06-2026/3.webp', '/projects/29-06-2026/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 10kW 1 Phase' },
      { name: 'Gateway', detail: 'HomePro SP-F' },
      { name: 'Battery', detail: 'Sigenergy 9kWh' },
      { name: 'Solar Panel', detail: { th: 'AIKO 670W x 10 แผง', en: 'AIKO 670W x 10 panels' } }
    ],
    warranty: []
  },
  {
    id: 67, slug: 'sigenergy-10kw-3-phase-ev-charger-pak-chong-67', category: 'residential', date: '1-06-2026',
    title: 'Sigenergy 10kW 3 Phase + EV Charger', location: 'นครราชสีมา',
    description: { th: 'บ้านที่ปากช่อง ระบบ Sigenergy 10kW 3 Phase แบตเตอรี่ 9kWh จำนวน 2 ลูก พร้อมที่ชาร์จรถไฟฟ้า DC 25kW ใช้แดดส่วนเกินชาร์จรถ', en: 'A home in Pak Chong: Sigenergy 10kW 3 Phase with two 9kWh batteries and a 25kW DC EV charger that runs on surplus solar.' },
    systemSize: '9', annualEnergy: '13,500',
    images: ['/projects/1-06-2026/1.webp', '/projects/1-06-2026/2.webp', '/projects/1-06-2026/3.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 10kW 3 Phase' },
      { name: 'Gateway', detail: 'C60-2' },
      { name: 'Battery', detail: { th: 'Sigenergy 9kWh x 2 ลูก', en: 'Sigenergy 9kWh x 2 units' } },
      { name: 'EV DC Charger', detail: '25kW V2X' },
      { name: 'Solar Panel', detail: { th: 'Neo Star 500W x 18 แผง', en: 'Neo Star 500W x 18 panels' } }
    ],
    warranty: []
  },
  {
    id: 81, slug: 'sigenergy-20kw-battery-27kwh-ev-charger-bang-bua-thong-nonthaburi-81', category: 'residential', date: '19-05-2026',
    title: 'Sigenergy 20kW + Battery 27kWh + EV Charger', location: 'นนทบุรี',
    description: { th: 'บ้านลูกค้าประจำย่านบางบัวทอง ระบบ Sigenergy 20kW แบตเตอรี่ 9kWh จำนวน 3 ลูก ชาร์จรถไฟฟ้าที่บ้านและดึงไฟจากรถกลับมาใช้ได้', en: 'A returning customer in Bang Bua Thong: Sigenergy 20kW with three 9kWh batteries, home EV charging and power back from the car.' },
    systemSize: '21.44', annualEnergy: '32,160',
    images: ['/projects/19-05-2026/1.webp', '/projects/19-05-2026/2.webp', '/projects/19-05-2026/3.webp', '/projects/19-05-2026/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 20kW' },
      { name: 'Gateway', detail: 'C60-2' },
      { name: 'Battery', detail: { th: 'Sigenergy 9kWh x 3 ลูก', en: 'Sigenergy 9kWh x 3 units' } },
      { name: 'EV DC Charger', detail: { th: '25kW จ่ายไฟจากรถกลับเข้าบ้านได้', en: '25kW, can feed the house from the car' } },
      { name: 'Solar Panel', detail: { th: 'AIKO Comet 3 670W x 32 แผง', en: 'AIKO Comet 3 670W x 32 panels' } }
    ],
    warranty: []
  },
  {
    id: 80, slug: 'sigenergy-10kw-battery-9kwh-wall-mount-prawet-bangkok-80', category: 'residential', date: '20-04-2026',
    title: { th: 'Sigenergy 10kW + Battery 9kWh แขวนผนัง', en: 'Wall-Mounted Sigenergy 10kW + Battery 9kWh' }, location: 'กรุงเทพมหานคร',
    description: { th: 'บ้านย่านประเวศ แขวนชุด Sigenergy ไว้บนผนังเพื่อประหยัดพื้นที่ มี Optimizer ช่วยเมื่อแผงบางแผงโดนเงา', en: 'A home in Prawet with the Sigenergy unit hung on the wall to save floor space, and optimizers for panels that catch shade.' },
    systemSize: '9.38', annualEnergy: '14,070',
    images: ['/projects/20-04-2026/1.webp', '/projects/20-04-2026/2.webp', '/projects/20-04-2026/3.webp', '/projects/20-04-2026/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 10kW 1 Phase' },
      { name: 'Gateway', detail: 'Home 12K' },
      { name: 'Battery', detail: 'Sigenergy 9kWh' },
      { name: 'Optimizer', detail: 'AndSolar' },
      { name: 'Solar Panel', detail: { th: 'AIKO Comet 3N72 670W x 14 แผง', en: 'AIKO Comet 3N72 670W x 14 panels' } }
    ],
    warranty: []
  },
  {
    id: 78, slug: 'sigenergy-10kw-3-phase-battery-15kwh-ev-charger-chonburi-78', category: 'residential', date: '20-03-2026',
    title: 'Sigenergy 10kW 3 Phase + Battery 15kWh', location: 'ชลบุรี',
    description: { th: 'บ้านที่ชลบุรี ระบบ Sigenergy 10kW 3 Phase แบตเตอรี่รวม 15kWh มีที่ชาร์จรถไฟฟ้า 11kW และเผื่อระบบดึงไฟจากรถกลับมาใช้ในบ้านในอนาคต', en: 'A Chonburi home with Sigenergy 10kW 3 Phase, 15kWh of battery and an 11kW EV charger, ready for vehicle-to-home power later.' },
    systemSize: '9.38', annualEnergy: '14,070',
    images: ['/projects/20-03-2026/1.webp', '/projects/20-03-2026/2.webp', '/projects/20-03-2026/3.webp', '/projects/20-03-2026/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 10kW 3 Phase' },
      { name: 'Gateway', detail: '30kW 3 Phase' },
      { name: 'Battery', detail: { th: 'Sigenergy 9kWh + 6kWh', en: 'Sigenergy 9kWh + 6kWh' } },
      { name: 'EV AC Charger', detail: '11kW' },
      { name: 'Solar Panel', detail: { th: 'AIKO 670W x 14 แผง', en: 'AIKO 670W x 14 panels' } }
    ],
    warranty: []
  },
  {
    id: 79, slug: 'sigenergy-10kw-battery-9kwh-east-west-roof-bangkok-79', category: 'residential', date: '18-03-2026',
    title: { th: 'Sigenergy 10kW + Battery 9kWh หลังคาตะวันออก-ตก', en: 'Sigenergy 10kW + Battery 9kWh, East-West Roof' }, location: 'กรุงเทพมหานคร',
    description: { th: 'บ้านย่านจตุโชติ วางแผงสองฝั่งหลังคา ทิศตะวันออกและตะวันตก ผลิตไฟได้ตั้งแต่เช้าถึงเย็น พร้อมตะแกรงกันนกใต้แผง', en: 'A home in the Chatuchot area with panels on both the east and west sides of the roof, producing from morning to evening, with bird netting underneath.' },
    systemSize: '6.7', annualEnergy: '10,050',
    images: ['/projects/18-03-2026/1.webp', '/projects/18-03-2026/2.webp', '/projects/18-03-2026/3.webp', '/projects/18-03-2026/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 10kW 1 Phase' },
      { name: 'Gateway', detail: 'HomeMax' },
      { name: 'Battery', detail: 'Sigenergy 9kWh' },
      { name: 'Solar Panel', detail: { th: 'AIKO Comet 3 N72 670W x 10 แผง', en: 'AIKO Comet 3 N72 670W x 10 panels' } }
    ],
    warranty: []
  },
  {
    id: 82, slug: 'hybrid-solis-6kw-battery-16kwh-koi-pond-chonburi-82', category: 'residential', date: '10-03-2026',
    title: 'Hybrid Solis 6kW + Battery 16kWh', location: 'ชลบุรี',
    description: { th: 'บ้านเลี้ยงปลาคาร์ฟ แยกวงจรสำรองไฟให้ทั้งตัวบ้านและบ่อปลา ไฟดับปลาก็ยังปลอดภัย', en: 'A home with a koi pond: separate backup circuits for the house and the pond keep the fish safe when the grid is down.' },
    systemSize: '6.5', annualEnergy: '9,750', payback: '4-5',
    images: ['/projects/10-03-2026/1.webp', '/projects/10-03-2026/2.webp', '/projects/10-03-2026/3.webp', '/projects/10-03-2026/4.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Solis Hybrid 6kW' },
      { name: 'Battery', detail: 'LVTOPSUN 16kWh' },
      { name: 'Solar Panel', detail: { th: 'AIKO 650W x 10 แผง', en: 'AIKO 650W x 10 panels' } }
    ],
    warranty: [
      { th: 'แบตเตอรี่ 7 ปี', en: 'Battery 7 years' },
    ]
  },
  {
    id: 88, slug: 'sigenergy-10kw-battery-9kwh-ev-charger-sai-mai-bangkok-88', category: 'residential', date: '5-03-2026',
    title: 'Sigenergy 10kW + Battery 9kWh + EV Charger', location: 'กรุงเทพมหานคร',
    description: { th: 'บ้านย่านสายไหม ถอดอินเวอร์เตอร์เดิมออก ใช้แผงเดิม 7.5 kWp ต่อกับ Sigenergy 10kW พร้อมที่ชาร์จรถไฟฟ้าที่ดึงไฟกลับมาใช้ในบ้านได้', en: 'A home in Sai Mai: the old inverter came out, the existing 7.5 kWp of panels stayed, now running on Sigenergy 10kW with two-way EV charging.' },
    systemSize: '7.5', annualEnergy: '11,250',
    images: ['/projects/5-03-2026/1.webp', '/projects/5-03-2026/2.webp', '/projects/5-03-2026/3.webp', '/projects/5-03-2026/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 10kW 1 Phase' },
      { name: 'Gateway', detail: 'HomePro' },
      { name: 'Battery', detail: 'Sigenergy 9kWh' },
      { name: 'EV DC Charger', detail: { th: '25kW จ่ายไฟจากรถกลับเข้าบ้านได้', en: '25kW, can feed the house from the car' } },
      { name: 'Solar Panel', detail: { th: 'ใช้แผงเดิมของบ้าน 7.5 kWp', en: 'Existing 7.5 kWp panels kept' } }
    ],
    warranty: []
  },
  {
    id: 87, slug: 'sigenergy-50kw-battery-99kwh-ev-charger-chonburi-87', category: 'residential', date: '16-02-2026',
    title: 'Sigenergy 50kW + Battery 99kWh + EV Charger', location: 'ชลบุรี',
    description: { th: 'บ้านหลังใหญ่ที่ชลบุรี ใช้เครื่อง 25kW สองชุด แบตเตอรี่ 9kWh จำนวน 11 ลูก สำรองไฟใช้ได้ทั้งคืน และดึงไฟจากรถกลับมาใช้ในบ้านได้', en: 'A large Chonburi home with two 25kW units and eleven 9kWh batteries for all-night backup, plus power back from the EV.' },
    systemSize: '26.8', annualEnergy: '40,200',
    images: ['/projects/16-02-2026/1.webp', '/projects/16-02-2026/2.webp', '/projects/16-02-2026/3.webp', '/projects/16-02-2026/4.webp'],
    equipment: [
      { name: 'Controller', detail: { th: 'Sigen 25kW x 2 เครื่อง', en: 'Sigen 25kW x 2 units' } },
      { name: 'Gateway', detail: 'C60-2' },
      { name: 'Battery', detail: { th: 'Sigenergy 9kWh x 11 ลูก', en: 'Sigenergy 9kWh x 11 units' } },
      { name: 'EV DC Charger', detail: { th: 'จ่ายไฟจากรถกลับเข้าบ้านได้', en: 'Can feed the house from the car' } },
      { name: 'Optimizer', detail: 'AndSolar' },
      { name: 'Solar Panel', detail: { th: 'AIKO Comet 3 670W x 40 แผง', en: 'AIKO Comet 3 670W x 40 panels' } }
    ],
    warranty: []
  },
  {
    id: 84, slug: 'sigenergy-10kw-battery-36kwh-ev-charger-khon-kaen-84', category: 'residential', date: '10-02-2026',
    title: 'Sigenergy 10kW + Battery 36kWh + EV Charger', location: 'ขอนแก่น',
    description: { th: 'บ้านที่อำเภอหนองเรือ เปลี่ยนจากระบบ Hybrid เดิมเป็น Sigenergy 10kW แบตเตอรี่ 9kWh จำนวน 4 ลูก และดึงไฟจากรถไฟฟ้ากลับมาใช้ในบ้านได้', en: 'A home in Nong Ruea upgraded from an older hybrid system to Sigenergy 10kW with four 9kWh batteries and power back from the EV.' },
    systemSize: '11.79', annualEnergy: '17,685',
    images: ['/projects/10-02-2026/1.webp', '/projects/10-02-2026/2.webp', '/projects/10-02-2026/3.webp', '/projects/10-02-2026/4.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen 10kW 1 Phase' },
      { name: 'Battery', detail: { th: 'Sigenergy 9kWh x 4 ลูก', en: 'Sigenergy 9kWh x 4 units' } },
      { name: 'EV DC Charger', detail: { th: '25kW จ่ายไฟจากรถกลับเข้าบ้านได้', en: '25kW, can feed the house from the car' } },
      { name: 'Solar Panel', detail: { th: 'AIKO 655W x 18 แผง', en: 'AIKO 655W x 18 panels' } }
    ],
    warranty: []
  },
  {
    id: 83, slug: 'sigenergy-25kw-ev-chargers-office-rayong-83', category: 'commercial', date: '30-01-2026',
    title: { th: 'Sigenergy 25kW + ที่ชาร์จรถ 4 คัน', en: 'Sigenergy 25kW + 4 EV Chargers' }, location: 'ระยอง',
    description: { th: 'บริษัทไอทีที่ระยอง ติดแผง 60 แผง สำรองไฟไม่ให้คอมพิวเตอร์ดับ และชาร์จรถไฟฟ้าพร้อมกันได้ 4 คัน', en: 'An IT company in Rayong: 60 panels, backup that keeps the computers on, and charging for four EVs at once.' },
    systemSize: '39.3', annualEnergy: '58,950',
    images: ['/projects/30-01-2026/1.webp', '/projects/30-01-2026/2.webp', '/projects/30-01-2026/3.webp', '/projects/30-01-2026/4.webp', '/projects/30-01-2026/5.webp'],
    equipment: [
      { name: 'Controller', detail: 'SigenStor 25kW' },
      { name: 'EV DC Charger', detail: { th: 'จ่ายไฟจากรถกลับเข้าอาคารได้', en: 'Can feed the building from the car' } },
      { name: 'EV AC Charger', detail: { th: '3 เครื่อง', en: '3 units' } },
      { name: 'Optimizer', detail: 'AndSolar' },
      { name: 'Solar Panel', detail: { th: 'AIKO 655W x 60 แผง', en: 'AIKO 655W x 60 panels' } }
    ],
    warranty: []
  },
  {
    id: 85, slug: 'solis-10kw-battery-16kwh-farm-khon-kaen-85', category: 'residential', date: '27-01-2026',
    title: { th: 'ชุดนอนนา Solis 10kW + Battery 16kWh', en: 'Farm Set: Solis 10kW + Battery 16kWh' }, location: 'ขอนแก่น',
    description: { th: 'ชุดนอนนาที่อำเภอแวงใหญ่ ประกอบมาเป็นชุดบนโครงพร้อมติดตั้ง มีตู้สลับไฟอัตโนมัติ (ATS) และเบรกเกอร์ครบ', en: 'A farm set in Waeng Yai, pre-assembled on its own frame, with an automatic transfer switch (ATS) and breakers.' },
    systemSize: '10.4', annualEnergy: '15,600',
    images: ['/projects/27-01-2026/1.webp', '/projects/27-01-2026/2.webp', '/projects/27-01-2026/3.webp', '/projects/27-01-2026/4.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Solis 10kW' },
      { name: 'Battery', detail: 'LVTOPSUN 16kWh' },
      { name: 'ATS', detail: { th: 'ตู้สลับไฟอัตโนมัติ', en: 'Automatic transfer switch' } },
      { name: 'Solar Panel', detail: { th: 'AIKO 650W x 16 แผง', en: 'AIKO 650W x 16 panels' } }
    ],
    warranty: []
  },
  {
    id: 54, slug: 'hybrid-5kw-battery-9kwh-chiang-mai-54', category: 'residential', date: '15-01-2026', lead: 5, skip: 2,
    title: 'Hybrid 5kW + Battery 9kWh', location: 'เชียงใหม่',
    description: { th: 'บ้านสวนที่เชียงใหม่ ระบบ Solis Hybrid On-Off Grid 5kW พร้อมแบตเตอรี่ 9kWh และ Optimizer ใช้ไฟได้ทั้งกลางวันและกลางคืน', en: 'A garden home in Chiang Mai: Solis Hybrid On-Off Grid 5kW with a 9kWh battery and optimizers, powered day and night.' },
    systemSize: '6.5', annualEnergy: '9,750',
    images: ['/projects/15-01-2026/1.webp', '/projects/15-01-2026/2.webp', '/projects/15-01-2026/3.webp', '/projects/15-01-2026/4.webp', '/projects/15-01-2026/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Solis Hybrid On-Off Grid 5kW 1 Phase' },
      { name: 'Gateway', detail: 'Home Single Phase 12K' },
      { name: 'Battery', detail: 'Sigenergy 9kWh' },
      { name: 'Optimizer', detail: 'AndSolar' },
      { name: 'Solar Panel', detail: { th: 'AIKO 650W x 10 แผง', en: 'AIKO 650W x 10 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Controller 10 ปี', en: 'Controller 10 years' },
      { th: 'Gateway 2 ปี', en: 'Gateway 2 years' },
      { th: 'แบตเตอรี่ 10 ปี', en: 'Battery 10 years' },
      { th: 'Optimizer 25 ปี', en: 'Optimizers 25 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 1, slug: 'hybrid-5kw-smart-optimizer-uttaradit-1', category: 'residential', date: '21-02-2025', lead: 4,
    title: 'Hybrid 5kW + Smart Optimizer', location: 'อุตรดิตถ์',
    description: { th: 'ระบบ Hybrid 5kW On-Off Grid พร้อม Smart Optimizer ดูการทำงานรายแผงได้ มีระบบ Rapid Shutdown และสำรองไฟขณะไฟดับ', en: 'Hybrid 5kW On-Off Grid system with Smart Optimizers for panel-level monitoring, Rapid Shutdown, and backup power during outages.' },
    systemSize: '7', annualEnergy: '10,500', costSaving: '3,000 - 3,500', payback: '4-5',
    images: ['/projects/21-02-2025/1.webp', '/projects/21-02-2025/2.webp', '/projects/21-02-2025/3.webp', '/projects/21-02-2025/4.webp', '/projects/21-02-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Hybrid On-Off Grid 5kW' },
      { name: 'Battery', detail: 'LFP 15 kWh' },
      { name: 'Optimizer', detail: { th: 'Smart Optimizer 700W x 10 ตัว', en: 'Smart Optimizer 700W x 10 units' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 5 ปี', en: 'Inverter 5 years' },
      { th: 'แบตเตอรี่ 7 ปี', en: 'Battery 7 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 2, slug: 'on-grid-5kw-huawei-nonthaburi-2', category: 'residential', date: '26-4-2025',
    title: 'On-Grid 5kW Huawei', location: 'นนทบุรี',
    description: { th: 'ระบบ On-Grid 5kW ติดตั้งบนหลังคาบ้าน ลดค่าไฟกลางวันได้ 3,000-3,500 บาท/เดือน', en: 'On-Grid 5kW rooftop system for a home, cutting daytime electricity bills by 3,000-3,500 THB/month.' },
    systemSize: '5', annualEnergy: '7,500', costSaving: '3,000 - 3,500', payback: '4',
    images: ['/projects/26-4-2025/1.webp', '/projects/26-4-2025/2.webp', '/projects/26-4-2025/3.webp', '/projects/26-4-2025/4.webp', '/projects/26-4-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Huawei 5kW' },
      { name: 'Solar Panel', detail: 'Longi 580W' }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 10 ปี', en: 'Inverter 10 years' },
      { th: 'แผง 10-30 ปี', en: 'Panels 10-30 years' },
    ]
  },
  {
    id: 3, slug: 'hybrid-10kw-3-phase-optimizer-nakhon-ratchasima-3', category: 'residential', date: '28-4-2025',
    title: 'Hybrid 10kW 3 Phase + Optimizer', location: 'นครราชสีมา',
    description: { th: 'ระบบ Hybrid 10kW 3 Phase พร้อม Optimizer และแบตเตอรี่ 16kWh ลดค่าไฟได้ 7,000-7,500 บาท/เดือน', en: 'Hybrid 10kW 3 Phase system with Optimizers and a 16kWh battery, cutting electricity bills by 7,000-7,500 THB/month.' },
    systemSize: '10', annualEnergy: '15,000', costSaving: '7,000 - 7,500', payback: '4-5',
    images: ['/projects/28-4-2025/1.webp', '/projects/28-4-2025/2.webp', '/projects/28-4-2025/3.webp', '/projects/28-4-2025/4.webp', '/projects/28-4-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Deye 10kW 3 Phase' },
      { name: 'Battery', detail: 'KB Energy Storage 16kWh' },
      { name: 'Optimizer', detail: 'Deye Optimizer' },
      { name: 'Solar Panel', detail: 'Longi 625W' }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 10 ปี', en: 'Inverter 10 years' },
      { th: 'แบตเตอรี่ 5 ปี', en: 'Battery 5 years' },
      { th: 'แผง 10-30 ปี', en: 'Panels 10-30 years' },
    ]
  },
  {
    id: 4, slug: 'on-grid-5kw-deye-nakhon-ratchasima-4', category: 'residential', date: '30-04-2025',
    title: 'On-Grid 5kW Deye', location: 'นครราชสีมา',
    description: { th: 'ระบบ On-Grid 5kW สำหรับบ้านพักอาศัย ลดค่าไฟกลางวันได้ 3,000-3,500 บาท/เดือน', en: 'On-Grid 5kW system for a home, cutting daytime electricity bills by 3,000-3,500 THB/month.' },
    systemSize: '5', annualEnergy: '7,500', costSaving: '3,000 - 3,500', payback: '4',
    images: ['/projects/30-04-2025/1.webp', '/projects/30-04-2025/2.webp', '/projects/30-04-2025/3.webp', '/projects/30-04-2025/4.webp', '/projects/30-04-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Deye 5kW 1 Phase' },
      { name: 'Solar Panel', detail: 'Longi 625W' }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 10 ปี', en: 'Inverter 10 years' },
      { th: 'แผง 10-30 ปี', en: 'Panels 10-30 years' },
    ]
  },
  {
    id: 5, slug: 'hybrid-5kw-battery-16kwh-khon-kaen-5', category: 'residential', date: '2-05-2025',
    title: 'Off-Grid 5kW + Battery 16kWh', location: 'ขอนแก่น',
    description: { th: 'บ้านที่อำเภอภูเวียง ใช้ระบบ Off-Grid 5kW พร้อมแบตเตอรี่ 16kWh กลางวันเปิดแอร์ได้ 2-3 ตัว กลางคืนเปิดแอร์ 1 ตัวได้ถึงเช้า', en: 'A home in Phu Wiang on a 5kW Off-Grid system with a 16kWh battery: 2-3 air conditioners by day, one through the night.' },
    systemSize: '5', annualEnergy: '7,500',
    images: ['/projects/2-05-2025/1.webp', '/projects/2-05-2025/2.webp', '/projects/2-05-2025/3.webp', '/projects/2-05-2025/4.webp', '/projects/2-05-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Deye 5kW 1 Phase' },
      { name: 'Battery', detail: 'KB Energy Storage 16kWh' },
      { name: 'Solar Panel', detail: 'Longi 625W' }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 10 ปี', en: 'Inverter 10 years' },
      { th: 'แบตเตอรี่ 5 ปี', en: 'Battery 5 years' },
      { th: 'แผง 10-30 ปี', en: 'Panels 10-30 years' },
    ]
  },
  {
    id: 6, slug: 'hybrid-100kw-factory-samut-prakan-6', category: 'industrial', date: '5-05-2025',
    title: { th: 'Hybrid 100kW โรงงาน', en: 'Hybrid 100kW Factory' }, location: 'สมุทรปราการ',
    description: { th: 'ระบบ Hybrid 100kW สำหรับโรงงาน พร้อมระบบ Peak Shaving ลดค่าไฟได้ 90,000-100,000 บาท/เดือน', en: 'Hybrid 100kW system for a factory with Peak Shaving, cutting electricity bills by 90,000-100,000 THB/month.' },
    systemSize: '100', annualEnergy: '150,000', costSaving: '90,000 - 100,000', payback: '4-5',
    images: ['/projects/5-05-2025/1.webp', '/projects/5-05-2025/2.webp', '/projects/5-05-2025/3.webp', '/projects/5-05-2025/4.webp', '/projects/5-05-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: { th: 'Deye 20kW 3 Phase x 5 เครื่อง', en: 'Deye 20kW 3 Phase x 5 units' } },
      { name: 'Battery', detail: { th: 'KB Energy Storage 16kWh x 16 ลูก', en: 'KB Energy Storage 16kWh x 16 units' } },
      { name: 'Solar Panel', detail: 'JA Solar 630W' }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 10 ปี', en: 'Inverter 10 years' },
      { th: 'แบตเตอรี่ 5 ปี', en: 'Battery 5 years' },
      { th: 'แผง 10-30 ปี', en: 'Panels 10-30 years' },
    ]
  },
  {
    id: 7, slug: 'hybrid-5kw-temple-nakhon-ratchasima-7', category: 'commercial', date: '7-05-2025', lead: 5,
    title: { th: 'Hybrid 5kW วัด', en: 'Hybrid 5kW Temple' }, location: 'นครราชสีมา',
    description: { th: 'ระบบ Hybrid 5kW สำหรับวัด พร้อมแบตเตอรี่ 16kWh ลดค่าไฟได้ 3,000-3,500 บาท/เดือน', en: 'Hybrid 5kW system for a temple with a 16kWh battery, cutting electricity bills by 3,000-3,500 THB/month.' },
    systemSize: '5', annualEnergy: '7,500', costSaving: '3,000 - 3,500', payback: '4-5',
    images: ['/projects/7-05-2025/1.webp', '/projects/7-05-2025/2.webp', '/projects/7-05-2025/3.webp', '/projects/7-05-2025/4.webp', '/projects/7-05-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Deye 5kW 1 Phase' },
      { name: 'Battery', detail: 'KB Energy Storage 16kWh' },
      { name: 'Solar Panel', detail: 'Longi Hi-MO X10 645W' }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 10 ปี', en: 'Inverter 10 years' },
      { th: 'แบตเตอรี่ 5 ปี', en: 'Battery 5 years' },
      { th: 'แผง 10-30 ปี', en: 'Panels 10-30 years' },
    ]
  },
  {
    id: 8, slug: 'hybrid-10kw-battery-20kwh-nakhon-ratchasima-8', category: 'residential', date: '9-05-2025',
    title: 'Hybrid 10kW + Battery 20kWh', location: 'นครราชสีมา',
    description: { th: 'ระบบ Hybrid 10kW พร้อมแบตเตอรี่ 20kWh และระบบ Backup ลดค่าไฟได้ 7,000-7,500 บาท/เดือน', en: 'Hybrid 10kW system with a 20kWh battery and backup power, cutting electricity bills by 7,000-7,500 THB/month.' },
    systemSize: '11.25', annualEnergy: '16,875', costSaving: '7,000 - 7,500', payback: '4-5',
    images: ['/projects/9-05-2025/1.webp', '/projects/9-05-2025/2.webp', '/projects/9-05-2025/3.webp', '/projects/9-05-2025/4.webp', '/projects/9-05-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Deye 10kW 1 Phase' },
      { name: 'Battery', detail: 'LVtopsun 20kWh' },
      { name: 'Solar Panel', detail: { th: 'Longi 625W x 18 แผง', en: 'Longi 625W x 18 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 10 ปี', en: 'Inverter 10 years' },
      { th: 'แบตเตอรี่ 7 ปี', en: 'Battery 7 years' },
      { th: 'แผง 10-30 ปี', en: 'Panels 10-30 years' },
    ]
  },
  {
    id: 9, slug: 'hybrid-8kw-battery-20kwh-bangkok-9', category: 'hotel', date: '12-05-2025',
    title: 'On-Grid 50kW Huawei', location: 'กรุงเทพมหานคร',
    description: { th: 'โรงแรมในกรุงเทพฯ ติดระบบ On-Grid 50kW แผง 90 แผง พร้อม Optimizer ทุกคู่แผง ลดค่าไฟช่วงกลางวันได้ 29,000-33,000 บาท/เดือน', en: 'A Bangkok hotel with a 50kW On-Grid system: 90 panels with an optimizer for every pair, cutting daytime bills by 29,000-33,000 THB/month.' },
    systemSize: '56.25', annualEnergy: '84,375', costSaving: '29,000 - 33,000', payback: '4-5',
    images: ['/projects/12-05-2025/1.webp', '/projects/12-05-2025/2.webp', '/projects/12-05-2025/3.webp', '/projects/12-05-2025/4.webp', '/projects/12-05-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Huawei 50kW 3 Phase' },
      { name: 'Optimizer', detail: { th: 'Huawei x 45 ตัว', en: 'Huawei x 45 units' } },
      { name: 'Solar Panel', detail: { th: 'Longi 625W x 90 แผง', en: 'Longi 625W x 90 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 10 ปี', en: 'Inverter 10 years' },
      { th: 'Optimizer 25 ปี', en: 'Optimizer 25 years' },
      { th: 'แผง 10-30 ปี', en: 'Panels 10-30 years' },
    ]
  },
  {
    id: 10, slug: 'hybrid-6kw-battery-15kwh-nonthaburi-10', category: 'commercial', date: '14-05-2025',
    title: { th: 'On-Grid 5kW Huawei สำนักงาน', en: 'On-Grid 5kW Huawei for an Office' }, location: 'นนทบุรี',
    description: { th: 'สำนักงานในนนทบุรี ติดระบบ On-Grid 5kW ใช้ไฟจากหลังคาในเวลาทำงาน ลดค่าไฟช่วงกลางวันได้ 3,000-3,500 บาท/เดือน', en: 'An office in Nonthaburi with a 5kW On-Grid system, using rooftop power in working hours and cutting daytime bills by 3,000-3,500 THB/month.' },
    systemSize: '5', annualEnergy: '7,500', costSaving: '3,000 - 3,500', payback: '4-5',
    images: ['/projects/14-05-2025/1.webp', '/projects/14-05-2025/2.webp', '/projects/14-05-2025/3.webp', '/projects/14-05-2025/4.webp', '/projects/14-05-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Huawei 5kW 1 Phase' },
      { name: 'Solar Panel', detail: 'Longi 565W' }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 10 ปี', en: 'Inverter 10 years' },
      { th: 'แผง 10-30 ปี', en: 'Panels 10-30 years' },
    ]
  },
  {
    id: 11, slug: 'hybrid-8kw-battery-20kwh-nakhon-pathom-11', category: 'residential', date: '2-06-2025',
    title: 'Hybrid 8kW + Battery 15kWh', location: 'นครปฐม',
    description: { th: 'ระบบ Hybrid 8kW พร้อมแบตเตอรี่ 15kWh และระบบสำรองไฟทั้งระบบ', en: 'Hybrid 8kW system with a 15kWh battery and whole-system backup power.' },
    systemSize: '11.7', annualEnergy: '17,550', costSaving: '4,000 - 4,500', payback: '4-5',
    images: ['/projects/2-06-2025/1.webp', '/projects/2-06-2025/2.webp', '/projects/2-06-2025/3.webp', '/projects/2-06-2025/4.webp', '/projects/2-06-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Solis 8kW 1 Phase' },
      { name: 'Battery', detail: 'LVtopsun 15kWh' },
      { name: 'Solar Panel', detail: { th: 'Longi Hi-MO X10 650W x 18 แผง', en: 'Longi Hi-MO X10 650W x 18 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 5 ปี', en: 'Inverter 5 years' },
      { th: 'แบตเตอรี่ 7 ปี', en: 'Battery 7 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 12, slug: 'hybrid-6kw-battery-15kwh-sing-buri-12', category: 'residential', date: '9-06-2025',
    title: 'Hybrid 8kW + Battery 20kWh', location: 'สิงห์บุรี',
    description: { th: 'ระบบ Hybrid 8kW พร้อมแบตเตอรี่ 20kWh และระบบ Backup ลดค่าไฟได้ 4,000-4,500 บาท/เดือน', en: 'Hybrid 8kW system with a 20kWh battery and backup power, cutting electricity bills by 4,000-4,500 THB/month.' },
    systemSize: '8.82', annualEnergy: '13,230', costSaving: '4,000 - 4,500', payback: '4-5',
    images: ['/projects/9-06-2025/1.webp', '/projects/9-06-2025/2.webp', '/projects/9-06-2025/3.webp', '/projects/9-06-2025/4.webp', '/projects/9-06-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Solis 8kW 1 Phase' },
      { name: 'Battery', detail: { th: 'LVtopsun 10kWh x 2 ลูก', en: 'LVtopsun 10kWh x 2 units' } },
      { name: 'Solar Panel', detail: { th: 'Jinko 630W x 14 แผง', en: 'Jinko 630W x 14 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 5 ปี', en: 'Inverter 5 years' },
      { th: 'แบตเตอรี่ 7 ปี', en: 'Battery 7 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 13, slug: 'hybrid-5kw-deye-lopburi-13', category: 'residential', date: '23-06-2025',
    title: 'Hybrid 5kW Deye', location: 'ลพบุรี',
    description: { th: 'ระบบ Hybrid 5kW พร้อมแบตเตอรี่ 10kWh และระบบสำรองไฟ ลดค่าไฟได้ 3,000-3,500 บาท/เดือน', en: 'Hybrid 5kW system with a 10kWh battery and backup power, cutting electricity bills by 3,000-3,500 THB/month.' },
    systemSize: '6.25', annualEnergy: '9,375', costSaving: '3,000 - 3,500', payback: '4-5',
    images: ['/projects/23-06-2025/1.webp', '/projects/23-06-2025/2.webp', '/projects/23-06-2025/3.webp', '/projects/23-06-2025/4.webp', '/projects/23-06-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Deye 5kW 1 Phase' },
      { name: 'Battery', detail: 'LVtopsun 10kWh' },
      { name: 'Solar Panel', detail: { th: 'Longi 625W x 10 แผง', en: 'Longi 625W x 10 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 10 ปี', en: 'Inverter 10 years' },
      { th: 'แบตเตอรี่ 7 ปี', en: 'Battery 7 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 14, slug: 'hybrid-5kw-farmhouse-maha-sarakham-14', category: 'residential', date: '25-06-2025',
    title: { th: 'Hybrid 5kW บ้านสวน', en: 'Hybrid 5kW Farmhouse' }, location: 'มหาสารคาม',
    description: { th: 'ระบบ Hybrid 5kW สำหรับบ้านสวน ใช้ไฟได้ทั้งกลางวันและกลางคืน เปิดแอร์ได้ 2-3 เครื่อง', en: 'Hybrid 5kW system for a farmhouse, supplying power day and night and running 2-3 air conditioners.' },
    systemSize: '6.15', annualEnergy: '9,225', costSaving: '3,000 - 3,500', payback: '4-5',
    images: ['/projects/25-06-2025/1.webp', '/projects/25-06-2025/2.webp', '/projects/25-06-2025/3.webp', '/projects/25-06-2025/4.webp', '/projects/25-06-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Deye 5kW 1 Phase' },
      { name: 'Battery', detail: 'LVtopsun 15kWh' },
      { name: 'Solar Panel', detail: { th: 'Longi 615W x 10 แผง', en: 'Longi 615W x 10 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 10 ปี', en: 'Inverter 10 years' },
      { th: 'แบตเตอรี่ 7 ปี', en: 'Battery 7 years' },
      { th: 'แผง 10-30 ปี', en: 'Panels 10-30 years' },
    ]
  },
  {
    id: 15, slug: 'hybrid-6kw-solis-khon-kaen-15', category: 'residential', date: '30-06-2025',
    title: 'Hybrid 6kW Solis', location: 'ขอนแก่น',
    description: { th: 'ระบบ Hybrid 6kW พร้อมแบตเตอรี่ 15kWh และระบบ Backup ลดค่าไฟได้ 3,500-4,000 บาท/เดือน', en: 'Hybrid 6kW system with a 15kWh battery and backup power, cutting electricity bills by 3,500-4,000 THB/month.' },
    systemSize: '6.765', annualEnergy: '10,148', costSaving: '3,500 - 4,000', payback: '4-5',
    images: ['/projects/30-06-2025/1.webp', '/projects/30-06-2025/2.webp', '/projects/30-06-2025/3.webp', '/projects/30-06-2025/4.webp', '/projects/30-06-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Solis 6kW 1 Phase' },
      { name: 'Battery', detail: 'LVtopsun 15kWh' },
      { name: 'Solar Panel', detail: { th: 'Longi 615W x 11 แผง', en: 'Longi 615W x 11 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 5 ปี', en: 'Inverter 5 years' },
      { th: 'แบตเตอรี่ 7 ปี', en: 'Battery 7 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 16, slug: 'hybrid-10kw-battery-30kwh-nakhon-pathom-16', category: 'residential', date: '2-07-2025',
    title: 'Hybrid 10kW + Battery 30kWh', location: 'นครปฐม',
    description: { th: 'ระบบ Hybrid 10kW พร้อมแบตเตอรี่ 30kWh ลดค่าไฟทั้งกลางวันและกลางคืนได้ 5,500-6,500 บาท/เดือน', en: 'Hybrid 10kW system with a 30kWh battery, cutting day and night electricity bills by 5,500-6,500 THB/month.' },
    systemSize: '11.07', annualEnergy: '16,605', costSaving: '5,500 - 6,500', payback: '4-5',
    images: ['/projects/2-07-2025/1.webp', '/projects/2-07-2025/2.webp', '/projects/2-07-2025/3.webp', '/projects/2-07-2025/4.webp', '/projects/2-07-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Deye 10kW 1 Phase' },
      { name: 'Battery', detail: { th: 'LVtopsun 15kWh x 2 ลูก', en: 'LVtopsun 15kWh x 2 units' } },
      { name: 'Solar Panel', detail: { th: 'Longi 615W x 18 แผง', en: 'Longi 615W x 18 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 10 ปี', en: 'Inverter 10 years' },
      { th: 'แบตเตอรี่ 7 ปี', en: 'Battery 7 years' },
      { th: 'แผง 10-30 ปี', en: 'Panels 10-30 years' },
    ]
  },
  {
    id: 17, slug: 'hybrid-6kw-luxpower-khon-kaen-17', category: 'residential', date: '7-07-2025',
    title: 'Hybrid 6kW Luxpower', location: 'ขอนแก่น',
    description: { th: 'ระบบ Hybrid 6kW พร้อมแบตเตอรี่ 10kWh ใช้ไฟได้ทั้งกลางวันและกลางคืน', en: 'Hybrid 6kW system with a 10kWh battery, supplying power day and night.' },
    systemSize: '3.075', annualEnergy: '4,613', costSaving: '2,000 - 2,500', payback: '4-5',
    images: ['/projects/7-07-2025/1.webp', '/projects/7-07-2025/2.webp', '/projects/7-07-2025/3.webp', '/projects/7-07-2025/4.webp', '/projects/7-07-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Luxpower 6kW 1 Phase' },
      { name: 'Battery', detail: 'LVtopsun 10kWh' },
      { name: 'Solar Panel', detail: { th: 'Longi 615W x 5 แผง', en: 'Longi 615W x 5 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 2 ปี', en: 'Inverter 2 years' },
      { th: 'แบตเตอรี่ 7 ปี', en: 'Battery 7 years' },
      { th: 'แผง 10-30 ปี', en: 'Panels 10-30 years' },
    ]
  },
  {
    id: 18, slug: 'hybrid-5kw-deye-nonthaburi-18', category: 'residential', date: '9-07-2025',
    title: 'Hybrid 5kW Deye', location: 'นนทบุรี',
    description: { th: 'ระบบ Hybrid 5kW พร้อมแบตเตอรี่ 15kWh ลดค่าไฟได้ 3,000-3,500 บาท/เดือน', en: 'Hybrid 5kW system with a 15kWh battery, cutting electricity bills by 3,000-3,500 THB/month.' },
    systemSize: '6.15', annualEnergy: '9,225', costSaving: '3,000 - 3,500', payback: '4-5',
    images: ['/projects/9-07-2025/1.webp', '/projects/9-07-2025/2.webp', '/projects/9-07-2025/3.webp', '/projects/9-07-2025/4.webp', '/projects/9-07-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Deye 5kW 1 Phase' },
      { name: 'Battery', detail: 'LVtopsun 15kWh' },
      { name: 'Solar Panel', detail: { th: 'Longi 615W x 10 แผง', en: 'Longi 615W x 10 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 10 ปี', en: 'Inverter 10 years' },
      { th: 'แบตเตอรี่ 7 ปี', en: 'Battery 7 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 19, slug: 'off-grid-5kw-deye-khon-kaen-19', category: 'residential', date: '14-07-2025',
    title: 'Off-Grid 5kW Deye', location: 'ขอนแก่น',
    description: { th: 'ระบบ Off-Grid 5kW สำหรับบ้านที่ไฟไม่ถึง ใช้แอร์ได้ 3-4 ตัวกลางวัน 2 ตัวกลางคืน', en: 'Off-Grid 5kW system for a home without grid power, running 3-4 air conditioners by day and 2 at night.' },
    systemSize: '6.15', annualEnergy: '9,225', costSaving: '3,000 - 3,500', payback: '4-5',
    images: ['/projects/14-07-2025/1.webp', '/projects/14-07-2025/2.webp', '/projects/14-07-2025/3.webp', '/projects/14-07-2025/4.webp', '/projects/14-07-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Deye 5kW 1 Phase' },
      { name: 'Battery', detail: 'LVtopsun 15kWh' },
      { name: 'Solar Panel', detail: { th: 'Longi 615W x 10 แผง', en: 'Longi 615W x 10 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 10 ปี', en: 'Inverter 10 years' },
      { th: 'แบตเตอรี่ 7 ปี', en: 'Battery 7 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 20, slug: 'hybrid-5kw-battery-20kwh-samut-prakan-20', category: 'residential', date: '16-07-2025',
    title: 'Hybrid 5kW + Battery 20kWh', location: 'สมุทรปราการ',
    description: { th: 'ระบบ Hybrid 5kW พร้อมแบตเตอรี่ 20kWh ลดค่าไฟได้ 3,000-3,500 บาท/เดือน', en: 'Hybrid 5kW system with a 20kWh battery, cutting electricity bills by 3,000-3,500 THB/month.' },
    systemSize: '6.15', annualEnergy: '9,225', costSaving: '3,000 - 3,500', payback: '4-5',
    images: ['/projects/16-07-2025/1.webp', '/projects/16-07-2025/2.webp', '/projects/16-07-2025/3.webp', '/projects/16-07-2025/4.webp', '/projects/16-07-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Deye 5kW 1 Phase' },
      { name: 'Battery', detail: { th: 'LVtopsun 10kWh x 2 ลูก', en: 'LVtopsun 10kWh x 2 units' } },
      { name: 'Solar Panel', detail: { th: 'Longi 615W x 10 แผง', en: 'Longi 615W x 10 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 10 ปี', en: 'Inverter 10 years' },
      { th: 'แบตเตอรี่ 7 ปี', en: 'Battery 7 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 21, slug: 'hybrid-8kw-battery-30kwh-avr-lopburi-21', category: 'residential', date: '18-07-2025',
    title: 'Hybrid 8kW + Battery 30kWh + AVR', location: 'ลพบุรี',
    description: { th: 'ระบบ Hybrid 8kW พร้อมแบตเตอรี่ 30kWh และ AVR ป้องกันไฟตก ลดค่าไฟได้ 4,500-5,500 บาท/เดือน', en: 'Hybrid 8kW system with a 30kWh battery and an AVR to protect against voltage drops, cutting electricity bills by 4,500-5,500 THB/month.' },
    systemSize: '9.84', annualEnergy: '14,760', costSaving: '4,500 - 5,500', payback: '4-5',
    images: ['/projects/18-07-2025/1.webp', '/projects/18-07-2025/2.webp', '/projects/18-07-2025/3.webp', '/projects/18-07-2025/4.webp', '/projects/18-07-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Solis 8kW 1 Phase' },
      { name: 'Battery', detail: { th: 'LVtopsun 15kWh x 2 ลูก', en: 'LVtopsun 15kWh x 2 units' } },
      { name: 'AVR', detail: { th: 'ป้องกันไฟตก ไฟปลายสาย', en: 'Protects against voltage drops at the end of the supply line' } },
      { name: 'Solar Panel', detail: { th: 'Longi 615W x 16 แผง', en: 'Longi 615W x 16 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 5 ปี', en: 'Inverter 5 years' },
      { th: 'แบตเตอรี่ 7 ปี', en: 'Battery 7 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 22, slug: 'hybrid-8kw-battery-20kwh-samut-prakan-22', category: 'residential', date: '25-07-2025',
    title: 'Hybrid 8kW + Battery 20kWh', location: 'สมุทรปราการ',
    description: { th: 'ระบบ Hybrid 8kW พร้อมแบตเตอรี่ 20kWh สำหรับบ้านสวน ลดค่าไฟได้ 4,500-5,500 บาท/เดือน', en: 'Hybrid 8kW system with a 20kWh battery for a farmhouse, cutting electricity bills by 4,500-5,500 THB/month.' },
    systemSize: '8.61', annualEnergy: '12,915', costSaving: '4,500 - 5,500', payback: '4-5',
    images: ['/projects/25-07-2025/1.webp', '/projects/25-07-2025/2.webp', '/projects/25-07-2025/3.webp', '/projects/25-07-2025/4.webp', '/projects/25-07-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Solis 8kW 1 Phase' },
      { name: 'Battery', detail: { th: 'LVtopsun 10kWh x 2 ลูก', en: 'LVtopsun 10kWh x 2 units' } },
      { name: 'Solar Panel', detail: { th: 'Longi 615W x 14 แผง', en: 'Longi 615W x 14 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 5 ปี', en: 'Inverter 5 years' },
      { th: 'แบตเตอรี่ 7 ปี', en: 'Battery 7 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 23, slug: 'micro-inverter-ac-couple-battery-bangkok-23', category: 'residential', date: '28-07-2025',
    title: 'Micro Inverter + AC Couple Battery', location: 'กรุงเทพมหานคร',
    description: { th: 'ระบบ Micro Inverter 6kW พร้อม Battery AC Couple 14kWh ลดค่าไฟได้ 3,500-4,000 บาท/เดือน', en: 'Micro Inverter 6kW system with a 14kWh AC Couple battery, cutting electricity bills by 3,500-4,000 THB/month.' },
    systemSize: '7.38', annualEnergy: '11,070', costSaving: '3,500 - 4,000', payback: '4-5',
    images: ['/projects/28-07-2025/1.webp', '/projects/28-07-2025/2.webp', '/projects/28-07-2025/3.webp', '/projects/28-07-2025/4.webp', '/projects/28-07-2025/5.webp'],
    equipment: [
      { name: 'Micro Inverter', detail: { th: 'Atmoce MI-500W x 12 ตัว', en: 'Atmoce MI-500W x 12 units' } },
      { name: 'M-Combiner', detail: 'MC100-T' },
      { name: 'Battery', detail: { th: 'Atmoce MS-7K-U 7kWh x 2 ลูก', en: 'Atmoce MS-7K-U 7kWh x 2 units' } },
      { name: 'Solar Panel', detail: { th: 'Longi 615W x 12 แผง', en: 'Longi 615W x 12 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Micro Inverter 25 ปี', en: 'Micro Inverter 25 years' },
      { th: 'แบตเตอรี่ 10 ปี', en: 'Battery 10 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 24, slug: 'hybrid-6kw-solis-nakhon-phanom-24', category: 'residential', date: '1-08-2025',
    title: 'Hybrid 6kW Solis + AVR', location: 'นครพนม',
    description: { th: 'ระบบ Hybrid 6kW พร้อมแบตเตอรี่ 16kWh ระบบ Full Backup และ AVR ปรับแรงดันไฟให้นิ่ง', en: 'Hybrid 6kW system with a 16kWh battery, Full Backup and an AVR that keeps the voltage steady.' },
    systemSize: '6.15', annualEnergy: '9,225', costSaving: '3,500 - 4,000', payback: '4-5',
    images: ['/projects/1-08-2025/1.webp', '/projects/1-08-2025/2.webp', '/projects/1-08-2025/3.webp', '/projects/1-08-2025/4.webp', '/projects/1-08-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Solis 6kW 1 Phase' },
      { name: 'Battery', detail: 'LVtopsun 16kWh' },
      { name: 'AVR', detail: '10kVA 1 Phase' },
      { name: 'Solar Panel', detail: { th: 'Longi 615W x 10 แผง', en: 'Longi 615W x 10 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 5 ปี', en: 'Inverter 5 years' },
      { th: 'แบตเตอรี่ 7 ปี', en: 'Battery 7 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 25, slug: 'hybrid-8kw-battery-30kwh-ratchaburi-25', category: 'residential', date: '6-08-2025',
    title: 'Hybrid 8kW + Battery 30kWh', location: 'ราชบุรี',
    description: { th: 'ระบบ Hybrid 8kW พร้อมแบตเตอรี่ 30kWh และระบบ Full Backup ลดค่าไฟได้ 4,500-5,500 บาท/เดือน', en: 'Hybrid 8kW system with a 30kWh battery and Full Backup, cutting electricity bills by 4,500-5,500 THB/month.' },
    systemSize: '8.61', annualEnergy: '12,915', costSaving: '4,500 - 5,500', payback: '5-6',
    images: ['/projects/6-08-2025/1.webp', '/projects/6-08-2025/2.webp', '/projects/6-08-2025/3.webp', '/projects/6-08-2025/4.webp', '/projects/6-08-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Solis 8kW 1 Phase' },
      { name: 'Battery', detail: { th: 'LVtopsun 15kWh x 2 ลูก', en: 'LVtopsun 15kWh x 2 units' } },
      { name: 'Solar Panel', detail: { th: 'Longi 615W x 14 แผง', en: 'Longi 615W x 14 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 5 ปี', en: 'Inverter 5 years' },
      { th: 'แบตเตอรี่ 7 ปี', en: 'Battery 7 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 26, slug: 'hybrid-8kw-battery-16kwh-pathum-thani-26', category: 'residential', date: '13-08-2025',
    title: 'Hybrid 8kW + Battery 16kWh', location: 'ปทุมธานี',
    description: { th: 'ระบบ Hybrid 8kW พร้อมแบตเตอรี่ 16kWh และระบบ Full Backup ลดค่าไฟได้ 4,500-5,500 บาท/เดือน', en: 'Hybrid 8kW system with a 16kWh battery and Full Backup, cutting electricity bills by 4,500-5,500 THB/month.' },
    systemSize: '8.61', annualEnergy: '12,915', costSaving: '4,500 - 5,500', payback: '4-5',
    images: ['/projects/13-08-2025/1.webp', '/projects/13-08-2025/2.webp', '/projects/13-08-2025/3.webp', '/projects/13-08-2025/4.webp', '/projects/13-08-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Solis 8kW 1 Phase' },
      { name: 'Battery', detail: 'LVtopsun 16kWh' },
      { name: 'Solar Panel', detail: { th: 'Longi 615W x 14 แผง', en: 'Longi 615W x 14 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 5 ปี', en: 'Inverter 5 years' },
      { th: 'แบตเตอรี่ 7 ปี', en: 'Battery 7 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 27, slug: 'hybrid-6kw-battery-45kwh-trang-27', category: 'residential', date: '22-08-2025',
    title: 'Hybrid 6kW + Battery 45kWh', location: 'ตรัง',
    description: { th: 'ระบบ Hybrid 6kW พร้อมแบตเตอรี่ 45kWh และระบบ Full Backup ลดค่าไฟได้ 9,000-10,500 บาท/เดือน', en: 'Hybrid 6kW system with a 45kWh battery and Full Backup, cutting electricity bills by 9,000-10,500 THB/month.' },
    systemSize: '18.4', annualEnergy: '27,600', costSaving: '9,000 - 10,500', payback: '4-5',
    images: ['/projects/22-08-2025/1.webp', '/projects/22-08-2025/2.webp', '/projects/22-08-2025/3.webp', '/projects/22-08-2025/4.webp', '/projects/22-08-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Solis 6kW 1 Phase' },
      { name: 'Battery', detail: { th: 'LVtopsun 15kWh x 3 ลูก', en: 'LVtopsun 15kWh x 3 units' } },
      { name: 'Solar Panel', detail: { th: 'Longi 615W x 30 แผง', en: 'Longi 615W x 30 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 5 ปี', en: 'Inverter 5 years' },
      { th: 'แบตเตอรี่ 7 ปี', en: 'Battery 7 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 28, slug: 'micro-inverter-5kw-bangkok-28', category: 'residential', date: '27-08-2025',
    title: 'Micro Inverter 5kW', location: 'กรุงเทพมหานคร',
    description: { th: 'ระบบ Micro Inverter 5kW เปลี่ยนหลังคาให้เป็นแหล่งพลังงานสะอาด ลดค่าไฟได้ 3,000-3,500 บาท/เดือน', en: 'Micro Inverter 5kW system that turns the roof into a clean energy source, cutting electricity bills by 3,000-3,500 THB/month.' },
    systemSize: '6.15', annualEnergy: '9,225', costSaving: '3,000 - 3,500', payback: '4-5',
    images: ['/projects/27-08-2025/1.webp', '/projects/27-08-2025/2.webp', '/projects/27-08-2025/3.webp', '/projects/27-08-2025/4.webp', '/projects/27-08-2025/5.webp'],
    equipment: [
      { name: 'Micro Inverter', detail: 'Atmoce MI-500' },
      { name: 'M-Combiner', detail: 'MC100L' },
      { name: 'Solar Panel', detail: { th: 'Longi 615W x 10 แผง', en: 'Longi 615W x 10 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Micro Inverter 25 ปี', en: 'Micro Inverter 25 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 77, slug: 'sigenergy-5kw-battery-18kwh-nonthaburi-77', category: 'residential', date: '2-09-2025',
    title: 'Sigenergy 5kW + Battery 18kWh', location: 'นนทบุรี',
    description: { th: 'ระบบ Sigenergy 5kW พร้อมแบตเตอรี่ 9kWh จำนวน 2 ลูก สำรองไฟให้ทั้งบ้าน ไฟดับก็สลับมาใช้แบตเตอรี่ได้ทันที', en: 'Sigenergy 5kW with two 9kWh batteries backing up the whole home, switching to battery at once when the grid goes down.' },
    systemSize: '6.15', annualEnergy: '9,225', costSaving: '3,000 - 3,500',
    lead: 5, skip: [2, 4],
    images: ['/projects/2-09-2025/1.webp', '/projects/2-09-2025/2.webp', '/projects/2-09-2025/3.webp', '/projects/2-09-2025/4.webp', '/projects/2-09-2025/5.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigenstor 5kW 1 Phase' },
      { name: 'Gateway', detail: 'Sigen Energy Gateway 1 Phase' },
      { name: 'Battery', detail: { th: 'Sigenergy 9kWh x 2 ลูก', en: 'Sigenergy 9kWh x 2 units' } },
      { name: 'Solar Panel', detail: { th: 'Longi 615W x 10 แผง', en: 'Longi 615W x 10 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 10 ปี', en: 'Inverter 10 years' },
      { th: 'Gateway 2 ปี', en: 'Gateway 2 years' },
      { th: 'แบตเตอรี่ 10 ปี', en: 'Battery 10 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 29, slug: 'smart-solution-sigenergy-ev-charger-nonthaburi-29', category: 'residential', date: '9-09-2025',
    title: 'Smart Solution Sigenergy + EV Charger', location: 'นนทบุรี',
    description: { th: 'Smart Solution ครบวงจรจาก Sigenergy พร้อม DC EV Charger 25kW รองรับ V2H สลับไฟ 0ms', en: 'All-in-one Smart Solution from Sigenergy with a 25kW DC EV Charger, V2H support, and 0ms switchover.' },
    systemSize: '29.9', annualEnergy: '44,850', costSaving: '10,000 - 15,000', payback: '4-5',
    images: ['/projects/9-09-2025/1.webp', '/projects/9-09-2025/2.webp', '/projects/9-09-2025/3.webp', '/projects/9-09-2025/4.webp', '/projects/9-09-2025/5.webp'],
    equipment: [
      { name: 'Controller', detail: 'Sigen EC 25kW' },
      { name: 'EV Charger', detail: 'Sigen DC EV Charger 25kW (V2H)' },
      { name: 'Battery', detail: 'Sigen Battery 36kWh' },
      { name: 'Solar Panel', detail: { th: 'AIKO 650W x 46 แผง', en: 'AIKO 650W x 46 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Controller 10 ปี', en: 'Controller 10 years' },
      { th: 'แบตเตอรี่ 10 ปี', en: 'Battery 10 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 30, slug: 'hybrid-6kw-battery-15kwh-nakhon-pathom-30', category: 'residential', date: '26-09-2025',
    title: 'Hybrid 6kW + Battery 15kWh', location: 'นครปฐม',
    description: { th: 'ระบบ Hybrid 6kW พร้อมแบตเตอรี่ 15kWh และระบบ Full Backup ลดค่าไฟได้ 3,000-3,500 บาท/เดือน', en: 'Hybrid 6kW system with a 15kWh battery and Full Backup, cutting electricity bills by 3,000-3,500 THB/month.' },
    systemSize: '6.5', annualEnergy: '9,750', costSaving: '3,000 - 3,500', payback: '4-5',
    images: ['/projects/26-09-2025/1.webp', '/projects/26-09-2025/2.webp', '/projects/26-09-2025/3.webp', '/projects/26-09-2025/4.webp', '/projects/26-09-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Solis 6kW 1 Phase' },
      { name: 'Battery', detail: 'LVtopsun 15kWh' },
      { name: 'Solar Panel', detail: { th: 'AIKO 650W x 10 แผง', en: 'AIKO 650W x 10 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 5 ปี', en: 'Inverter 5 years' },
      { th: 'แบตเตอรี่ 7 ปี', en: 'Battery 7 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 31, slug: 'hybrid-8kw-battery-15kwh-nakhon-ratchasima-31', category: 'residential', date: '29-09-2025',
    title: 'Hybrid 8kW + Battery 15kWh', location: 'นครราชสีมา',
    description: { th: 'ระบบ Hybrid 8kW พร้อมแบตเตอรี่ 15kWh และระบบ Full Backup ลดค่าไฟได้ 4,000-5,000 บาท/เดือน', en: 'Hybrid 8kW system with a 15kWh battery and Full Backup, cutting electricity bills by 4,000-5,000 THB/month.' },
    systemSize: '7.5', annualEnergy: '11,250', costSaving: '4,000 - 5,000', payback: '4-5',
    images: ['/projects/29-09-2025/1.webp', '/projects/29-09-2025/2.webp', '/projects/29-09-2025/3.webp', '/projects/29-09-2025/4.webp', '/projects/29-09-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Solis 8kW 1 Phase' },
      { name: 'Battery', detail: 'LVtopsun 15kWh' },
      { name: 'Solar Panel', detail: { th: 'AIKO 650W x 12 แผง', en: 'AIKO 650W x 12 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 5 ปี', en: 'Inverter 5 years' },
      { th: 'แบตเตอรี่ 7 ปี', en: 'Battery 7 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 32, slug: 'hybrid-8kw-battery-32kwh-bangkok-32', category: 'residential', date: '10-10-2025',
    title: 'Hybrid 8kW + Battery 32kWh', location: 'กรุงเทพมหานคร',
    description: { th: 'ระบบ Hybrid 8kW พร้อมแบตเตอรี่ 32kWh และระบบ Full Backup ลดค่าไฟได้ 4,000-5,000 บาท/เดือน', en: 'Hybrid 8kW system with a 32kWh battery and Full Backup, cutting electricity bills by 4,000-5,000 THB/month.' },
    systemSize: '9.1', annualEnergy: '13,650', costSaving: '4,000 - 5,000', payback: '4-5',
    images: ['/projects/10-10-2025/1.webp', '/projects/10-10-2025/2.webp', '/projects/10-10-2025/3.webp', '/projects/10-10-2025/4.webp', '/projects/10-10-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Solis 8kW 1 Phase' },
      { name: 'Battery', detail: { th: 'LVtopsun 16kWh x 2 ลูก', en: 'LVtopsun 16kWh x 2 units' } },
      { name: 'Solar Panel', detail: { th: 'AIKO 650W x 14 แผง', en: 'AIKO 650W x 14 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 5 ปี', en: 'Inverter 5 years' },
      { th: 'แบตเตอรี่ 10 ปี', en: 'Battery 10 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 33, slug: 'hybrid-8kw-battery-30kwh-bangkok-33', category: 'residential', date: '15-10-2025',
    title: 'Hybrid 8kW + Battery 30kWh', location: 'กรุงเทพมหานคร',
    description: { th: 'ระบบ Hybrid 8kW พร้อมแบตเตอรี่ 30kWh และระบบ Full Backup ลดค่าไฟได้ 4,500-5,500 บาท/เดือน', en: 'Hybrid 8kW system with a 30kWh battery and Full Backup, cutting electricity bills by 4,500-5,500 THB/month.' },
    systemSize: '13', annualEnergy: '19,500', costSaving: '4,500 - 5,500', payback: '4-5',
    images: ['/projects/15-10-2025/1.webp', '/projects/15-10-2025/2.webp', '/projects/15-10-2025/3.webp', '/projects/15-10-2025/4.webp', '/projects/15-10-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Solis 8kW 1 Phase' },
      { name: 'Battery', detail: { th: 'LVtopsun 15kWh x 2 ลูก', en: 'LVtopsun 15kWh x 2 units' } },
      { name: 'Solar Panel', detail: { th: 'AIKO 650W x 20 แผง', en: 'AIKO 650W x 20 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 5 ปี', en: 'Inverter 5 years' },
      { th: 'แบตเตอรี่ 7 ปี', en: 'Battery 7 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 34, slug: 'hybrid-6kw-battery-16kwh-bangkok-34', category: 'residential', date: '20-10-2025',
    title: 'Hybrid 6kW + Battery 16kWh', location: 'กรุงเทพมหานคร',
    description: { th: 'ระบบ Hybrid 6kW พร้อมแบตเตอรี่ 16kWh และระบบ Full Backup ลดค่าไฟได้ 3,500-4,000 บาท/เดือน', en: 'Hybrid 6kW system with a 16kWh battery and Full Backup, cutting electricity bills by 3,500-4,000 THB/month.' },
    systemSize: '7.8', annualEnergy: '11,700', costSaving: '3,500 - 4,000', payback: '4-5',
    images: ['/projects/20-10-2025/1.webp', '/projects/20-10-2025/2.webp', '/projects/20-10-2025/3.webp', '/projects/20-10-2025/4.webp', '/projects/20-10-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Solis 6kW 1 Phase' },
      { name: 'Battery', detail: 'LVtopsun 16kWh' },
      { name: 'Solar Panel', detail: { th: 'AIKO 650W x 12 แผง', en: 'AIKO 650W x 12 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 5 ปี', en: 'Inverter 5 years' },
      { th: 'แบตเตอรี่ 10 ปี', en: 'Battery 10 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 35, slug: 'hybrid-8kw-battery-15kwh-chonburi-35', category: 'residential', date: '27-10-2025',
    title: 'Hybrid 8kW + Battery 15kWh', location: 'ชลบุรี',
    description: { th: 'ระบบ Hybrid 8kW พร้อมแบตเตอรี่ 15kWh และระบบ Full Backup ลดค่าไฟได้ 4,500-5,500 บาท/เดือน', en: 'Hybrid 8kW system with a 15kWh battery and Full Backup, cutting electricity bills by 4,500-5,500 THB/month.' },
    systemSize: '9.1', annualEnergy: '13,650', costSaving: '4,500 - 5,500', payback: '4-5',
    images: ['/projects/27-10-2025/1.webp', '/projects/27-10-2025/2.webp', '/projects/27-10-2025/3.webp', '/projects/27-10-2025/4.webp', '/projects/27-10-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Solis 8kW 1 Phase' },
      { name: 'Battery', detail: { th: 'LVtopsun 5kWh x 3 ลูก', en: 'LVtopsun 5kWh x 3 units' } },
      { name: 'Solar Panel', detail: { th: 'AIKO 650W x 14 แผง', en: 'AIKO 650W x 14 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 5 ปี', en: 'Inverter 5 years' },
      { th: 'แบตเตอรี่ 7 ปี', en: 'Battery 7 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 36, slug: 'hybrid-8kw-battery-20kwh-optimizer-nakhon-ratchasima-36', category: 'residential', date: '3-11-2025',
    title: 'Hybrid 8kW + Battery 20kWh + Optimizer', location: 'นครราชสีมา',
    description: { th: 'ระบบ Hybrid 8kW พร้อมแบตเตอรี่ BYD 20kWh และ Optimizer สำหรับบ้านสวน', en: 'Hybrid 8kW system with a BYD 20kWh battery and Optimizers for a farmhouse.' },
    systemSize: '8.61', annualEnergy: '12,915', costSaving: '4,000 - 5,000', payback: '4-5',
    images: ['/projects/3-11-2025/1.webp', '/projects/3-11-2025/2.webp', '/projects/3-11-2025/3.webp', '/projects/3-11-2025/4.webp', '/projects/3-11-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Solis 8kW 1 Phase' },
      { name: 'Battery', detail: { th: 'BYD 5kWh x 4 ลูก', en: 'BYD 5kWh x 4 units' } },
      { name: 'Optimizer', detail: { th: 'Solar Optimizer 1200-1500V x 7 ตัว', en: 'Solar Optimizer 1200-1500V x 7 units' } },
      { name: 'Solar Panel', detail: { th: 'Longi 615W x 14 แผง', en: 'Longi 615W x 14 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 5 ปี', en: 'Inverter 5 years' },
      { th: 'แบตเตอรี่ 7 ปี', en: 'Battery 7 years' },
      { th: 'Optimizer 25 ปี', en: 'Optimizer 25 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 37, slug: 'hybrid-50kw-3-phase-hotel-samut-prakan-37', category: 'hotel', date: '10-11-2025',
    title: { th: 'Hybrid 50kW 3 Phase โรงแรม', en: 'Hybrid 50kW 3 Phase Hotel' }, location: 'สมุทรปราการ',
    description: { th: 'ระบบ Hybrid 50kW 3 Phase สำหรับโรงแรมทับทิมสยาม พร้อมแบตเตอรี่ 52.2kWh และระบบ Backup ชั้น 1', en: 'Hybrid 50kW 3 Phase system for the Tubtim Siam hotel, with a 52.2kWh battery and backup power for the first floor.' },
    systemSize: '42.9', annualEnergy: '64,350', costSaving: '20,000 - 25,000', payback: '4-5',
    images: ['/projects/10-11-2025/1.webp', '/projects/10-11-2025/2.webp', '/projects/10-11-2025/3.webp', '/projects/10-11-2025/4.webp', '/projects/10-11-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Solis High Volt 50kW 3 Phase' },
      { name: 'Battery', detail: { th: 'LVTOPSUN High Volt 5kWh x 10 ลูก', en: 'LVTOPSUN High Volt 5kWh x 10 units' } },
      { name: 'Solar Panel', detail: { th: 'AIKO 650W x 66 แผง', en: 'AIKO 650W x 66 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 10 ปี', en: 'Inverter 10 years' },
      { th: 'แบตเตอรี่ 7 ปี', en: 'Battery 7 years' },
      { th: 'Mounting 10 ปี', en: 'Mounting 10 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 38, slug: 'micro-inverter-39kw-7-eleven-laos-38', category: 'international', date: '24-11-2025',
    title: 'Micro Inverter 39kW 7-Eleven Laos', location: 'ประเทศลาว',
    description: { th: 'ระบบ Micro Inverter 39kW สำหรับ 7-Eleven ที่ประเทศลาว ตรวจสอบการทำงานรายแผงได้', en: 'Micro Inverter 39kW system for a 7-Eleven store in Laos, with panel-level monitoring.' },
    systemSize: '39', annualEnergy: '58,500', costSaving: '15,000 - 20,000', payback: '4-5',
    images: ['/projects/24-11-2025/1.webp', '/projects/24-11-2025/2.webp', '/projects/24-11-2025/3.webp', '/projects/24-11-2025/4.webp', '/projects/24-11-2025/5.webp'],
    equipment: [
      { name: 'Micro Inverter', detail: { th: 'Atmoce MI-500 x 60 ตัว', en: 'Atmoce MI-500 x 60 units' } },
      { name: 'M-Combiner', detail: 'MC100-T' },
      { name: 'Solar Panel', detail: { th: 'AIKO 650W x 60 แผง', en: 'AIKO 650W x 60 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Micro Inverter 25 ปี', en: 'Micro Inverter 25 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 39, slug: 'hybrid-8kw-battery-32kwh-udon-thani-39', category: 'residential', date: '27-11-2025',
    title: 'Hybrid 8kW + Battery 32kWh', location: 'อุดรธานี',
    description: { th: 'ระบบ Hybrid 8kW พร้อมแบตเตอรี่ 32kWh และระบบ Backup ทั้งหลัง ลดค่าไฟได้ 4,000-5,000 บาท/เดือน', en: 'Hybrid 8kW system with a 32kWh battery and whole-house backup, cutting electricity bills by 4,000-5,000 THB/month.' },
    systemSize: '10.4', annualEnergy: '15,600', costSaving: '4,000 - 5,000', payback: '5-6',
    images: ['/projects/27-11-2025/1.webp', '/projects/27-11-2025/2.webp', '/projects/27-11-2025/3.webp', '/projects/27-11-2025/4.webp', '/projects/27-11-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Solis 8kW 1 Phase' },
      { name: 'Battery', detail: { th: 'LVTOPSUN 16kWh x 2 ลูก', en: 'LVTOPSUN 16kWh x 2 units' } },
      { name: 'Solar Panel', detail: { th: 'AIKO 650W x 16 แผง', en: 'AIKO 650W x 16 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 5 ปี', en: 'Inverter 5 years' },
      { th: 'แบตเตอรี่ 7 ปี', en: 'Battery 7 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 40, slug: 'hybrid-8kw-battery-16kwh-nonthaburi-40', category: 'residential', date: '12-12-2025',
    title: 'Hybrid 8kW + Battery 10kWh', location: 'นนทบุรี',
    description: { th: 'ระบบ Hybrid 8kW พร้อมแบตเตอรี่ BYD 10kWh และระบบ Full Backup ลดค่าไฟได้ 3,500-4,000 บาท/เดือน', en: 'Hybrid 8kW system with 10kWh of BYD batteries and Full Backup, cutting electricity bills by 3,500-4,000 THB/month.' },
    systemSize: '9.1', annualEnergy: '13,650', costSaving: '3,500 - 4,000', payback: '4-5',
    images: ['/projects/12-12-2025/1.webp', '/projects/12-12-2025/2.webp', '/projects/12-12-2025/3.webp', '/projects/12-12-2025/4.webp', '/projects/12-12-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Solis 8kW 1 Phase' },
      { name: 'Battery', detail: { th: 'BYD 5kWh x 2 ลูก', en: 'BYD 5kWh x 2 units' } },
      { name: 'Solar Panel', detail: { th: 'AIKO 650W x 14 แผง', en: 'AIKO 650W x 14 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 5 ปี', en: 'Inverter 5 years' },
      { th: 'แบตเตอรี่ 7 ปี', en: 'Battery 7 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 41, slug: 'sigenergy-5kw-battery-18kwh-pathum-thani-41', category: 'residential', date: '17-12-2025',
    title: 'Hybrid 8kW + Battery 16kWh', location: 'ปทุมธานี',
    description: { th: 'ระบบ Hybrid 8kW พร้อมแบตเตอรี่ 16kWh ใช้ไฟได้ทั้งกลางวันและกลางคืน แม้ตอนไฟดับ', en: 'Hybrid 8kW system with a 16kWh battery, powering the home day and night, even in a blackout.' },
    systemSize: '7.8', annualEnergy: '11,700', costSaving: '3,000 - 4,500', payback: '4-5',
    images: ['/projects/17-12-2025/1.webp', '/projects/17-12-2025/2.webp', '/projects/17-12-2025/3.webp', '/projects/17-12-2025/4.webp', '/projects/17-12-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Solis 8kW 1 Phase' },
      { name: 'Battery', detail: 'LVtopsun 16kWh' },
      { name: 'Solar Panel', detail: { th: 'AIKO 650W x 12 แผง', en: 'AIKO 650W x 12 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 5 ปี', en: 'Inverter 5 years' },
      { th: 'แบตเตอรี่ 7 ปี', en: 'Battery 7 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 42, slug: 'sigenergy-25kw-3-phase-ev-charger-chonburi-42', category: 'industrial', date: '24-12-2025', lead: 4, skip: 2,
    title: 'SIGENERGY 25kW 3 Phase + EV Charger', location: 'ชลบุรี',
    description: { th: 'ระบบ Hybrid SIGENERGY 25kW 3 Phase พร้อม EV Charger DC 25kW และ AC 11kW ลดค่าไฟได้ 6,000-10,000 บาท/เดือน', en: 'Hybrid SIGENERGY 25kW 3 Phase system with 25kW DC and 11kW AC EV Chargers, cutting electricity bills by 6,000-10,000 THB/month.' },
    systemSize: '14.3', annualEnergy: '21,450', costSaving: '6,000 - 10,000', payback: '4-5',
    images: ['/projects/24-12-2025/1.webp', '/projects/24-12-2025/2.webp', '/projects/24-12-2025/3.webp', '/projects/24-12-2025/4.webp', '/projects/24-12-2025/5.webp'],
    equipment: [
      { name: 'Controller', detail: 'SIGEN 25kW 3 Phase' },
      { name: 'Gateway', detail: 'C60-2' },
      { name: 'EV DC Charger', detail: '25kW 10m Cable' },
      { name: 'EV AC Charger', detail: '11kW 3 Phase' },
      { name: 'Battery', detail: { th: 'SIGEN 9kWh x 2 ลูก', en: 'SIGEN 9kWh x 2 units' } },
      { name: 'Solar Panel', detail: { th: 'AIKO 650W x 22 แผง', en: 'AIKO 650W x 22 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Controller 10 ปี', en: 'Controller 10 years' },
      { th: 'แบตเตอรี่ 10 ปี', en: 'Battery 10 years' },
      { th: 'Gateway 2 ปี', en: 'Gateway 2 years' },
      { th: 'EV Charger 2 ปี', en: 'EV Charger 2 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 43, slug: 'sigenergy-10kw-ev-charger-nakhon-ratchasima-43', category: 'residential', date: '30-12-2025',
    title: 'SIGENERGY 10kW + EV Charger', location: 'นครราชสีมา',
    description: { th: 'ระบบ Hybrid SIGENERGY 10kW พร้อม EV DC Charger 25kW รองรับทั้งการใช้ไฟในบ้านและชาร์จรถยนต์ไฟฟ้า', en: 'Hybrid SIGENERGY 10kW system with a 25kW EV DC Charger, powering the home and charging an electric car.' },
    systemSize: '10', annualEnergy: '15,000', costSaving: '4,000 - 6,000', payback: '5-6',
    images: ['/projects/30-12-2025/1.webp', '/projects/30-12-2025/2.webp', '/projects/30-12-2025/3.webp', '/projects/30-12-2025/4.webp', '/projects/30-12-2025/5.webp'],
    equipment: [
      { name: 'Controller', detail: 'SIGEN 10kW Single Phase' },
      { name: 'Gateway', detail: 'Home Single Phase 12k sp' },
      { name: 'Battery', detail: { th: 'SIGENERGY 9kWh x 2 ลูก', en: 'SIGENERGY 9kWh x 2 units' } },
      { name: 'EV DC Charger', detail: '25kW 10m Cable CCS2' }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Controller 10 ปี', en: 'Controller 10 years' },
      { th: 'แบตเตอรี่ 10 ปี', en: 'Battery 10 years' },
      { th: 'Gateway 2 ปี', en: 'Gateway 2 years' },
      { th: 'EV Charger 2 ปี', en: 'EV Charger 2 years' },
    ]
  },
];

// Each post's first image is its promo poster and the rest carry a contact strip along the
// bottom; show the job's own photographs instead, with the strip cropped off
// (public/media/work, built by `npm run media`). `lead` is the photo to open with when it is not
// number 2; `skip` leaves out a photo (or a list of them) with poster art on it.
export const projects = rawProjects.map((p) => ({
  ...p,
  images: p.images.slice(1).map((_, i) => i + 2)
    .filter((n) => ![p.skip].flat().includes(n))
    .sort((a, b) => (b === p.lead) - (a === p.lead))
    .map((n) => `/media/work/${p.date}-${n}.webp`),
}));

// Provinces with enough jobs for a page of their own (/projects/province/<slug>)
const provinceSlugs = {
  'กรุงเทพมหานคร': 'bangkok',
  'นนทบุรี': 'nonthaburi',
  'สมุทรสาคร': 'samut-sakhon',
  'สมุทรปราการ': 'samut-prakan',
  'ฉะเชิงเทรา': 'chachoengsao',
  'ชลบุรี': 'chonburi',
  'พระนครศรีอยุธยา': 'ayutthaya',
  'อุตรดิตถ์': 'uttaradit',
  'นครราชสีมา': 'nakhon-ratchasima',
  'ขอนแก่น': 'khon-kaen',
  'นครปฐม': 'nakhon-pathom',
  'เชียงใหม่': 'chiang-mai',
  'กาญจนบุรี': 'kanchanaburi',
  'อุบลราชธานี': 'ubon-ratchathani',
  'อำนาจเจริญ': 'amnat-charoen',
  'สิงห์บุรี': 'sing-buri',
  'ลพบุรี': 'lopburi',
  'มหาสารคาม': 'maha-sarakham',
  'นครพนม': 'nakhon-phanom',
  'ราชบุรี': 'ratchaburi',
  'ปทุมธานี': 'pathum-thani',
  'ตรัง': 'trang',
  'อุดรธานี': 'udon-thani',
  'ระยอง': 'rayong',
};
export const provincePages = Object.entries(provinceSlugs)
  .map(([name, slug]) => ({ name, slug, projects: projects.filter((p) => p.location === name) }))
  .filter((p) => p.projects.length >= 3)
  .sort((a, b) => b.projects.length - a.projects.length);

export const provincePage = (location) => provincePages.find((p) => p.name === location);

export const postedOn = (p) => {
  const [d, m, y] = p.date.split('-');
  return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
};

// "3.1-100": the smallest and largest system among these jobs
export const sizeRange = (list) => {
  const sizes = list.map((p) => parseFloat(p.systemSize));
  return [Math.min(...sizes), Math.max(...sizes)].map((n) => Math.round(n * 10) / 10).join('-');
};

export const projectHeading = (p) => {
  const name = placeName(p.location);
  const title = typeof p.title === 'object' ? p.title : { th: p.title, en: p.title };
  return { th: `${title.th} ที่${name.th}`, en: `${title.en} in ${name.en}` };
};

/** The article that explains this kind of system, when the job says which kind it is. */
export const systemArticle = (p) => {
  const text = `${projectHeading(p).en} ${p.description.en}`;
  if (/off-grid/i.test(text) && !/hybrid/i.test(text)) return 'off-grid-solar-system';
  if (/hybrid/i.test(text)) return 'hybrid-solar-system';
  return /on-grid/i.test(text) ? 'on-grid-solar-system' : null;
};

/** Words for one job in the reader's language. */
export function useProjectText(t) {
  const tx = (v) => String((v && typeof v === 'object' ? t(v) : v) ?? '').replace(/(\d) (Phase)/g, '$1\u00A0$2');
  const equipmentName = (name) =>
    ({ Battery: t('แบตเตอรี่', 'Battery'), 'Solar Panel': t('แผงโซลาร์เซลล์', 'Solar Panel') })[name] || name;
  return { tx, equipmentName };
}
