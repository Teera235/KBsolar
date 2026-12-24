// Articles that answer what people ask before buying. Prices are the package prices in components/Packages.jsx:
// change both together. Government rules and tariffs change: check `sources` again, then move `updated`.
// `jobs` are ids from data/projects.js shown under the article.
export const guides = [
  {
    slug: 'solar-5kw-price',
    published: '2026-12-24', updated: '2026-12-24',
    image: '/media/work/26-4-2025-2.webp',
    jobs: [2, 4, 50],
    title: { th: 'ติดโซลาร์เซลล์ 5kW ราคาเท่าไหร่ คุ้มไหม', en: 'What does a 5kW solar system cost, and is it worth it?' },
    description: {
      th: 'ราคาติดตั้งโซลาร์เซลล์ 5kW ปี 2569 เริ่มที่ 125,000 บาท ดูว่าลดค่าไฟได้เดือนละเท่าไหร่ และกี่ปีคืนทุนเมื่อใช้ไฟกลางวันมากหรือน้อย',
      en: '5kW solar installation starts at 125,000 THB in 2026. See the monthly saving and how the payback changes with how much power you use by day.',
    },
    answer: {
      th: 'ระบบ On-Grid 5kW ของ KB Solar เริ่มต้น 125,000 บาท ถ้าใช้ไฟที่ผลิตได้เองทั้งหมด จะลดค่าไฟได้ราว 2,300 บาทต่อเดือน และคืนทุนในประมาณ 4 ปีครึ่ง แต่ถ้ากลางวันไม่ค่อยมีคนอยู่บ้าน จะคืนทุนช้ากว่านั้น',
      en: 'A KB Solar 5kW on-grid system starts at 125,000 THB. If you use everything it produces, it saves about 2,300 THB a month and pays for itself in about four and a half years. If the house is mostly empty by day, it takes longer.',
    },
    sections: [
      {
        h: { th: 'ราคา 5kW แต่ละแบบ', en: '5kW prices by type of system' },
        table: {
          head: { th: ['ระบบ', 'แบตเตอรี่', 'ราคาเริ่มต้น'], en: ['System', 'Battery', 'Starting price'] },
          rows: [
            { th: ['On-Grid 5kW', 'ไม่มี', '125,000 บาท'], en: ['On-Grid 5kW', 'None', '125,000 THB'] },
            { th: ['Hybrid 5kW', '5 kWh', '185,000 บาท'], en: ['Hybrid 5kW', '5 kWh', '185,000 THB'] },
            { th: ['Off-Grid 5kW', '16 kWh', '220,000 บาท'], en: ['Off-Grid 5kW', '16 kWh', '220,000 THB'] },
          ],
        },
        p: {
          th: ['ราคาจริงขึ้นกับหลังคา ระยะเดินสาย และรุ่นอุปกรณ์ที่เลือก จึงต้องดูหน้างานก่อนเสนอราคา ไว้เทียบกัน ราคาอ้างอิงของโครงการโซลาร์ภาคประชาชนสำหรับระบบ 5 kWp อยู่ที่ 140,000 บาท'],
          en: ['The final price depends on the roof, the cable run and the equipment you choose, so we look at the site before quoting. For comparison, the government solar programme uses 140,000 THB as its reference price for 5 kWp.'],
        },
        link: { to: '/#packages', th: 'ดูแพ็คเกจทุกขนาด', en: 'See every package' },
      },
      {
        h: { th: 'คืนทุนกี่ปี อยู่ที่ใช้ไฟกลางวันแค่ไหน', en: 'Payback depends on how much you use by day' },
        p: {
          th: ['แผงผลิตไฟตอนกลางวัน ไฟที่ใช้ทันทีช่วยลดค่าไฟได้เต็มราคา ส่วนที่เหลือถ้าได้ขายคืน จะได้หน่วยละ 2.20 บาท ซึ่งน้อยกว่าราคาที่เราซื้อ ตารางนี้คิดจากระบบ 125,000 บาท ผลิตได้เฉลี่ย 600 หน่วยต่อเดือน'],
          en: ['Panels work by day. Power you use at once saves you the full price. The rest, if you are allowed to sell it, earns 2.20 THB a unit, which is less than you pay to buy it. This table assumes a 125,000 THB system producing 600 units (kWh) a month on average.'],
        },
        table: {
          head: { th: ['การใช้ไฟ', 'ได้เดือนละประมาณ', 'คืนทุนประมาณ'], en: ['How you use it', 'Worth per month', 'Payback'] },
          rows: [
            { th: ['ใช้เองทั้งหมด', '2,300 บาท', '4.5 ปี'], en: ['Use all of it', '2,300 THB', '4.5 years'] },
            { th: ['ใช้เอง 60% ขายส่วนที่เหลือ', '1,900 บาท', '5.5 ปี'], en: ['Use 60%, sell the rest', '1,900 THB', '5.5 years'] },
            { th: ['ใช้เอง 60% ไม่ได้ขาย', '1,400 บาท', '7.5 ปี'], en: ['Use 60%, sell nothing', '1,400 THB', '7.5 years'] },
          ],
        },
      },
      {
        h: { th: 'บ้านแบบไหนเหมาะกับ 5kW', en: 'Which homes suit 5kW' },
        list: {
          th: ['ค่าไฟเดือนละประมาณ 2,500-4,000 บาท', 'มีคนอยู่บ้านหรือเปิดแอร์ตอนกลางวัน', 'มีพื้นที่หลังคา 20-24 ตารางเมตร สำหรับแผงประมาณ 8 แผ่น'],
          en: ['The electricity bill is around 2,500-4,000 THB a month', 'Someone is home, or the air conditioning runs, during the day', 'The roof has 20-24 m² free for about 8 panels'],
        },
        p: {
          th: ['ถ้าค่าไฟไม่ถึง 2,500 บาท ระบบ 3kW ราคาเริ่มต้น 89,000 บาทมักพอดีกว่า ติดใหญ่เกินไปไฟจะเหลือทิ้งและคืนทุนช้าลง'],
          en: ['Below about 2,500 THB a month, a 3kW system from 89,000 THB usually fits better. An oversized system wastes power and takes longer to pay back.'],
        },
        link: { to: '/#calculator', th: 'ลองคำนวณจากค่าไฟของคุณ', en: 'Try it with your own bill' },
      },
      {
        h: { th: 'ลดราคาลงได้อีกด้วยสิทธิจากรัฐ', en: 'Government help can lower the price' },
        p: {
          th: ['ตอนนี้มีทั้งเงินสนับสนุนสูงสุด 75,000 บาท และสิทธิลดหย่อนภาษีสูงสุด 200,000 บาท แต่เลือกใช้ได้อย่างเดียว เงินสนับสนุนใช้ได้เฉพาะเมื่อติดตั้งกับบริษัทที่ขึ้นทะเบียนกับการไฟฟ้า จึงควรถามผู้ติดตั้งให้แน่ใจก่อนเซ็นสัญญา'],
          en: ['There is a subsidy of up to 75,000 THB and a tax deduction of up to 200,000 THB. You can use only one of them. The subsidy only applies if your installer is registered with the electricity authority, so ask before you sign.'],
        },
        link: { to: '/blog/solar-subsidy-or-tax-deduction', th: 'เทียบเงินช่วย 75,000 กับลดหย่อนภาษี', en: 'Compare the subsidy and the tax deduction' },
      },
    ],
    sources: [
      [{ th: 'การไฟฟ้าส่วนภูมิภาค (PEA) 15 ธ.ค. 2569: ราคาอ้างอิงและหน่วยไฟที่ผลิตได้', en: 'PEA, 15 Dec 2026: reference prices and output (in Thai)' }, 'https://www.pea.co.th/news/corporate-news/2761'],
      [{ th: 'การไฟฟ้านครหลวง (MEA): ค่าไฟงวด ม.ค.-เม.ย. 2570', en: 'MEA: electricity tariff, Jan-Apr 2027 (in Thai)' }, 'https://www.mea.or.th/public-relations/corporate-news-activities/announcement/mea-ft-electricity-tariff-jan-apr-2570'],
    ],
  },
  {
    slug: 'solar-subsidy-or-tax-deduction',
    published: '2026-12-24', updated: '2026-12-24',
    image: '/media/work/14-12-2026-2-2.webp',
    jobs: [50, 49, 44],
    title: { th: 'เงินช่วยติดโซลาร์ 75,000 บาท หรือลดหย่อนภาษี 200,000 เลือกอันไหนดี', en: '75,000 THB solar subsidy or 200,000 THB tax deduction: which to choose?' },
    description: {
      th: 'โซลาร์ภาคประชาชนช่วยสูงสุด 75,000 บาท ส่วนลดหย่อนภาษีสูงสุด 200,000 บาท ใช้พร้อมกันไม่ได้ เทียบเงินที่ได้จริง เงื่อนไข และวันหมดเขต',
      en: 'The home solar subsidy pays up to 75,000 THB and the tax deduction covers up to 200,000 THB, but not both. Compare what you really get, the conditions and the deadlines.',
    },
    answer: {
      th: 'ใช้พร้อมกันไม่ได้ ต้องเลือกอย่างเดียว ถ้าคุณสมบัติครบ เงินช่วย 75,000 บาทได้เงินมากกว่า เพราะลดหย่อน 200,000 บาทไม่ใช่ได้เงินคืน 200,000 บาท คนที่เสียภาษีอัตราสูงสุด 35% ก็ประหยัดได้มากที่สุด 70,000 บาท',
      en: 'You can only use one. If you qualify, the 75,000 THB subsidy is worth more. A 200,000 THB deduction is not 200,000 THB back: even at the top 35% tax rate it saves at most 70,000 THB.',
    },
    sections: [
      {
        h: { th: 'ได้เงินจริงเท่าไหร่', en: 'What you really get' },
        p: {
          th: ['ตัวอย่างระบบราคา 125,000 บาท โดยคิดว่าเงินได้ส่วนที่ลดหย่อนอยู่ในอัตราภาษีเดียวกันทั้งหมด'],
          en: ['Example for a 125,000 THB system, assuming the whole deduction falls in one tax bracket.'],
        },
        table: {
          head: { th: ['ทางเลือก', 'ได้ประมาณ', 'เหลือจ่ายสุทธิ'], en: ['Choice', 'Worth about', 'Net cost'] },
          rows: [
            { th: ['เงินสนับสนุน', '75,000 บาท', '50,000 บาท'], en: ['Subsidy', '75,000 THB', '50,000 THB'] },
            { th: ['ลดหย่อน ฐานภาษี 10%', '12,500 บาท', '112,500 บาท'], en: ['Deduction, 10% bracket', '12,500 THB', '112,500 THB'] },
            { th: ['ลดหย่อน ฐานภาษี 20%', '25,000 บาท', '100,000 บาท'], en: ['Deduction, 20% bracket', '25,000 THB', '100,000 THB'] },
            { th: ['ลดหย่อน ฐานภาษี 35%', '43,750 บาท', '81,250 บาท'], en: ['Deduction, 35% bracket', '43,750 THB', '81,250 THB'] },
          ],
        },
      },
      {
        h: { th: 'เงินสนับสนุน 75,000 บาท ใครได้บ้าง', en: 'Who can get the 75,000 THB subsidy' },
        list: {
          th: [
            'คนไทย ใช้ไฟประเภทบ้านอยู่อาศัย และชื่อตรงกับเจ้าของมิเตอร์',
            'ติดใหม่หรือติดเพิ่ม ขนาด 3-10 kWp',
            'ใช้ผู้ติดตั้งที่ขึ้นทะเบียนกับการไฟฟ้าในพื้นที่เท่านั้น',
            'ได้คนละ 1 ครั้ง ตามที่จ่ายจริง ไม่เกิน 75,000 บาท',
            'ผู้ถือบัตรสวัสดิการแห่งรัฐสมัครได้ แต่จะขอสิทธิช่วยค่าไฟของบัตรไม่ได้ 20 ปี',
          ],
          en: [
            'Thai nationals on a residential tariff, with the meter in their own name',
            'New systems or additions of 3-10 kWp',
            'Installed by a company registered with the local electricity authority',
            'Once per person, for what you actually paid, up to 75,000 THB',
            'State welfare card holders may apply, but give up the card\'s electricity allowance for 20 years',
          ],
        },
        p: {
          th: ['ระบบที่เล็กกว่า 5 kWp และไม่กู้เงิน รัฐจ่ายให้ผู้ติดตั้งโดยตรง คุณจ่ายแค่ส่วนที่เกิน ส่วนระบบ 5-10 kWp ที่ไม่กู้ ต้องจ่ายเต็มก่อนแล้วรอรับเงินคืนภายหลัง'],
          en: ['Below 5 kWp without a loan, the state pays the installer directly and you pay only the difference. For 5-10 kWp without a loan, you pay in full first and get the money back later.'],
        },
      },
      {
        h: { th: 'วันที่ต้องจำ', en: 'Dates to remember' },
        table: {
          head: { th: ['ขั้นตอน', 'ภายในวันที่'], en: ['Step', 'By'] },
          rows: [
            { th: ['ลงทะเบียนรับเงินสนับสนุน', '31 มีนาคม 2570 หรือจนกว่าเงินจะหมด'], en: ['Register for the subsidy', '31 March 2027, or until the money runs out'] },
            { th: ['ยื่นขอเชื่อมต่อกับการไฟฟ้า', '31 สิงหาคม 2570'], en: ['Apply to connect to the grid', '31 August 2027'] },
            { th: ['เชื่อมต่อสำเร็จ', '30 กันยายน 2570'], en: ['Connection completed', '30 September 2027'] },
            { th: ['สิทธิลดหย่อนภาษีหมดอายุ', '31 ธันวาคม 2571'], en: ['Tax deduction ends', '31 December 2028'] },
          ],
        },
        p: {
          th: ['กรุงเทพฯ นนทบุรี และสมุทรปราการลงทะเบียนที่ peoplesolar.mea.or.th จังหวัดอื่นที่ peoplesolar.pea.co.th ทั้งสองเว็บมีรายชื่อผู้ติดตั้งที่ขึ้นทะเบียนให้ค้นหา ลงทะเบียนแล้วยังไม่ถือว่าได้เงิน ต้องผ่านการตรวจตามเงื่อนไขก่อน'],
          en: ['Register at peoplesolar.mea.or.th for Bangkok, Nonthaburi and Samut Prakan, or peoplesolar.pea.co.th elsewhere. Both sites list the registered installers. Registering does not mean the money is approved; your case is checked first.'],
        },
      },
      {
        h: { th: 'เมื่อไหร่ควรใช้ลดหย่อนภาษีแทน', en: 'When to use the tax deduction instead' },
        list: {
          th: [
            'ลงทะเบียนรับเงินสนับสนุนไม่ทัน หรือคุณสมบัติไม่ครบ',
            'อยากใช้ผู้ติดตั้งที่ไม่ได้อยู่ในรายชื่อของโครงการ',
            'ถือบัตรสวัสดิการแห่งรัฐ และไม่อยากเสียสิทธิช่วยค่าไฟ',
          ],
          en: [
            'You missed the subsidy registration or do not qualify',
            'You want an installer who is not on the programme\'s list',
            'You hold a state welfare card and want to keep its electricity allowance',
          ],
        },
        p: {
          th: ['สิทธิภาษีใช้ได้ครั้งเดียว กับระบบที่เชื่อมต่อการไฟฟ้า ขนาดไม่เกิน 10 kW และต้องได้ใบกำกับภาษีอิเล็กทรอนิกส์ (e-Tax Invoice) ที่มีเลขผู้เสียภาษีของคุณ ถามผู้ติดตั้งเรื่องใบนี้ก่อนจ่ายเงิน สิทธิจะอยู่ในปีภาษีที่เชื่อมต่อระบบสำเร็จ ไม่ใช่ปีที่จ่ายเงิน'],
          en: ['The deduction can be used once, for a grid-connected system of up to 10 kW, and needs an e-Tax Invoice showing your tax ID. Ask the installer about it before you pay. It counts in the tax year the system is connected, not the year you paid.'],
        },
      },
    ],
    sources: [
      [{ th: 'การไฟฟ้านครหลวง (MEA): หลักเกณฑ์โซลาร์ภาคประชาชน', en: 'MEA: home solar programme rules (in Thai)' }, 'https://peoplesolar.mea.or.th/'],
      [{ th: 'การไฟฟ้าส่วนภูมิภาค (PEA) 15 ธ.ค. 2569: ปรับเกณฑ์เป็น 75,000 บาท', en: 'PEA, 15 Dec 2026: support raised to 75,000 THB (in Thai)' }, 'https://www.pea.co.th/news/corporate-news/2761'],
      [{ th: 'การไฟฟ้านครหลวง (MEA): กู้หรือไม่กู้ก็ร่วมได้', en: 'MEA: joining with or without a loan (in Thai)' }, 'https://www.mea.or.th/public-relations/corporate-news-activities/announcement/mea-solar-subsidy-75000-no-loan-required'],
      [{ th: 'กรมสรรพากร: ประกาศอธิบดี ฉบับที่ 470', en: 'Revenue Department: Director-General notification no. 470 (in Thai)' }, 'https://www.rd.go.th/fileadmin/user_upload/kormor/newlaw/dg470A.pdf'],
    ],
  },
  {
    slug: 'solar-battery-worth-it',
    published: '2026-12-24', updated: '2026-12-24',
    image: '/media/work/19-12-2026-2-3.webp',
    jobs: [51, 53, 8],
    title: { th: 'ติดโซลาร์ต้องมีแบตเตอรี่ไหม ใช้กี่ kWh ถึงพอ', en: 'Do you need a solar battery, and how many kWh?' },
    description: {
      th: 'แบตเตอรี่โซลาร์เหมาะกับบ้านที่ไฟดับบ่อยหรือใช้ไฟกลางคืนมาก ดูว่าแบต 5, 10 และ 16 kWh สำรองไฟได้กี่ชั่วโมง และราคาต่างกันเท่าไหร่',
      en: 'A solar battery suits homes with frequent outages or heavy night use. See how long 5, 10 and 16 kWh last and what each costs.',
    },
    answer: {
      th: 'ถ้าไฟไม่ค่อยดับและใช้ไฟกลางวันเป็นหลัก ยังไม่ต้องมีแบตเตอรี่ ถ้าไฟดับบ่อยหรือใช้ไฟกลางคืนมาก แบตเตอรี่ 10 kWh เป็นขนาดที่พอดีกับหลายบ้าน สำรองไฟได้ราว 6-8 ชั่วโมง',
      en: 'If outages are rare and you use most power by day, you can do without one. If the power fails often or you use a lot at night, 10 kWh suits many homes and gives about 6-8 hours of backup.',
    },
    sections: [
      {
        h: { th: 'ไม่มีแบตเตอรี่ ไฟดับแล้วโซลาร์ก็ดับด้วย', en: 'Without a battery, solar stops when the grid does' },
        p: {
          th: ['ระบบ On-Grid จะหยุดจ่ายไฟทันทีเมื่อไฟหลวงดับ แม้แดดจะแรง เพื่อไม่ให้ไฟไหลย้อนไปโดนช่างที่กำลังซ่อมสาย ถ้าอยากมีไฟใช้ตอนไฟดับ ต้องเป็นระบบ Hybrid ที่มีแบตเตอรี่'],
          en: ['An on-grid system shuts off at once when the grid fails, even in full sun, so that power does not flow back to people repairing the lines. To keep the lights on you need a hybrid system with a battery.'],
        },
        link: { to: '/blog/hybrid-solar-system', th: 'ระบบ Hybrid ทำงานอย่างไร', en: 'How a hybrid system works' },
      },
      {
        h: { th: 'แบตเตอรี่แต่ละขนาดใช้ได้กี่ชั่วโมง', en: 'How long each size lasts' },
        table: {
          head: { th: ['แพ็คเกจ Hybrid', 'แบตเตอรี่', 'สำรองไฟได้', 'ราคาเริ่มต้น'], en: ['Hybrid package', 'Battery', 'Backup', 'Starting price'] },
          rows: [
            { th: ['5kW', '5 kWh', '3-4 ชม.', '185,000 บาท'], en: ['5kW', '5 kWh', '3-4 hrs', '185,000 THB'] },
            { th: ['6kW', '10 kWh', '6-8 ชม.', '245,000 บาท'], en: ['6kW', '10 kWh', '6-8 hrs', '245,000 THB'] },
            { th: ['8kW', '16 kWh', '10-12 ชม.', '320,000 บาท'], en: ['8kW', '16 kWh', '10-12 hrs', '320,000 THB'] },
          ],
        },
        p: {
          th: ['ชั่วโมงในตารางเท่ากับใช้ไฟต่อเนื่องราว 1.4 kW ถ้าเปิดแอร์หลายตัวพร้อมกันจะหมดเร็วกว่านี้ ถ้าเปิดแค่ไฟ พัดลม ตู้เย็น จะอยู่ได้นานกว่า'],
          en: ['These hours assume a steady load of about 1.4 kW. Several air conditioners at once will drain it faster; just lights, fans and a fridge will last longer.'],
        },
      },
      {
        h: { th: 'แบตเตอรี่ช่วยประหยัดได้แค่ไหน', en: 'How much a battery saves' },
        p: {
          th: [
            'แบตเตอรี่เก็บไฟที่เหลือตอนกลางวันไว้ใช้ตอนกลางคืน ถ้าเติมเต็มและใช้หมด 5 kWh ทุกวัน จะแทนไฟที่ต้องซื้อได้ 150 หน่วยต่อเดือน หรือประมาณ 580 บาท ที่ค่าไฟบ้านเฉลี่ย 3.86 บาทต่อหน่วยก่อน VAT',
            'ถ้ามองแค่เรื่องเงิน แบตเตอรี่คืนทุนช้ากว่าแผง เหตุผลหลักที่ควรติดจึงเป็นเรื่องมีไฟใช้ตอนไฟดับ และการใช้ไฟกลางคืนมาก',
          ],
          en: [
            'A battery stores spare daytime power for the night. Filling and using 5 kWh every day replaces 150 units a month, about 580 THB at the average home rate of 3.86 THB a unit before VAT.',
            'On money alone, a battery pays back more slowly than panels. The main reasons to have one are power during outages and heavy use at night.',
          ],
        },
      },
      {
        h: { th: 'ควรติดแบตเตอรี่เลย ถ้า', en: 'Get a battery now if' },
        list: {
          th: ['ไฟดับหรือไฟตกบ่อย', 'มีคนป่วย ตู้แช่ หรืออุปกรณ์ที่ขาดไฟไม่ได้', 'ทุกคนออกไปทำงานตอนกลางวัน แล้วใช้ไฟหนักตอนเย็นถึงเช้า', 'ชาร์จรถไฟฟ้าตอนกลางคืน'],
          en: ['Outages or voltage drops are common', 'Someone is ill, or a freezer or other equipment cannot lose power', 'Everyone is out by day and you use most power from evening to morning', 'You charge an electric car at night'],
        },
        p: {
          th: ['ถ้ายังไม่แน่ใจ เริ่มจากอินเวอร์เตอร์แบบ Hybrid ก่อน แล้วค่อยเพิ่มแบตเตอรี่ทีหลังก็ได้ แต่ควรเลือกรุ่นที่รองรับตั้งแต่แรก'],
          en: ['If you are not sure, you can start with a hybrid inverter and add the battery later. Choose a model that supports it from the start.'],
        },
      },
    ],
    sources: [
      [{ th: 'การไฟฟ้านครหลวง (MEA): ค่าไฟงวด ม.ค.-เม.ย. 2570', en: 'MEA: electricity tariff, Jan-Apr 2027 (in Thai)' }, 'https://www.mea.or.th/public-relations/corporate-news-activities/announcement/mea-ft-electricity-tariff-jan-apr-2570'],
    ],
  },
  {
    slug: 'single-phase-or-three-phase-solar',
    published: '2026-12-24', updated: '2026-12-24',
    image: '/media/work/14-12-2026-2-4.webp',
    jobs: [44, 52, 3],
    title: { th: 'บ้านไฟ 1 เฟส กับ 3 เฟส ติดโซลาร์ต่างกันอย่างไร', en: 'Solar for single-phase and three-phase homes' },
    description: {
      th: 'วิธีดูว่าบ้านเป็นไฟ 1 เฟสหรือ 3 เฟสจากมิเตอร์ และเลือกอินเวอร์เตอร์โซลาร์ให้ถูกแบบ พร้อมงานติดตั้งจริงของบ้านไฟ 3 เฟส',
      en: 'How to tell from the meter whether a home is single-phase or three-phase, and how to pick the right solar inverter, with real three-phase installations.',
    },
    answer: {
      th: 'บ้านไฟ 1 เฟสใช้อินเวอร์เตอร์ 1 เฟส บ้านไฟ 3 เฟสควรใช้อินเวอร์เตอร์ 3 เฟส เพื่อให้ไฟจากโซลาร์ไปถึงเครื่องใช้ไฟฟ้าทุกเฟส ดูได้จากตัวหนังสือบนมิเตอร์หน้าบ้าน',
      en: 'A single-phase home uses a single-phase inverter. A three-phase home should use a three-phase one, so solar power reaches the appliances on every phase. The label on your meter tells you which you have.',
    },
    sections: [
      {
        h: { th: 'ดูที่มิเตอร์ก็รู้', en: 'Check your meter' },
        table: {
          head: { th: ['', 'ไฟ 1 เฟส', 'ไฟ 3 เฟส'], en: ['', 'Single-phase', 'Three-phase'] },
          rows: [
            { th: ['บนมิเตอร์เขียนว่า', '1 เฟส 2 สาย หรือ 220V / 230V', '3 เฟส 4 สาย หรือ 380V / 400V'], en: ['The meter says', '1 phase 2 wire, or 220V / 230V', '3 phase 4 wire, or 380V / 400V'] },
            { th: ['สายไฟเข้าบ้าน', '2 เส้น', '4 เส้น'], en: ['Wires to the house', '2', '4'] },
            { th: ['มักเจอใน', 'บ้านทั่วไป', 'บ้านหลังใหญ่ แอร์หลายตัว หรือมีที่ชาร์จรถไฟฟ้า'], en: ['Usually found in', 'Most homes', 'Large homes with many air conditioners or an EV charger'] },
          ],
        },
        p: {
          th: ['ถ้าไม่แน่ใจ ถ่ายรูปมิเตอร์กับบิลค่าไฟส่งมาทาง LINE เราดูให้ได้'],
          en: ['Not sure? Send us a photo of the meter and your electricity bill on LINE and we will check for you.'],
        },
      },
      {
        h: { th: 'ทำไมบ้าน 3 เฟสควรใช้อินเวอร์เตอร์ 3 เฟส', en: 'Why a three-phase home needs a three-phase inverter' },
        p: {
          th: ['ในบ้าน 3 เฟส เครื่องใช้ไฟฟ้าถูกแบ่งไปอยู่คนละเฟส อินเวอร์เตอร์ 1 เฟสจ่ายไฟเข้าได้แค่เฟสเดียว พอไฟดับ วงจรที่อยู่เฟสอื่นก็ไม่ได้ไฟสำรอง ส่วนแบบ 3 เฟสจ่ายไฟได้ครบทุกเฟส และรองรับอุปกรณ์ 3 เฟส เช่น แอร์ขนาดใหญ่หรือปั๊มน้ำ'],
          en: ['In a three-phase home the appliances are split between phases. A single-phase inverter feeds only one, so in an outage the circuits on the others get no backup. A three-phase inverter feeds them all and can run three-phase equipment such as large air conditioners or pumps.'],
        },
      },
      {
        h: { th: 'บ้านไฟ 1 เฟสติดได้ใหญ่แค่ไหน', en: 'How big can a single-phase system be?' },
        p: {
          th: [
            'แพ็คเกจ 1 เฟสของเรามีตั้งแต่ 3 ถึง 8 kW ซึ่งพอสำหรับบ้านส่วนใหญ่ ขนาดที่ติดได้จริงขึ้นกับขนาดมิเตอร์และข้อกำหนดของการไฟฟ้าในพื้นที่ เราตรวจให้ก่อนออกแบบ',
            'ถ้าจะขายไฟส่วนเกิน โครงการรับซื้อไม่เกิน 5 kW ต่อมิเตอร์ ติดใหญ่กว่านั้นได้ แต่ส่วนที่ขายได้มีเพดาน',
          ],
          en: [
            'Our single-phase packages run from 3 to 8 kW, enough for most homes. The real limit depends on your meter and the local electricity authority\'s rules, which we check before designing.',
            'If you want to sell surplus power, the programme buys up to 5 kW per meter. You can install more, but what you can sell is capped.',
          ],
        },
      },
      {
        h: { th: 'ต้องเปลี่ยนเป็นไฟ 3 เฟสก่อนไหม', en: 'Should you upgrade to three-phase first?' },
        p: {
          th: ['ไม่ต้องเปลี่ยนเพราะโซลาร์อย่างเดียว ควรเปลี่ยนเมื่อบ้านใช้ไฟมากจนมิเตอร์เดิมไม่พอ เช่น เพิ่มแอร์หลายตัวหรือติดที่ชาร์จรถไฟฟ้าขนาดใหญ่ ถ้ามีแผนแบบนั้นอยู่แล้ว ให้เปลี่ยนก่อนติดโซลาร์ จะได้ไม่ต้องซื้ออินเวอร์เตอร์สองครั้ง'],
          en: ['Not for solar alone. Upgrade when the house needs more than the current meter can give, for example with several new air conditioners or a large EV charger. If that is already the plan, upgrade before going solar so you do not buy an inverter twice.'],
        },
      },
    ],
    sources: [
      [{ th: 'การไฟฟ้าส่วนภูมิภาค (PEA) 15 ธ.ค. 2569: เงื่อนไขขายไฟส่วนเกิน', en: 'PEA, 15 Dec 2026: rules for selling surplus power (in Thai)' }, 'https://www.pea.co.th/news/corporate-news/2761'],
    ],
  },
];
