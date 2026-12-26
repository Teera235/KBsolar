// Provinces we have worked in, by SVG id. Project `location` fields use the Thai name as the key.
export const provinces = {
  TH13: { th: 'ปทุมธานี', en: 'Pathum Thani' },
  TH12: { th: 'นนทบุรี', en: 'Nonthaburi' },
  TH41: { th: 'อุดรธานี', en: 'Udon Thani' },
  TH11: { th: 'สมุทรปราการ', en: 'Samut Prakan' },
  TH30: { th: 'นครราชสีมา', en: 'Nakhon Ratchasima' },
  TH20: { th: 'ชลบุรี', en: 'Chonburi' },
  TH10: { th: 'กรุงเทพมหานคร', en: 'Bangkok' },
  TH73: { th: 'นครปฐม', en: 'Nakhon Pathom' },
  TH40: { th: 'ขอนแก่น', en: 'Khon Kaen' },
  TH16: { th: 'ลพบุรี', en: 'Lopburi' },
  TH44: { th: 'มหาสารคาม', en: 'Maha Sarakham' },
  TH17: { th: 'สิงห์บุรี', en: 'Sing Buri' },
  TH70: { th: 'ราชบุรี', en: 'Ratchaburi' },
  TH92: { th: 'ตรัง', en: 'Trang' },
  TH48: { th: 'นครพนม', en: 'Nakhon Phanom' },
  TH14: { th: 'พระนครศรีอยุธยา', en: 'Ayutthaya' },
  TH24: { th: 'ฉะเชิงเทรา', en: 'Chachoengsao' },
  TH74: { th: 'สมุทรสาคร', en: 'Samut Sakhon' },
  TH53: { th: 'อุตรดิตถ์', en: 'Uttaradit' },
  TH50: { th: 'เชียงใหม่', en: 'Chiang Mai' },
  TH71: { th: 'กาญจนบุรี', en: 'Kanchanaburi' },
  TH34: { th: 'อุบลราชธานี', en: 'Ubon Ratchathani' },
  TH21: { th: 'ระยอง', en: 'Rayong' },
  TH37: { th: 'อำนาจเจริญ', en: 'Amnat Charoen' },
};

// Thai name -> SVG id
export const provinceIdMap = Object.fromEntries(Object.entries(provinces).map(([id, n]) => [n.th, id]));

// Thai location key -> { th, en } display name (also covers locations outside Thailand)
const placeNames = {
  ...Object.fromEntries(Object.values(provinces).map((n) => [n.th, n])),
  'ประเทศลาว': { th: 'ประเทศลาว', en: 'Laos' },
};
export const placeName = (location) => placeNames[location] || { th: location, en: location };

// SVG English names that read oddly on their own
const englishFixes = { 'Bangkok Metropolis': 'Bangkok', Phatthaya: 'Pattaya', Phangnga: 'Phang Nga' };

// English to Thai province names
const englishToThaiMap = {
  'Surin': 'สุรินทร์',
  'Si Sa Ket': 'ศรีสะเกษ',
  'Ubon Ratchathani': 'อุบลราชธานี',
  'Sa Kaeo': 'สระแก้ว',
  'Buri Ram': 'บุรีรัมย์',
  'Trat': 'ตราด',
  'Chanthaburi': 'จันทบุรี',
  'Satun': 'สตูล',
  'Songkhla': 'สงขลา',
  'Yala': 'ยะลา',
  'Narathiwat': 'นราธิวาส',
  'Chiang Rai': 'เชียงราย',
  'Chiang Mai': 'เชียงใหม่',
  'Mae Hong Son': 'แม่ฮ่องสอน',
  'Tak': 'ตาก',
  'Kanchanaburi': 'กาญจนบุรี',
  'Prachuap Khiri Khan': 'ประจวบคีรีขันธ์',
  'Phetchaburi': 'เพชรบุรี',
  'Ratchaburi': 'ราชบุรี',
  'Chumphon': 'ชุมพร',
  'Ranong': 'ระนอง',
  'Phayao': 'พะเยา',
  'Nan': 'น่าน',
  'Uttaradit': 'อุตรดิตถ์',
  'Phitsanulok': 'พิษณุโลก',
  'Loei': 'เลย',
  'Bueng Kan': 'บึงกาฬ',
  'Nong Khai': 'หนองคาย',
  'Nakhon Phanom': 'นครพนม',
  'Mukdahan': 'มุกดาหาร',
  'Amnat Charoen': 'อำนาจเจริญ',
  'Phangnga': 'พังงา',
  'Krabi': 'กระบี่',
  'Trang': 'ตรัง',
  'Pattani': 'ปัตตานี',
  'Phatthalung': 'พัทลุง',
  'Nakhon Si Thammarat': 'นครศรีธรรมราช',
  'Surat Thani': 'สุราษฎร์ธานี',
  'Samut Songkhram': 'สมุทรสงคราม',
  'Samut Sakhon': 'สมุทรสาคร',
  'Bangkok Metropolis': 'กรุงเทพมหานคร',
  'Samut Prakan': 'สมุทรปราการ',
  'Chachoengsao': 'ฉะเชิงเทรา',
  'Phatthaya': 'พัทยา',
  'Rayong': 'ระยอง',
  'Phuket': 'ภูเก็ต',
  'Khon Kaen': 'ขอนแก่น',
  'Sakon Nakhon': 'สกลนคร',
  'Suphan Buri': 'สุพรรณบุรี',
  'Sing Buri': 'สิงห์บุรี',
  'Chai Nat': 'ชัยนาท',
  'Nakhon Ratchasima': 'นครราชสีมา',
  'Nakhon Nayok': 'นครนายก',
  'Pathum Thani': 'ปทุมธานี',
  'Lop Buri': 'ลพบุรี',
  'Udon Thani': 'อุดรธานี',
  'Phra Nakhon Si Ayutthaya': 'พระนครศรีอยุธยา',
  'Nonthaburi': 'นนทบุรี',
  'Nakhon Pathom': 'นครปฐม',
  'Kamphaeng Phet': 'กำแพงเพชร',
  'Yasothon': 'ยโสธร',
  'Chon Buri': 'ชลบุรี',
  'Lamphun': 'ลำพูน',
  'Lampang': 'ลำปาง',
  'Phrae': 'แพร่',
  'Sukhothai': 'สุโขทัย',
  'Phichit': 'พิจิตร',
  'Nakhon Sawan': 'นครสวรรค์',
  'Uthai Thani': 'อุทัยธานี',
  'Ang Thong': 'อ่างทอง',
  'Roi Et': 'ร้อยเอ็ด',
  'Kalasin': 'กาฬสินธุ์',
  'Maha Sarakham': 'มหาสารคาม',
  'Chaiyaphum': 'ชัยภูมิ',
  'Nong Bua Lam Phu': 'หนองบัวลำภู',
  'Prachin Buri': 'ปราจีนบุรี',
  'Phetchabun': 'เพชรบูรณ์',
  'Saraburi': 'สระบุรี',
};

/** Display name { th, en } for any shape on the map, worked in or not. */
export const shapeName = (id, svgName) => provinces[id]
  || { th: englishToThaiMap[svgName] || svgName, en: englishFixes[svgName] || svgName };

/** Every province as { th, en }, for the quote form. Pattaya has its own shape on the map but is part of Chonburi. */
export const allProvinces = Object.entries(englishToThaiMap)
  .filter(([en]) => en !== 'Phatthaya')
  .map(([en, th]) => provinces[provinceIdMap[th]] || { th, en: englishFixes[en] || en });
