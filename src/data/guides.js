// Articles that answer what people ask before buying. Prices are the package prices in data/prices.js:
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
        link: { to: '/add-battery-to-solar', th: 'มีโซลาร์อยู่แล้ว ดูวิธีเพิ่มแบตเตอรี่', en: 'Already have solar? How to add a battery' },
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
          th: ['ไฟดับหรือไฟตกบ่อย', 'มีคนป่วย ตู้แช่ หรืออุปกรณ์ที่ขาดไฟไม่ได้', 'ทุกคนออกไปทำงานตอนกลางวัน แล้วใช้ไฟหนักตอนเย็นถึงเช้า'],
          en: ['Outages or voltage drops are common', 'Someone is ill, or a freezer or other equipment cannot lose power', 'Everyone is out by day and you use most power from evening to morning'],
        },
        p: {
          th: ['ถ้ายังไม่แน่ใจ เริ่มจากอินเวอร์เตอร์แบบ Hybrid ก่อน แล้วค่อยเพิ่มแบตเตอรี่ทีหลังก็ได้ แต่ควรเลือกรุ่นที่รองรับตั้งแต่แรก'],
          en: ['If you are not sure, you can start with a hybrid inverter and add the battery later. Choose a model that supports it from the start.'],
        },
        link: { to: '/solar-factory-hotel-shop', th: 'ดูโรงแรมและร้านค้าที่ใช้แบตเตอรี่สำรองไฟ', en: 'See a hotel and shops with battery backup' },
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
        link: { to: '/solar-ev-3-phase', th: 'ดูงานไฟ 3 เฟสและงานที่มีที่ชาร์จรถ', en: 'See our three-phase and EV charger jobs' },
      },
    ],
    sources: [
      [{ th: 'การไฟฟ้าส่วนภูมิภาค (PEA) 15 ธ.ค. 2569: เงื่อนไขขายไฟส่วนเกิน', en: 'PEA, 15 Dec 2026: rules for selling surplus power (in Thai)' }, 'https://www.pea.co.th/news/corporate-news/2761'],
    ],
  },
  {
    slug: 'solar-size-by-electricity-bill',
    published: '2026-12-24', updated: '2026-12-24',
    image: '/media/work/12-07-2026-3.webp',
    jobs: [56, 4, 72],
    title: { th: 'ค่าไฟ 2,000-6,000 บาท ติดโซลาร์กี่ kW ดี', en: 'What size solar system do you need for your electricity bill?' },
    description: {
      th: 'ค่าไฟ 2,000 3,000 4,000 หรือ 6,000 บาท ควรติดโซลาร์กี่ kW ราคาเท่าไหร่ และกี่ปีคืนทุน พร้อมวิธีจดมิเตอร์เองเพื่อดูว่าบ้านใช้ไฟกลางวันแค่ไหน',
      en: 'What size suits a bill of 2,000 to 6,000 THB a month, what it costs and how long it takes to pay back, plus how to read your own meter to find your daytime use.',
    },
    answer: {
      th: 'ค่าไฟไม่ถึง 2,500 บาทเหมาะกับ 3kW ค่าไฟ 2,500-4,000 บาทเหมาะกับ 5kW และค่าไฟ 4,000-6,000 บาทเหมาะกับ 6-8kW แต่ถ้ากลางวันไม่มีคนอยู่บ้าน ให้ลดลงหนึ่งขนาด เพราะแผงผลิตไฟเฉพาะตอนมีแดด',
      en: 'Below 2,500 THB a month, 3kW fits. For 2,500-4,000 THB choose 5kW, and for 4,000-6,000 THB choose 6-8kW. If the house is empty by day, go one size down, because panels only work while the sun is up.',
    },
    sections: [
      {
        h: { th: 'ค่าไฟเท่านี้ ติดขนาดไหน', en: 'Sizes and prices by bill' },
        p: {
          th: ['ค่าไฟและเงินที่ลดได้คิดเป็นต่อเดือน ราคาเป็นราคาเริ่มต้นของระบบ On-Grid โดยคิดว่าบ้านใช้ไฟกลางวันครึ่งหนึ่งของทั้งหมด นับเฉพาะไฟที่ใช้เอง ไม่รวมเงินจากการขายไฟ'],
          en: ['Bills and savings are per month, and prices are starting prices for on-grid systems. The table assumes a home that uses half its power by day. Only power you use yourself is counted, not money from selling the rest.'],
        },
        table: {
          head: { th: ['ค่าไฟ (บาท)', 'ขนาด', 'ราคา (บาท)', 'ลดได้ (บาท)', 'คืนทุน (ปี)'], en: ['Bill (THB)', 'Size', 'Price (THB)', 'Saves (THB)', 'Payback (years)'] },
          rows: [
            { th: ['2,000', '3kW', '89,000', '1,000', '7.4'], en: ['2,000', '3kW', '89,000', '1,000', '7.4'] },
            { th: ['3,000', '5kW', '125,000', '1,500', '6.9'], en: ['3,000', '5kW', '125,000', '1,500', '6.9'] },
            { th: ['4,000', '5kW', '125,000', '2,000', '5.2'], en: ['4,000', '5kW', '125,000', '2,000', '5.2'] },
            { th: ['5,000', '8kW', '175,000', '2,500', '5.8'], en: ['5,000', '8kW', '175,000', '2,500', '5.8'] },
            { th: ['6,000', '8kW', '175,000', '3,000', '4.9'], en: ['6,000', '8kW', '175,000', '3,000', '4.9'] },
          ],
        },
        link: { to: '/#calculator', th: 'ใส่ค่าไฟของคุณเพื่อคำนวณ', en: 'Work it out with your own bill' },
      },
      {
        h: { th: 'ค่าไฟเท่ากัน แต่ขนาดที่เหมาะไม่เท่ากัน', en: 'Same bill, different size' },
        p: {
          th: ['บ้านสองหลังจ่ายค่าไฟ 4,000 บาทเหมือนกัน หลังที่เปิดแอร์ทำงานอยู่บ้านใช้ไฟจากแผงได้มากกว่าหลังที่กลับมาเปิดแอร์ตอนค่ำ ขนาดที่คุ้มจึงต่างกัน'],
          en: ['Two homes may both pay 4,000 THB. The one that runs the air conditioning by day uses far more of its solar power than the one that switches it on in the evening, so the size worth buying differs.'],
        },
        table: {
          head: { th: ['ใช้ไฟกลางวัน', 'ขนาด', 'ลดได้ต่อเดือน', 'คืนทุน'], en: ['Used by day', 'Size', 'Saves a month', 'Payback'] },
          rows: [
            { th: ['30%', '3kW', '1,200 บาท', '6.2 ปี'], en: ['30%', '3kW', '1,200 THB', '6.2 years'] },
            { th: ['50%', '5kW', '2,000 บาท', '5.2 ปี'], en: ['50%', '5kW', '2,000 THB', '5.2 years'] },
            { th: ['70%', '5kW', '2,300 บาท', '4.5 ปี'], en: ['70%', '5kW', '2,300 THB', '4.5 years'] },
          ],
        },
        link: { to: '/solar-factory-hotel-shop', th: 'ค่าไฟหลักหมื่นขึ้นไป ดูงานโรงงาน โรงแรม และร้านค้า', en: 'Bill over 10,000 THB? See factory, hotel and shop jobs' },
      },
      {
        h: { th: 'วิธีดูว่าบ้านใช้ไฟกลางวันแค่ไหน', en: 'How to find your daytime use' },
        list: {
          th: [
            'จดเลขมิเตอร์ตอน 8 โมงเช้า แล้วจดอีกครั้งตอน 5 โมงเย็น เลขที่ต่างกันคือหน่วยไฟที่ใช้กลางวัน',
            'ทำแบบนี้ทั้งวันทำงานและวันหยุด แล้วหาค่าเฉลี่ยต่อวัน',
            'คูณ 30 แล้วหารด้วย 120 จะได้ขนาดระบบเป็น kW เช่น ใช้กลางวันวันละ 20 หน่วย เท่ากับ 600 หน่วยต่อเดือน จึงพอดีกับ 5kW',
          ],
          en: [
            'Note the meter at 8 am and again at 5 pm. The difference is what you used by day.',
            'Do this on working days and days off, then take the daily average.',
            'Multiply by 30 and divide by 120 to get the size in kW. For example, 20 units a day is 600 a month, which suits 5kW.',
          ],
        },
        p: {
          th: ['เลข 120 คือหน่วยไฟที่แผง 1 kW ผลิตได้โดยเฉลี่ยต่อเดือน หลังคาที่มีเงาบังหรือหันไปทางเหนือจะได้น้อยกว่านี้'],
          en: ['One kW of panels produces about 120 units (kWh) a month on average. A shaded or north-facing roof gives less.'],
        },
      },
      {
        h: { th: 'ก่อนเลือกขนาดใหญ่ขึ้น', en: 'Before you go bigger' },
        list: {
          th: [
            'ถ้ากำลังจะเพิ่มแอร์หรือซื้อรถไฟฟ้า ให้คิดเผื่อตั้งแต่แรก',
            'ดูพื้นที่หลังคา 3kW ใช้ 12-15 ตารางเมตร 5kW ใช้ 20-24 ตารางเมตร และ 8kW ใช้ 30-36 ตารางเมตร',
            'ดูขนาดมิเตอร์ เพราะการไฟฟ้ากำหนดขนาดระบบสูงสุดตามมิเตอร์',
          ],
          en: [
            'If you plan to add air conditioners or buy an electric car, allow for it now',
            'Check the roof: 3kW needs 12-15 m², 5kW needs 20-24 m² and 8kW needs 30-36 m²',
            'Check the meter, because the electricity authority caps the system size by meter',
          ],
        },
        link: { to: '/blog/solar-permit', th: 'ดูขนาดสูงสุดของมิเตอร์แต่ละแบบ', en: 'See the limit for each meter' },
      },
    ],
    sources: [
      [{ th: 'การไฟฟ้าส่วนภูมิภาค (PEA) 15 ธ.ค. 2569: หน่วยไฟที่ผลิตได้', en: 'PEA, 15 Dec 2026: solar output (in Thai)' }, 'https://www.pea.co.th/news/corporate-news/2761'],
      [{ th: 'การไฟฟ้านครหลวง (MEA): ค่าไฟงวด ม.ค.-เม.ย. 2570', en: 'MEA: electricity tariff, Jan-Apr 2027 (in Thai)' }, 'https://www.mea.or.th/public-relations/corporate-news-activities/announcement/mea-ft-electricity-tariff-jan-apr-2570'],
    ],
  },
  {
    slug: 'solar-permit',
    published: '2026-12-24', updated: '2026-12-24',
    image: '/media/work/19-07-2026-3.webp',
    jobs: [58, 2, 14],
    title: { th: 'ติดโซลาร์เซลล์บ้านต้องขออนุญาตอะไรบ้าง', en: 'What permits does a home solar system need?' },
    description: {
      th: 'ติดโซลาร์บ้านต้องขออนุญาตใครบ้าง ใช้เองไม่ขายไฟต้องแจ้งไหม ต้องขอ อ.1 หรือไม่ และมิเตอร์แต่ละขนาดติดได้สูงสุดกี่ kW',
      en: 'Who to ask before installing solar at home in Thailand, whether you must apply if you do not sell power, and the largest system each meter allows.',
    },
    answer: {
      th: 'ถ้าระบบต่อกับไฟหลวง ต้องขอเชื่อมต่อกับการไฟฟ้า แม้จะใช้เองไม่ขายไฟ ส่วนใบอนุญาตดัดแปลงอาคาร (อ.1) ไม่ต้องขอแล้ว ถ้าแผงและโครงหนักไม่เกิน 20 กิโลกรัมต่อตารางเมตร และระบบขนาดบ้านไม่ต้องขอใบอนุญาตผลิตไฟฟ้าจาก กกพ.',
      en: 'Any system wired to the grid needs approval from the electricity authority, even if you never sell power. A building permit is no longer needed when the panels and frame weigh no more than 20 kg per square metre, and a home system needs no generation licence.',
    },
    sections: [
      {
        h: { th: 'เรื่องไหนต้องขอ เรื่องไหนไม่ต้อง', en: 'What you need and what you do not' },
        table: {
          head: { th: ['เรื่อง', 'ต้องขอไหม'], en: ['Item', 'Needed?'] },
          rows: [
            { th: ['ขอเชื่อมต่อกับ กฟน. หรือ กฟภ.', 'ต้องขอ ทั้งระบบ On-Grid และ Hybrid'], en: ['Grid connection with MEA or PEA', 'Yes, for on-grid and hybrid systems'] },
            { th: ['ใบอนุญาตดัดแปลงอาคาร (อ.1)', 'ไม่ต้อง ถ้าหนักไม่เกิน 20 กก. ต่อ ตร.ม.'], en: ['Building permit', 'No, up to 20 kg per m²'] },
            { th: ['ใบอนุญาตผลิตไฟฟ้าจาก กกพ.', 'ไม่ต้อง ถ้าเล็กกว่า 1,000 kVA'], en: ['Generation licence from the regulator (ERC)', 'No, below 1,000 kVA'] },
            { th: ['ขายไฟส่วนเกิน', 'ต้องสมัครโครงการเพิ่ม'], en: ['Selling surplus power', 'Yes, a separate application'] },
            { th: ['ระบบ Off-Grid ที่ไม่ต่อไฟหลวง', 'ไม่ต้องขอเชื่อมต่อ'], en: ['Off-grid system, not wired to the grid', 'No connection approval'] },
          ],
        },
        p: {
          th: ['กฎเรื่องน้ำหนักเปลี่ยนเมื่อ 19 พฤศจิกายน 2568 ของเดิมต้องให้วิศวกรโยธารับรองและแจ้งท้องถิ่นก่อน ถึงกฎใหม่จะไม่บังคับ ก็ยังควรตรวจโครงหลังคาก่อนติดทุกครั้ง โดยเฉพาะบ้านเก่า'],
          en: ['The weight rule changed on 19 November 2025. Before that, a civil engineer had to certify the roof and the local office had to be told. The roof structure should still be checked before every installation, above all on an older house.'],
        },
      },
      {
        h: { th: 'มิเตอร์ขนาดนี้ ติดได้สูงสุดเท่าไหร่', en: 'The largest system for each meter' },
        p: {
          th: ['ตารางนี้เป็นเกณฑ์ของการไฟฟ้านครหลวง (กรุงเทพฯ นนทบุรี สมุทรปราการ) จังหวัดอื่นให้ถามการไฟฟ้าในพื้นที่ ขนาดมิเตอร์เขียนอยู่บนหน้ามิเตอร์'],
          en: ['These are the limits of MEA, which serves Bangkok, Nonthaburi and Samut Prakan. Elsewhere, ask your local office. The meter size is printed on its face.'],
        },
        table: {
          head: { th: ['มิเตอร์', 'ไฟ 1 เฟส', 'ไฟ 3 เฟส'], en: ['Meter', 'Single-phase', 'Three-phase'] },
          rows: [
            { th: ['5(15)', '2.3 kW', '-'], en: ['5(15)', '2.3 kW', '-'] },
            { th: ['15(45)', '6.9 kW', '20.8 kW'], en: ['15(45)', '6.9 kW', '20.8 kW'] },
            { th: ['30(100)', '17.3 kW', '52 kW'], en: ['30(100)', '17.3 kW', '52 kW'] },
          ],
        },
        link: { to: '/blog/single-phase-or-three-phase-solar', th: 'วิธีดูว่าบ้านเป็นไฟ 1 เฟสหรือ 3 เฟส', en: 'How to tell single-phase from three-phase' },
      },
      {
        h: { th: 'ขั้นตอนกับการไฟฟ้า', en: 'Steps with the electricity authority' },
        list: {
          th: [
            'ยื่นคำขอออนไลน์ กฟน. ที่ myenergy.mea.or.th หรือ กฟภ. ที่ ppim.pea.co.th',
            'ส่งเอกสาร เช่น สำเนาบัตรประชาชนเจ้าของมิเตอร์ รูปสถานที่ และแบบวงจรไฟฟ้าที่วิศวกรลงชื่อ',
            'การไฟฟ้าตรวจเอกสาร แล้วให้ชำระค่าขอเชื่อมต่อ',
            'เจ้าหน้าที่ตรวจระบบที่ติดตั้งเสร็จ แล้วจึงออกหนังสือรับรองการเชื่อมต่อ',
          ],
          en: [
            'Apply online: myenergy.mea.or.th for MEA or ppim.pea.co.th for PEA',
            'Send the documents, such as the meter owner\'s ID card, photos of the site and a wiring diagram signed by an engineer',
            'The authority checks them and asks for the connection fee',
            'Staff inspect the finished system, then issue the connection certificate',
          ],
        },
        p: {
          th: ['อินเวอร์เตอร์ต้องเป็นรุ่นที่อยู่ในรายชื่อของการไฟฟ้า ขอดูชื่อรุ่นก่อนเซ็นสัญญา ลูกค้าของเราไม่ต้องยื่นเอง เราทำเอกสารและยื่นให้ โดยทั่วไปใช้เวลาประมาณ 2-4 สัปดาห์'],
          en: ['The inverter must be a model on the authority\'s approved list, so ask for the model name before you sign. Our customers do not have to apply themselves: we prepare and file the papers. It usually takes about 2-4 weeks.'],
        },
      },
      {
        h: { th: 'ถ้าอยากขายไฟด้วย', en: 'If you also want to sell power' },
        p: {
          th: ['ต้องสมัครโครงการรับซื้อไฟ ได้หน่วยละ 2.20 บาท นาน 10 ปี ขายได้ไม่เกิน 5 kW ต่อมิเตอร์ และชื่อผู้สมัครต้องตรงกับเจ้าของมิเตอร์ กฟน. เก็บค่าเชื่อมต่อของโครงการนี้ 2,140 บาทรวม VAT ถ้าเคยยื่นแบบใช้เองไว้แล้ว ต้องยกเลิกคำขอเดิมก่อน'],
          en: ['Apply to the buy-back programme. It pays 2.20 THB a unit for 10 years, up to 5 kW per meter, and the applicant must be the meter owner. MEA charges 2,140 THB including VAT to connect under it. If you already applied for own use only, cancel that request first.'],
        },
        link: { to: '/blog/solar-subsidy-or-tax-deduction', th: 'ดูเงินช่วยและสิทธิภาษีจากรัฐ', en: 'See the subsidy and the tax deduction' },
      },
    ],
    sources: [
      [{ th: 'การไฟฟ้านครหลวง (MEA): ผลิตไฟฟ้าใช้เอง ไม่ขายไฟ', en: 'MEA: generating for own use (in Thai)' }, 'https://www.mea.or.th/other-services/electricity-producers/generator-for-self-use/Jh40vVljX'],
      [{ th: 'การไฟฟ้านครหลวง (MEA): คำถามที่พบบ่อย โครงการขายไฟ 2569', en: 'MEA: questions about selling power, 2026 (in Thai)' }, 'https://www.mea.or.th/other-services/electricity-producers/solar-rooftop-500mw-2569/NHzRkoJBZ'],
      [{ th: 'การไฟฟ้าส่วนภูมิภาค (PEA): ยื่นขอเชื่อมต่อผ่าน PPIM', en: 'PEA: applying through PPIM (in Thai)' }, 'https://www.pea.co.th/news/corporate-news/939'],
      [{ th: 'กฎกระทรวง ฉบับที่ 72 (พ.ศ. 2568) เผยแพร่โดยเทศบาลตำบลแม่น้ำคู้', en: 'Ministerial Regulation No. 72, posted by Mae Nam Khu municipality (in Thai)' }, 'https://www.maenamkhu.go.th/news/info/content/3212'],
    ],
  },
  {
    slug: 'charge-ev-with-solar',
    published: '2026-12-24', updated: '2026-12-24',
    image: '/media/work/16-12-2026-2-3.webp',
    jobs: [66, 74, 73],
    title: { th: 'ชาร์จรถไฟฟ้าที่บ้าน ต้องติดโซลาร์เพิ่มกี่ kW', en: 'Charging an electric car with solar: how many kW extra?' },
    description: {
      th: 'ขับรถไฟฟ้าวันละ 20-80 กม. ต้องติดโซลาร์เพิ่มกี่ kW เทียบค่าไฟชาร์จจากแผง มิเตอร์ปกติ และมิเตอร์ TOU พร้อมเรื่องมิเตอร์ที่ต้องเช็กก่อนติดที่ชาร์จ',
      en: 'How much extra solar 20-80 km of driving a day needs, what charging costs from panels, the normal meter and a time-of-use meter, and what to check first.',
    },
    answer: {
      th: 'ขับวันละ 40 กม. ใช้ไฟประมาณ 8 หน่วย เท่ากับแผงประมาณ 2 kW เพิ่มจากที่บ้านใช้อยู่ จะคุ้มที่สุดเมื่อรถจอดบ้านตอนกลางวัน ถ้ารถอยู่บ้านเฉพาะกลางคืน ควรเทียบกับมิเตอร์ TOU ก่อน',
      en: 'Driving 40 km a day takes about 8 units, or roughly 2 kW of panels on top of what the home needs. It pays best when the car is at home by day. If it is only there at night, compare a time-of-use meter first.',
    },
    sections: [
      {
        h: { th: 'ขับวันละเท่านี้ ติดแผงเพิ่มเท่าไหร่', en: 'Extra panels by distance' },
        table: {
          head: { th: ['ขับต่อวัน', 'ใช้ไฟต่อวัน', 'แผงที่ต้องเพิ่ม'], en: ['Driven a day', 'Power a day', 'Extra panels'] },
          rows: [
            { th: ['20 กม.', '4 หน่วย', '1 kW'], en: ['20 km', '4 units', '1 kW'] },
            { th: ['40 กม.', '8 หน่วย', '2 kW'], en: ['40 km', '8 units', '2 kW'] },
            { th: ['60 กม.', '12 หน่วย', '3 kW'], en: ['60 km', '12 units', '3 kW'] },
            { th: ['80 กม.', '16 หน่วย', '4 kW'], en: ['80 km', '16 units', '4 kW'] },
          ],
        },
        p: {
          th: ['คิดจากรถที่ใช้ไฟ 18 หน่วยต่อ 100 กม. ใกล้เคียง BYD Atto 3 บวกไฟที่หายระหว่างชาร์จอีกราว 10% และแผง 1 kW ที่ผลิตได้เฉลี่ยวันละ 4 หน่วย วันฝนตกจะได้น้อยกว่านี้'],
          en: ['This assumes a car using 18 units per 100 km, close to a BYD Atto 3, about 10% lost while charging, and 4 units a day from each kW of panels on average. Rainy days give less.'],
        },
        link: { to: '/solar-ev-3-phase', th: 'ดูบ้านที่เราติดโซลาร์พร้อมที่ชาร์จรถ', en: 'See homes with solar and a car charger' },
      },
      {
        h: { th: 'ชาร์จแบบไหนถูกกว่า', en: 'Which way of charging is cheapest' },
        p: {
          th: ['เทียบที่ขับวันละ 40 กม. หรือประมาณ 240 หน่วยต่อเดือน ราคายังไม่รวม VAT'],
          en: ['For 40 km a day, or about 240 units a month, before VAT.'],
        },
        table: {
          head: { th: ['ชาร์จจาก', 'หน่วยละ (บาท)', 'เดือนละ (บาท)'], en: ['Charging from', 'THB a unit', 'THB a month'] },
          rows: [
            { th: ['ไฟจากแผงที่เหลือใช้', '0', '0'], en: ['Spare solar power', '0', '0'] },
            { th: ['มิเตอร์ TOU หลัง 4 ทุ่ม และเสาร์-อาทิตย์', '2.80', '670'], en: ['Time-of-use meter after 10 pm and at weekends', '2.80', '670'] },
            { th: ['มิเตอร์ปกติ (ค่าเฉลี่ย)', '3.86', '930'], en: ['Normal meter (average rate)', '3.86', '930'] },
            { th: ['มิเตอร์ TOU จันทร์-ศุกร์ 9 โมงเช้าถึง 4 ทุ่ม', '5.96', '1,430'], en: ['Time-of-use meter, 9 am to 10 pm on weekdays', '5.96', '1,430'] },
          ],
        },
      },
      {
        h: { th: 'รถไม่อยู่บ้านตอนกลางวัน ทำอย่างไร', en: 'If the car is away by day' },
        list: {
          th: [
            'ชาร์จจากแผงวันเสาร์-อาทิตย์ แล้วเติมกลางคืนเท่าที่จำเป็น',
            'ใช้มิเตอร์ TOU ชาร์จหลัง 4 ทุ่ม แล้วให้แผงช่วยลดไฟช่วงกลางวันที่ราคาแพง',
            'ใช้แบตเตอรี่เก็บไฟไว้ชาร์จ แต่ 8 หน่วยต่อคืนกินแบตเตอรี่ 10 kWh เกือบทั้งลูก ถ้าติดเพื่อชาร์จรถอย่างเดียว มักคืนทุนช้ากว่าสองแบบแรก',
          ],
          en: [
            'Charge from the panels at weekends and top up at night only as needed',
            'Use a time-of-use meter to charge after 10 pm, and let the panels cut the expensive daytime power',
            'Store solar in a battery, but 8 units a night takes almost all of a 10 kWh battery. Bought only for the car, it usually pays back more slowly than the first two',
          ],
        },
        p: {
          th: ['มิเตอร์ TOU ทำให้ไฟช่วงเย็นถึง 4 ทุ่มของวันทำงานแพงขึ้นด้วย บ้านที่เปิดแอร์หลายตัวตอนเย็นควรคำนวณทั้งบ้านก่อนเปลี่ยน'],
          en: ['A time-of-use meter also makes weekday evenings until 10 pm dearer. If you run several air conditioners then, work out the whole bill before switching.'],
        },
        link: { to: '/blog/solar-battery-worth-it', th: 'แบตเตอรี่แต่ละขนาดใช้ได้กี่ชั่วโมง', en: 'How long each battery size lasts' },
      },
      {
        h: { th: 'เช็กก่อนติดที่ชาร์จ', en: 'Check before fitting a charger' },
        list: {
          th: [
            'มิเตอร์ 15(45) แบบ 1 เฟส รับไฟได้ประมาณ 30 แอมป์ตามเกณฑ์ กฟน. ที่ชาร์จ 7 kW เครื่องเดียวก็ใช้เกือบเต็มแล้ว จึงมักต้องขอเพิ่มขนาดมิเตอร์',
            'ที่ชาร์จต้องมีวงจรของตัวเอง พร้อมอุปกรณ์ตัดไฟและสายดิน',
            'ระบบ 5kW ผลิตไฟไม่พอที่ชาร์จ 7 kW ที่ชาร์จเต็มกำลัง ส่วนที่ขาดจะดึงจากไฟหลวง ควรเลือกที่ชาร์จที่ปรับกำลังตามไฟจากแผงได้',
          ],
          en: [
            'By MEA\'s table a 15(45) single-phase meter carries about 30 amps. One 7 kW charger nearly fills it, so a larger meter is often needed',
            'The charger needs its own circuit, with a breaker and an earth',
            'A 5kW system cannot feed a 7 kW charger at full power, and the rest comes from the grid. Choose a charger that can follow the solar output',
          ],
        },
        p: {
          th: ['บางงานของเราใช้ที่ชาร์จแบบ V2H ซึ่งดึงไฟจากรถกลับมาใช้ในบ้านได้ตอนไฟดับ แต่รถต้องเป็นรุ่นที่รองรับด้วย'],
          en: ['Some of our installations use a V2H charger, which can power the house from the car in an outage. The car must support it too.'],
        },
        link: { to: '/blog/solar-permit', th: 'มิเตอร์แต่ละขนาดติดโซลาร์ได้เท่าไหร่', en: 'How much solar each meter allows' },
      },
    ],
    sources: [
      [{ th: 'การไฟฟ้านครหลวง (MEA): อัตราค่าไฟบ้านอยู่อาศัยและ TOU', en: 'MEA: home and time-of-use tariffs (in Thai)' }, 'https://www.mea.or.th/our-services/service-rates/other/D5xEaEwgU'],
      [{ th: 'การไฟฟ้านครหลวง (MEA): ค่า Ft งวด ม.ค.-เม.ย. 2570', en: 'MEA: Ft charge, Jan-Apr 2027 (in Thai)' }, 'https://www.mea.or.th/public-relations/corporate-news-activities/announcement/mea-ft-electricity-tariff-jan-apr-2570'],
      [{ th: 'การไฟฟ้านครหลวง (MEA): กระแสไฟสูงสุดของมิเตอร์แต่ละขนาด', en: 'MEA: maximum current by meter size (in Thai)' }, 'https://www.mea.or.th/other-services/electricity-producers/solar-rooftop-500mw-2569/NHzRkoJBZ'],
      [{ th: 'EV Database: อัตราใช้ไฟของ BYD Atto 3', en: 'EV Database: BYD Atto 3 consumption' }, 'https://ev-database.org/car/3192/BYD-ATTO-3'],
    ],
  },
  {
    slug: 'solar-panel-cleaning',
    published: '2026-12-24', updated: '2026-12-24',
    image: '/media/work/30-04-2025-2.webp',
    jobs: [74, 4, 9],
    title: { th: 'ล้างแผงโซลาร์เซลล์บ่อยแค่ไหน ล้างเองได้ไหม', en: 'How often should solar panels be cleaned, and can you do it yourself?' },
    description: {
      th: 'แผงโซลาร์ควรล้างปีละกี่ครั้ง ฝุ่นทำให้ผลิตไฟลดลงเท่าไหร่จากงานวิจัยในไทย วิธีล้างที่ไม่ทำให้แผงเสีย และกรณีที่ควรเรียกช่าง',
      en: 'How often to clean solar panels in Thailand, how much power dust costs according to Thai research, how to clean without damage, and when to call a technician.',
    },
    answer: {
      th: 'บ้านส่วนใหญ่ล้างปีละ 1-2 ครั้งก็พอ เวลาที่เหมาะคือหน้าแล้ง เพราะฝนไม่ช่วยชะฝุ่น ล้างด้วยน้ำประปากับแปรงขนนุ่มตอนเช้าหรือเย็น ถ้าต้องปีนหลังคาให้ช่างทำจะปลอดภัยกว่า',
      en: 'Once or twice a year is enough for most homes, ideally in the dry season when no rain rinses the dust away. Use tap water and a soft brush in the early morning or evening. If it means climbing on the roof, leave it to a technician.',
    },
    sections: [
      {
        h: { th: 'ฝุ่นทำให้ไฟหายไปเท่าไหร่', en: 'How much power dust costs' },
        p: {
          th: [
            'นักวิจัยมหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรีวัดระบบที่ไม่เจอฝนเลย 34 วัน พบว่ากำลังไฟลดลง 7.11% อีกงานหนึ่งพบว่าหน้าฝนฝุ่นแทบไม่สะสม ส่วนหน้าหนาวสะสมเร็วที่สุด',
            'ถ้าเทียบกับระบบ 5kW ที่ผลิตเดือนละ 600 หน่วย ไฟที่หายไป 7% คือประมาณ 42 หน่วย หรือ 160 บาทต่อเดือน การล้างบ่อยทุกเดือนจึงมักไม่คุ้มค่าแรง',
          ],
          en: [
            'Researchers at King Mongkut\'s University of Technology Thonburi measured a system through 34 days without rain and found its output down 7.11%. A second study found almost no build-up in the rainy season and the fastest in the cool months.',
            'For a 5kW system producing 600 units a month, losing 7% is about 42 units, or 160 THB a month. Paying for a clean every month is rarely worth it.',
          ],
        },
      },
      {
        h: { th: 'ควรล้างเร็วกว่ากำหนด ถ้า', en: 'Clean sooner if' },
        list: {
          th: [
            'มีขี้นกหรือใบไม้ติดเป็นจุด เพราะเงาเฉพาะจุดทำให้แผงร้อนและเสียได้',
            'อยู่ใกล้ที่ก่อสร้าง ถนนดิน โรงโม่หิน หรือไร่ที่กำลังเก็บเกี่ยว',
            'ฝุ่นหนาจนมองไม่เห็นสีของแผง',
            'แอปแสดงว่าผลิตไฟน้อยลง เมื่อเทียบวันแดดจัดกับวันแดดจัดก่อนหน้า',
          ],
          en: [
            'Bird droppings or leaves are stuck in one place, because a shaded spot can overheat and damage the panel',
            'You live near building work, a dirt road, a quarry or fields being harvested',
            'The dust hides the colour of the panels',
            'The app shows less power than on an earlier day with the same strong sun',
          ],
        },
        p: {
          th: ['ถ้านกทำรังใต้แผงบ่อย การติดตาข่ายกันนกช่วยได้มากกว่าการล้างซ้ำ'],
          en: ['If birds keep nesting under the panels, a mesh around the edge helps more than repeated cleaning.'],
        },
      },
      {
        h: { th: 'ล้างอย่างไรไม่ให้แผงเสีย', en: 'How to clean without damage' },
        table: {
          head: { th: ['ทำได้', 'ห้ามทำ'], en: ['Do', 'Do not'] },
          rows: [
            { th: ['ใช้น้ำประปา ไม่ต้องใส่น้ำยา', 'ใช้ผงขัด ผงซักฟอก หรือสารเคมี'], en: ['Use tap water with no detergent', 'Use scouring or washing powder or chemicals'] },
            { th: ['ใช้ฟองน้ำหรือแปรงขนนุ่ม', 'ใช้ฝอยเหล็ก ใบมีด หรือของแข็ง'], en: ['Use a sponge or a soft brush', 'Use steel wool, blades or anything hard'] },
            { th: ['ล้างตอนเช้าหรือเย็นที่แผงเย็นแล้ว', 'ราดน้ำเย็นตอนแผงร้อนจัด'], en: ['Clean early or late, when the panels are cool', 'Pour cold water on hot panels'] },
            { th: ['ใช้สายยางน้ำไหลปกติ', 'ฉีดน้ำแรงดันสูง หรือฉีดใส่สายไฟ'], en: ['Use an ordinary hose', 'Use a pressure washer or spray the cables'] },
            { th: ['ยืนบนพื้นที่มั่นคง ใช้ด้ามยาว', 'เหยียบบนแผง'], en: ['Stand somewhere firm and use a long handle', 'Step on the panels'] },
          ],
        },
        p: {
          th: ['คู่มือของผู้ผลิตแผง LONGi กำหนดให้น้ำกับแผงต่างกันไม่เกิน 10 องศา และแรงดันน้ำไม่เกิน 0.7 MPa เครื่องฉีดน้ำแรงดันสูงทั่วไปแรงกว่านี้มาก แผงยี่ห้ออื่นให้ดูคู่มือของรุ่นนั้น'],
          en: ['The maintenance manual from panel maker LONGi allows at most 10°C between water and panel and 0.7 MPa of water pressure. Common pressure washers are far stronger. For other brands, follow the manual for your model.'],
        },
      },
      {
        h: { th: 'เมื่อไหร่ควรเรียกช่าง', en: 'When to call a technician' },
        list: {
          th: ['ต้องขึ้นหลังคาสูงหรือหลังคาลื่น', 'กระจกแผงแตก หรือเห็นสายไฟชำรุด ห้ามราดน้ำเด็ดขาด', 'ล้างแล้วไฟยังผลิตได้น้อยเหมือนเดิม'],
          en: ['The roof is high or slippery', 'Glass is broken or a cable is damaged. Never put water on it', 'Output stays low after cleaning'],
        },
        p: {
          th: ['แพ็คเกจ On-Grid 5kW และ 8kW ของเรามีบริการล้างแผงฟรีปีละ 1 ครั้ง'],
          en: ['Our 5kW and 8kW on-grid packages include one free cleaning a year.'],
        },
        link: { to: '/#packages', th: 'ดูว่าแต่ละแพ็คเกจมีอะไรบ้าง', en: 'See what each package includes' },
      },
    ],
    sources: [
      [{ th: 'Pathumwan Academic Journal (2564): ฝุ่นสะสมบนแผงโซลาร์ โดยนักวิจัย มจธ.', en: 'Pathumwan Academic Journal (2021): soiling on solar panels, KMUTT' }, 'https://ph03.tci-thaijo.org/index.php/pitjournal/article/download/951/629/4731'],
      [{ th: 'มจธ. (2568): ฝุ่นตามฤดูกาลในโรงไฟฟ้าโซลาร์ 4 แห่ง', en: 'KMUTT (2025): seasonal dust at four solar plants' }, 'https://kirim.kmutt.ac.th/converis/portal/detail/Publication/1511401245?lang=en_GB'],
      [{ th: 'LONGi: คู่มือดูแลรักษาแผง', en: 'LONGi: panel maintenance manual' }, 'https://static.longi.com/LON_Gi_Maintenance_Manual_V2_0_EN_43815b2263.pdf'],
    ],
  },
];
