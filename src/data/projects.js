import { Building2, Home, Factory, Hotel, Eye, Globe } from 'lucide-react';
import { placeName } from '../components/ThailandMap';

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
    title: 'Hybrid 5kW + Battery 16kWh', location: 'ขอนแก่น',
    description: { th: 'ระบบ Hybrid 5kW พร้อมแบตเตอรี่ 16kWh สำหรับบ้านพักอาศัย ลดค่าไฟได้ 3,000-3,500 บาท/เดือน', en: 'Hybrid 5kW system with a 16kWh battery for a home, cutting electricity bills by 3,000-3,500 THB/month.' },
    systemSize: '5', annualEnergy: '7,500', costSaving: '3,000 - 3,500', payback: '4-5',
    images: ['/projects/2-05-2025/1.webp', '/projects/2-05-2025/2.webp', '/projects/2-05-2025/3.webp', '/projects/2-05-2025/4.webp', '/projects/2-05-2025/5.webp'],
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
    id: 9, slug: 'hybrid-8kw-battery-20kwh-bangkok-9', category: 'residential', date: '12-05-2025',
    title: 'Hybrid 8kW + Battery 20kWh', location: 'กรุงเทพมหานคร',
    description: { th: 'ระบบ Hybrid 8kW พร้อมแบตเตอรี่ 20kWh และระบบ Full Backup', en: 'Hybrid 8kW system with a 20kWh battery and Full Backup.' },
    systemSize: '8', annualEnergy: '12,000', costSaving: '4,000 - 5,000', payback: '4-5',
    images: ['/projects/12-05-2025/1.webp', '/projects/12-05-2025/2.webp', '/projects/12-05-2025/3.webp', '/projects/12-05-2025/4.webp', '/projects/12-05-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Solis 8kW 1 Phase' },
      { name: 'Battery', detail: { th: 'LVtopsun 10kWh x 2 ลูก', en: 'LVtopsun 10kWh x 2 units' } },
      { name: 'Solar Panel', detail: 'Longi 615W' }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 5 ปี', en: 'Inverter 5 years' },
      { th: 'แบตเตอรี่ 7 ปี', en: 'Battery 7 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 10, slug: 'hybrid-6kw-battery-15kwh-nonthaburi-10', category: 'residential', date: '14-05-2025',
    title: 'Hybrid 6kW + Battery 15kWh', location: 'นนทบุรี',
    description: { th: 'ระบบ Hybrid 6kW พร้อมแบตเตอรี่ 15kWh และระบบ Full Backup', en: 'Hybrid 6kW system with a 15kWh battery and Full Backup.' },
    systemSize: '6', annualEnergy: '9,000', costSaving: '3,000 - 3,500', payback: '4-5',
    images: ['/projects/14-05-2025/1.webp', '/projects/14-05-2025/2.webp', '/projects/14-05-2025/3.webp', '/projects/14-05-2025/4.webp', '/projects/14-05-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Solis 6kW 1 Phase' },
      { name: 'Battery', detail: 'LVtopsun 15kWh' },
      { name: 'Solar Panel', detail: 'Longi 615W' }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Inverter 5 ปี', en: 'Inverter 5 years' },
      { th: 'แบตเตอรี่ 7 ปี', en: 'Battery 7 years' },
      { th: 'แผง 12-30 ปี', en: 'Panels 12-30 years' },
    ]
  },
  {
    id: 11, slug: 'hybrid-8kw-battery-20kwh-nakhon-pathom-11', category: 'residential', date: '2-06-2025',
    title: 'Hybrid 8kW + Battery 20kWh', location: 'นครปฐม',
    description: { th: 'ระบบ Hybrid 8kW พร้อมแบตเตอรี่ 20kWh และระบบสำรองไฟทั้งระบบ', en: 'Hybrid 8kW system with a 20kWh battery and whole-system backup power.' },
    systemSize: '8.82', annualEnergy: '13,230', costSaving: '4,000 - 4,500', payback: '4-5',
    images: ['/projects/2-06-2025/1.webp', '/projects/2-06-2025/2.webp', '/projects/2-06-2025/3.webp', '/projects/2-06-2025/4.webp', '/projects/2-06-2025/5.webp'],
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
    id: 12, slug: 'hybrid-6kw-battery-15kwh-sing-buri-12', category: 'residential', date: '9-06-2025',
    title: 'Hybrid 6kW + Battery 15kWh', location: 'สิงห์บุรี',
    description: { th: 'ระบบ Hybrid 6kW พร้อมแบตเตอรี่ 15kWh และระบบ Backup ลดค่าไฟได้ 3,500-4,000 บาท/เดือน', en: 'Hybrid 6kW system with a 15kWh battery and backup power, cutting electricity bills by 3,500-4,000 THB/month.' },
    systemSize: '6.765', annualEnergy: '10,148', costSaving: '3,500 - 4,000', payback: '4-5',
    images: ['/projects/9-06-2025/1.webp', '/projects/9-06-2025/2.webp', '/projects/9-06-2025/3.webp', '/projects/9-06-2025/4.webp', '/projects/9-06-2025/5.webp'],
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
    title: 'Hybrid 6kW Solis', location: 'นครพนม',
    description: { th: 'ระบบ Hybrid 6kW พร้อมแบตเตอรี่ 15kWh และระบบ Full Backup', en: 'Hybrid 6kW system with a 15kWh battery and Full Backup.' },
    systemSize: '6.5', annualEnergy: '9,750', costSaving: '3,000 - 3,500', payback: '4-5',
    images: ['/projects/1-08-2025/1.webp', '/projects/1-08-2025/2.webp', '/projects/1-08-2025/3.webp', '/projects/1-08-2025/4.webp', '/projects/1-08-2025/5.webp'],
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
    title: 'Hybrid 8kW + Battery 16kWh', location: 'นนทบุรี',
    description: { th: 'ระบบ Hybrid 8kW พร้อมแบตเตอรี่ 16kWh และระบบ Full Backup ลดค่าไฟได้ 3,800-4,200 บาท/เดือน', en: 'Hybrid 8kW system with a 16kWh battery and Full Backup, cutting electricity bills by 3,800-4,200 THB/month.' },
    systemSize: '7.8', annualEnergy: '11,700', costSaving: '3,800 - 4,200', payback: '4-5',
    images: ['/projects/12-12-2025/1.webp', '/projects/12-12-2025/2.webp', '/projects/12-12-2025/3.webp', '/projects/12-12-2025/4.webp', '/projects/12-12-2025/5.webp'],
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
    id: 41, slug: 'sigenergy-5kw-battery-18kwh-pathum-thani-41', category: 'residential', date: '17-12-2025',
    title: 'Sigenergy 5kW + Battery 18kWh', location: 'ปทุมธานี',
    description: { th: 'ระบบ Sigenergy 5kW พร้อมแบตเตอรี่ 18kWh ระบบ Full Backup สลับไฟ 0ms', en: 'Sigenergy 5kW system with an 18kWh battery and Full Backup with 0ms switchover.' },
    systemSize: '6.15', annualEnergy: '9,225', costSaving: '3,200 - 3,800', payback: '4-5',
    images: ['/projects/17-12-2025/1.webp', '/projects/17-12-2025/2.webp', '/projects/17-12-2025/3.webp', '/projects/17-12-2025/4.webp', '/projects/17-12-2025/5.webp'],
    equipment: [
      { name: 'Inverter', detail: 'Sigenstor 5kW 1 Phase' },
      { name: 'Gateway', detail: 'Sigen Energy Gateway 1 Phase' },
      { name: 'Battery', detail: { th: 'Sigenstor Battery 9kWh x 2 ลูก', en: 'Sigenstor Battery 9kWh x 2 units' } },
      { name: 'Solar Panel', detail: { th: 'Longi 615W x 10 แผง', en: 'Longi 615W x 10 panels' } }
    ],
    warranty: [
      { th: 'งานติดตั้ง 3 ปี', en: 'Installation 3 years' },
      { th: 'Gateway 2 ปี', en: 'Gateway 2 years' },
      { th: 'Inverter 10 ปี', en: 'Inverter 10 years' },
      { th: 'แบตเตอรี่ 10 ปี', en: 'Battery 10 years' },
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
// number 2; `skip` leaves out a photo with poster text on it.
export const projects = rawProjects.map((p) => ({
  ...p,
  images: p.images.slice(1).map((_, i) => i + 2)
    .filter((n) => n !== p.skip)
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
  'สิงห์บุรี': 'sing-buri',
  'ลพบุรี': 'lopburi',
  'มหาสารคาม': 'maha-sarakham',
  'นครพนม': 'nakhon-phanom',
  'ราชบุรี': 'ratchaburi',
  'ปทุมธานี': 'pathum-thani',
  'ตรัง': 'trang',
  'อุดรธานี': 'udon-thani',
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
