export interface GeoZone {
  name: string;
  landmarks: string[];
  districts: string[];
  corridors: string[];
  images: { url: string; alt: string }[];
  wikidata?: string;
  wikipedia?: string;
  // Hyperlocal Operations Atlas fields
  demandPatterns?: string;
  commonPropertyTypes?: string[];
  accessConstraints?: string[];
  commonLoadingConditions?: string[];
  localProofItems?: { url: string; label: string }[];
  localServiceNotes?: string;
  lastReviewedDate?: string;
}

export const geoMatrix: Record<string, GeoZone> = {
  "samutsakhon": {
    name: "สมุทรสาคร",
    landmarks: ["ตลาดทะเลไทย", "นิคมอุตสาหกรรมสมุทรสาคร", "เซ็นทรัลมหาชัย", "พอร์โต้ ชิโน่ (Porto Chino)", "วัดเจษฎาราม"],
    districts: ["เมืองสมุทรสาคร", "กระทุ่มแบน", "บ้านแพ้ว"],
    corridors: ["ถนนพระราม 2", "ถนนเศรษฐกิจ 1", "ถนนเพชรเกษม"],
    images: [
      { url: "/images/WM8.webp", alt: "บริการรถรับจ้างตู้ทึบขนของสมุทรสาคร ใกล้ ตลาดทะเลไทย นิคมอุตสาหกรรมสมุทรสาคร" },
      { url: "/images/WM9.webp", alt: "รถกระบะรับจ้างย้ายบ้าน คอนโด ย่าน เซ็นทรัลมหาชัย พอร์โต้ ชิโน่ (Porto Chino) วัดเจษฎาราม" }
    ],
    wikidata: "https://www.wikidata.org/wiki/Q240608",
    wikipedia: "https://th.wikipedia.org/wiki/จังหวัดสมุทรสาคร",
    demandPatterns: "สูงในช่วงวันหยุดเสาร์-อาทิตย์ สำหรับย้ายหอพักพนักงานโรงงาน",
    commonPropertyTypes: ["ทาวน์โฮม", "หอพักพนักงาน", "โกดังสินค้า"],
    accessConstraints: ["ซอยแคบในย่านชุมชนมหาชัย", "ข้อจำกัดเวลาเข้าออกนิคมอุตสาหกรรม"],
    commonLoadingConditions: ["มีที่จอดรถหน้าอาคาร", "ต้องใช้รถเข็นเข้าซอยลึก"],
    localProofItems: [{ url: "/portfolio", label: "ผลงานย้ายสินค้าโรงงาน" }],
    localServiceNotes: "ควรเผื่อเวลาการเดินทางในช่วงเวลาเร่งด่วนบนถนนพระราม 2",
    lastReviewedDate: "2026-06-25"
  },
  "bkk-thonburi": {
    name: "กรุงเทพฯ ฝั่งธนบุรี",
    landmarks: ["ไอคอนสยาม (IconSiam)", "เดอะมอลล์บางแค", "ซีคอนบางแค", "ช่างชุ่ย", "มหาวิทยาลัยพระจอมเกล้าธนบุรี (บางมด)"],
    districts: ["หนองแขม", "บางแค", "บางบอน", "บางขุนเทียน", "ภาษีเจริญ", "จอมทอง", "ธนบุรี", "คลองสาน", "บางกอกใหญ่", "บางกอกน้อย", "บางพลัด", "ตลิ่งชัน", "ทวีวัฒนา", "ราษฎร์บูรณะ", "ทุ่งครุ"],
    corridors: ["ถนนเพชรเกษม", "ถนนบรมราชชนนี", "ถนนราชพฤกษ์", "ถนนกาญจนาภิเษก"],
    images: [
      { url: "/images/WM10.webp", alt: "บริการรถกระบะตู้ทึบย้ายหอคอนโด ฝั่งธนบุรี ใกล้ ไอคอนสยาม (IconSiam) เดอะมอลล์บางแค" },
      { url: "/images/WM11.webp", alt: "ขนส่งมอเตอร์ไซค์ บิ๊กไบค์ ฝั่งธน วงเวียนใหญ่ ปิ่นเกล้า บางแค จรัญสนิทวงศ์" }
    ],
    wikidata: "https://www.wikidata.org/wiki/Q1056586",
    wikipedia: "https://th.wikipedia.org/wiki/ฝั่งธนบุรี",
    demandPatterns: "กระจายตัวสม่ำเสมอ เน้นย้ายคอนโดช่วงปลายเดือน",
    commonPropertyTypes: ["คอนโดมิเนียม High-rise", "บ้านเดี่ยว", "ทาวน์โฮม"],
    accessConstraints: ["นิติบุคคลคอนโดจำกัดเวลาทำงาน 09:00-17:00", "ที่จอดรถจำกัดความสูง (มักไม่เกิน 2.1ม.)"],
    commonLoadingConditions: ["ต้องใช้ลิฟต์ขนของ (Service Lift)", "ระยะเดินจากจุดจอดรถถึงลิฟต์ค่อนข้างไกล"],
    localProofItems: [{ url: "/portfolio", label: "ผลงานย้ายคอนโดย่านท่าพระ" }],
    localServiceNotes: "ลูกค้าต้องติดต่อล่วงหน้าเพื่อขอนุญาตินิติบุคคลและจองลิฟต์ขนของ",
    lastReviewedDate: "2026-06-25"
  },
  "bkk-phra-nakhon": {
    name: "กรุงเทพฯ ฝั่งพระนคร",
    landmarks: ["สนามหลวง", "ถนนข้าวสาร", "เยาวราช (Chinatown)", "สยามพารากอน", "ตึกมหานคร (King Power Mahanakov)", "สถานีกลางกรุงเทพอภิวัฒน์"],
    districts: ["สุขุมวิท", "สีลม", "สาทร", "ลาดพร้าว", "ห้วยขวาง", "พระราม 9", "จตุจักร", "ดอนเมือง", "บางนา"],
    corridors: ["ถนนพหลโยธิน", "ถนนวิภาวดีรังสิต", "ถนนรัชดาภิเษก", "ทางด่วนขั้นที่ 1 และ 2"],
    images: [
      { url: "/images/WM12.webp", alt: "บริการย้ายบ้าน ย้ายสำนักงาน ฝั่งพระนคร ย่าน สาทร สีลม สุขุมวิท ห้วยขวาง" },
      { url: "/images/WM13.webp", alt: "รถกระบะตู้ทึบรับจ้าง กรุงเทพฯ ฝั่งพระนคร ใกล้ สยามพารากอน เยาวราช (Chinatown)" }
    ],
    wikidata: "https://www.wikidata.org/wiki/Q1861",
    wikipedia: "https://th.wikipedia.org/wiki/ฝั่งพระนคร"
  },
  "bangkok": {
    name: "กรุงเทพมหานคร",
    landmarks: ["สนามหลวง", "ถนนข้าวสาร", "เยาวราช (Chinatown)", "สยามพารากอน", "ตึกมหานคร (King Power Mahanakov)", "สถานีกลางกรุงเทพอภิวัฒน์"],
    districts: ["สุขุมวิท", "สีลม", "สาทร", "ลาดพร้าว", "ห้วยขวาง", "พระราม 9", "จตุจักร", "ดอนเมือง", "บางนา"],
    corridors: ["ถนนพหลโยธิน", "ถนนวิภาวดีรังสิต", "ถนนรัชดาภิเษก", "ทางด่วนขั้นที่ 1 และ 2"],
    images: [
      { url: "/images/WM14.webp", alt: "บริการรถกระบะตู้ทึบรับจ้างทั่วไป กรุงเทพมหานคร ย้ายคอนโด หอพัก" },
      { url: "/images/WM15.webp", alt: "รถรับจ้างย้ายบ้าน กรุงเทพฯ ครอบคลุม สุขุมวิท ลาดพร้าว พระราม 9 จตุจักร" }
    ],
    wikidata: "https://www.wikidata.org/wiki/Q1861",
    wikipedia: "https://th.wikipedia.org/wiki/กรุงเทพมหานคร"
  },
  "phuket": {
    name: "ภูเก็ต",
    landmarks: ["ป่าตอง", "แหลมพรหมเทพ", "เมืองเก่าภูเก็ต", "เซ็นทรัล ภูเก็ต"],
    districts: ["เมืองภูเก็ต", "กะทู้", "ถลาง", "ป่าตอง"],
    corridors: ["ถนนเทพกระษัตรี", "ถนนเฉลิมพระเกียรติ ร.9"],
    images: [
      { url: "/images/WM16.webp", alt: "บริการขนส่งรถมอเตอร์ไซค์ บิ๊กไบค์ ไปภูเก็ต ป่าตอง เมืองเก่าภูเก็ต" },
      { url: "/images/WM17.webp", alt: "รถกระบะรับจ้างย้ายบ้านภูเก็ต บริการรถตู้ทึบขนของขึ้นล่องกรุงเทพ-ภูเก็ต" }
    ],
    wikidata: "https://www.wikidata.org/wiki/Q236166",
    wikipedia: "https://th.wikipedia.org/wiki/จังหวัดภูเก็ต"
  },
  "samut-songkhram": {
    name: "สมุทรสงคราม",
    landmarks: ["อัมพวา", "ตลาดร่มหุบ", "ดอนหอยหลอด", "วัดเพชรสมุทรวรวิหาร"],
    districts: ["เมืองสมุทรสงคราม", "อัมพวา", "บางคนที"],
    corridors: ["ถนนพระราม 2", "ถนนสมุทรสงคราม-บางแพ"],
    images: [
      { url: "/images/WMS21-processedpng.webp", alt: "บริการย้ายบ้าน ย้ายหอพัก สมุทรสงคราม อัมพวา ตลาดร่มหุบ" },
      { url: "/images/WMS22-processed.webp", alt: "รถรับจ้างตู้ทึบปิดมิดชิด ขนส่งสินค้าสมุทรสงคราม-กรุงเทพฯ" }
    ],
    wikidata: "https://www.wikidata.org/wiki/Q271810",
    wikipedia: "https://th.wikipedia.org/wiki/จังหวัดสมุทรสงคราม"
  },
  "chonburi": {
    name: "ชลบุรี",
    landmarks: ["พัทยา", "บางแสน", "ท่าเรือแหลมฉบัง", "เซ็นทรัล ชลบุรี"],
    districts: ["เมืองชลบุรี", "ศรีราชา", "บางละมุง", "สัตหีบ", "พานทอง"],
    corridors: ["ถนนสุขุมวิท", "ทางหลวงพิเศษหมายเลข 7 (มอเตอร์เวย์)"],
    images: [
      { url: "/images/WMS23-processed(lightpdf.com).webp", alt: "บริการรถกระบะตู้ทึบรับจ้าง ชลบุรี พัทยา บางแสน ท่าเรือแหลมฉบัง" },
      { url: "/images/WMS24.webp", alt: "รถรับจ้างขนของ ชลบุรี ย้ายบ้าน ออฟฟิศ ขนส่งสินค้าโรงงาน" }
    ],
    wikidata: "https://www.wikidata.org/wiki/Q218817",
    wikipedia: "https://th.wikipedia.org/wiki/จังหวัดชลบุรี"
  },
  "chiang-mai": {
    name: "เชียงใหม่",
    landmarks: ["วัดพระธาตุดอยสุเทพ", "ประตูท่าแพ", "ไนท์บาซาร์", "เซ็นทรัล เฟสติวัล เชียงใหม่"],
    districts: ["เมืองเชียงใหม่", "หางดง", "สารภี", "แม่ริม", "สันทราย"],
    corridors: ["ถนนซุปเปอร์ไฮเวย์", "ถนนห้วยแก้ว"],
    images: [
      { url: "/images/WMS4.webp", alt: "รถกระบะรับจ้างย้ายบ้าน เชียงใหม่-กรุงเทพ ขนส่งรวดเร็ว มีประกันสินค้า" },
      { url: "/images/WMS6.webp", alt: "บริการส่งมอเตอร์ไซค์ บิ๊กไบค์ ไปเชียงใหม่ ประตูท่าแพ วัดพระธาตุดอยสุเทพ" }
    ],
    wikidata: "https://www.wikidata.org/wiki/Q220612",
    wikipedia: "https://th.wikipedia.org/wiki/จังหวัดเชียงใหม่"
  },
  "nonthaburi": {
    name: "นนทบุรี",
    landmarks: ["เมืองทองธานี", "เซ็นทรัลแจ้งวัฒนะ", "เซ็นทรัลรัตนาธิเบศร์", "วัดบรมราชากาญจนาภิเษกอนุสรณ์ (วัดเล่งเน่ยยี่ 2)"],
    districts: ["ปากเกร็ด", "บางใหญ่", "บางบัวทอง", "เมืองนนทบุรี", "บางกรวย", "ไทรน้อย"],
    corridors: ["ถนนงามวงศ์วาน", "ถนนแจ้งวัฒนะ", "ถนนรัตนาธิเบศร์", "ถนนราชพฤกษ์"],
    images: [
      { url: "/images/WM8.webp", alt: "รถรับจ้างขนของ นนทบุรี ย่าน เมืองทองธานี เซ็นทรัลแจ้งวัฒนะ" },
      { url: "/images/WM10.webp", alt: "บริการย้ายบ้าน ย้ายหอพัก นนทบุรี บางใหญ่ ปากเกร็ด รวดเร็ว ปลอดภัย" }
    ],
    wikidata: "https://www.wikidata.org/wiki/Q270725",
    wikipedia: "https://th.wikipedia.org/wiki/จังหวัดนนทบุรี"
  },
  "pathum-thani": {
    name: "ปทุมธานี",
    landmarks: ["รังสิต", "ฟิวเจอร์พาร์ครังสิต", "ตลาดไท", "มหาวิทยาลัยธรรมศาสตร์ ศูนย์รังสิต", "ดรีมเวิลด์"],
    districts: ["คลองหลวง", "ธัญบุรี", "เมืองปทุมธานี", "ลำลูกกา", "สามโคก", "ลาดหลุมแก้ว", "หนองเสือ"],
    corridors: ["ถนนพหลโยธิน", "ถนนรังสิต-นครนายก", "ถนนวิภาวดีรังสิต", "ทางด่วนอุดรรัถยา"],
    images: [
      { url: "/images/WM9.webp", alt: "รถรับจ้างตู้ทึบ ปทุมธานี รังสิต ฟิวเจอร์พาร์ค ตลาดไท" },
      { url: "/images/WM11.webp", alt: "บริการย้ายบ้าน ขนส่งมอเตอร์ไซค์ ลำลูกกา ธัญบุรี คลองหลวง ปทุมธานี" }
    ],
    wikidata: "https://www.wikidata.org/wiki/Q381987",
    wikipedia: "https://th.wikipedia.org/wiki/จังหวัดปทุมธานี"
  }
};

/* =========================================================================
   Subdistrict coverage atlas (3-tier architecture, embedded coverage tier)
   -------------------------------------------------------------------------
   Tier 1: /areas (directory)  •  Tier 2: district / zone hubs
   Tier 3: this dataset — rendered as embedded coverage tables, never as
   separate thin URLs. One canonical URL per district/zone is preserved.
   ========================================================================= */

export interface SubdistrictCoverage {
  name: string;
  roads: string[];
  landmarks: string[];
  propertyTypes: string[];
}

export interface DistrictCoverageGroup {
  districtSlug: string;
  districtThaiName: string;
  province: "samutsakhon" | "bkk-thonburi";
  zoneSlug?: string;
  /** Canonical hub page for this group (never a new thin URL). */
  href?: string;
  subdistricts: SubdistrictCoverage[];
}

export const samutSakhonCoverage: DistrictCoverageGroup[] = [
  {
    districtSlug: "mueang-samut-sakhon",
    districtThaiName: "เมืองสมุทรสาคร",
    province: "samutsakhon",
    zoneSlug: "maha-chai",
    href: "/areas/maha-chai",
    subdistricts: [
      { name: "มหาชัย", roads: ["ถนนพระราม 2", "ถนนเศรษฐกิจ 1", "ถนนเอกชัย"], landmarks: ["ตลาดมหาชัย", "วัดเจษฎาราม", "เซ็นทรัลมหาชัย"], propertyTypes: ["ทาวน์โฮม", "อาคารพาณิชย์", "หอพักพนักงาน"] },
      { name: "ท่าฉลอม", roads: ["ถนนสุขาภิบาล 1", "ถนนเลียบแม่น้ำท่าจีน"], landmarks: ["ตลาดท่าฉลอม", "วัดช่องลม", "แม่น้ำท่าจีน"], propertyTypes: ["บ้านไม้ริมน้ำ", "อาคารพาณิชย์", "โฮมสเตย์"] },
      { name: "โกรกกราก", roads: ["ถนนโกรกกราก", "ถนนเลียบคลองโกรกกราก"], landmarks: ["ชุมชนประมงโกรกกราก", "วัดโกรกกราก", "แม่น้ำท่าจีน"], propertyTypes: ["บ้านเดี่ยว", "โรงงานแปรรูปสัตว์น้ำ", "อาคารพาณิชย์"] },
      { name: "บ้านบ่อ", roads: ["ถนนพระราม 2", "ถนนเศรษฐกิจ 1"], landmarks: ["นิคมอุตสาหกรรมสมุทรสาคร", "คลองบ้านบ่อ"], propertyTypes: ["โรงงาน", "หอพักพนักงาน", "บ้านจัดสรร"] },
      { name: "บางโทรัด", roads: ["ถนนพระราม 2", "คลองบางโทรัด"], landmarks: ["ย่านโรงงานบางโทรัด", "คลองบางโทรัด"], propertyTypes: ["โรงงาน", "โกดังสินค้า", "บ้านจัดสรร"] },
      { name: "กาหลง", roads: ["ถนนเศรษฐกิจ 1", "คลองกาหลง"], landmarks: ["ย่านการค้ากาหลง", "คลองกาหลง"], propertyTypes: ["อาคารพาณิชย์", "โรงงาน", "บ้านเดี่ยว"] },
      { name: "นาโคก", roads: ["ถนนพระราม 2", "ถนนเศรษฐกิจ 1"], landmarks: ["ย่านโกดังนาโคก", "คลองนาโคก"], propertyTypes: ["โกดังสินค้า", "โรงงาน", "บ้านเดี่ยว"] },
      { name: "ท่าจีน", roads: ["ถนนเลียบแม่น้ำท่าจีน", "ถนนเศรษฐกิจ 1"], landmarks: ["แม่น้ำท่าจีน", "ชุมชนริมน้ำท่าจีน"], propertyTypes: ["บ้านไม้ริมน้ำ", "อาคารพาณิชย์", "โรงงาน"] },
      { name: "นาดี", roads: ["ถนนพระราม 2", "ถนนเศรษฐกิจ 1"], landmarks: ["ย่านอุตสาหกรรมนาดี", "คลองนาดี"], propertyTypes: ["โรงงาน", "หอพักพนักงาน", "บ้านจัดสรร"] },
      { name: "ท่าทราย", roads: ["ถนนพระราม 2", "ถนนเศรษฐกิจ 1"], landmarks: ["ตลาดทะเลไทย", "วัดเจษฎาราม"], propertyTypes: ["ทาวน์โฮม", "อาคารพาณิชย์", "หอพัก"] },
      { name: "คอกกระบือ", roads: ["ถนนพระราม 2", "ถนนคอกกระบือ"], landmarks: ["นิคมอุตสาหกรรมสมุทรสาคร", "คลองคอกกระบือ"], propertyTypes: ["โรงงาน", "โกดังสินค้า", "หอพักพนักงาน"] },
      { name: "บางน้ำจืด", roads: ["ถนนพระราม 2", "ถนนเศรษฐกิจ 1"], landmarks: ["ย่านโรงงานบางน้ำจืด", "คลองบางน้ำจืด"], propertyTypes: ["โรงงาน", "หอพักพนักงาน", "บ้านจัดสรร"] },
      { name: "พันท้ายนรสิงห์", roads: ["ถนนพระราม 2", "ซอยวัดพันท้ายนรสิงห์"], landmarks: ["วัดพันท้ายนรสิงห์", "ปากคลองพันท้ายนรสิงห์"], propertyTypes: ["บ้านจัดสรร", "โรงงาน", "โกดังสินค้า"] },
      { name: "โคกขาม", roads: ["ถนนพระราม 2", "ถนนโคกขาม"], landmarks: ["ชุมชนโคกขาม", "คลองโคกขาม"], propertyTypes: ["บ้านเดี่ยว", "โรงงาน", "อาคารพาณิชย์"] },
      { name: "บ้านเกาะ", roads: ["ถนนพระราม 2", "ถนนเศรษฐกิจ 1"], landmarks: ["สำนักงานใหญ่ WMS TRANSPORT", "คลองบ้านเกาะ"], propertyTypes: ["บ้านเดี่ยว", "หอพักพนักงาน", "อาคารพาณิชย์"] },
      { name: "บางกระเจ้า", roads: ["ถนนพระราม 2", "ถนนบางกระเจ้า"], landmarks: ["วัดบางกระเจ้า", "คลองบางกระเจ้า"], propertyTypes: ["บ้านจัดสรร", "โรงงาน", "อาคารพาณิชย์"] },
      { name: "บางหญ้าแพรก", roads: ["ถนนพระราม 2", "ถนนเศรษฐกิจ 1"], landmarks: ["วัดบางหญ้าแพรก", "คลองบางหญ้าแพรก"], propertyTypes: ["โรงงาน", "หอพักพนักงาน", "บ้านเดี่ยว"] },
      { name: "ชัยมงคล", roads: ["ถนนพระราม 2", "ถนนชัยมงคล"], landmarks: ["ชุมชนชัยมงคล", "คลองชัยมงคล"], propertyTypes: ["บ้านเดี่ยว", "โรงงาน", "อาคารพาณิชย์"] }
    ]
  },
  {
    districtSlug: "krathum-baen",
    districtThaiName: "กระทุ่มแบน",
    province: "samutsakhon",
    zoneSlug: "krathumbaen-omnoi",
    href: "/areas/krathumbaen-omnoi",
    subdistricts: [
      { name: "ตลาดกระทุ่มแบน", roads: ["ถนนเศรษฐกิจ 1", "ถนนพุทธสาคร", "ถนนเพชรเกษม"], landmarks: ["ตลาดกระทุ่มแบน", "โรงพยาบาลกระทุ่มแบน"], propertyTypes: ["อาคารพาณิชย์", "หอพักพนักงาน", "ทาวน์โฮม"] },
      { name: "อ้อมน้อย", roads: ["ถนนเพชรเกษม", "ถนนพุทธสาคร", "ถนนเศรษฐกิจ 1"], landmarks: ["ตลาดอ้อมน้อย", "คลองอ้อมน้อย"], propertyTypes: ["หอพักพนักงาน", "อาคารพาณิชย์", "บ้านจัดสรร"] },
      { name: "ท่าไม้", roads: ["ถนนเพชรเกษม", "ถนนท่าไม้"], landmarks: ["ตลาดท่าไม้", "คลองท่าไม้"], propertyTypes: ["บ้านจัดสรร", "โรงงาน", "หอพัก"] },
      { name: "สวนหลวง", roads: ["ถนนพุทธสาคร", "ถนนสวนหลวง"], landmarks: ["วัดสวนหลวง", "คลองสวนหลวง"], propertyTypes: ["บ้านจัดสรร", "ทาวน์โฮม", "โรงงาน"] },
      { name: "บางยาง", roads: ["ถนนเศรษฐกิจ 1", "ถนนบางยาง"], landmarks: ["ตลาดบางยาง", "คลองบางยาง"], propertyTypes: ["โรงงาน", "บ้านจัดสรร", "อาคารพาณิชย์"] },
      { name: "คลองมะเดื่อ", roads: ["ถนนพุทธสาคร", "ถนนคลองมะเดื่อ"], landmarks: ["คลองมะเดื่อ", "ย่านโรงงานคลองมะเดื่อ"], propertyTypes: ["โรงงาน", "หอพักพนักงาน", "บ้านจัดสรร"] },
      { name: "หนองนกไข่", roads: ["ถนนเศรษฐกิจ 1", "ถนนหนองนกไข่"], landmarks: ["คลองหนองนกไข่", "ย่านเกษตรกรรมหนองนกไข่"], propertyTypes: ["บ้านเดี่ยว", "โรงงาน", "บ้านจัดสรร"] },
      { name: "ดอนไก่ดี", roads: ["ถนนพุทธสาคร", "ถนนดอนไก่ดี"], landmarks: ["วัดดอนไก่ดี", "คลองดอนไก่ดี"], propertyTypes: ["บ้านจัดสรร", "โรงงาน", "ทาวน์โฮม"] },
      { name: "แคราย", roads: ["ถนนเศรษฐกิจ 1", "ถนนแคราย"], landmarks: ["ตลาดแคราย", "คลองแคราย"], propertyTypes: ["หอพักพนักงาน", "อาคารพาณิชย์", "โรงงาน"] },
      { name: "ท่าเสา", roads: ["ถนนเพชรเกษม", "ถนนท่าเสา"], landmarks: ["คลองท่าเสา", "ชุมชนท่าเสา"], propertyTypes: ["บ้านเดี่ยว", "โรงงาน", "บ้านจัดสรร"] }
    ]
  },
  {
    districtSlug: "ban-phaeo",
    districtThaiName: "บ้านแพ้ว",
    province: "samutsakhon",
    zoneSlug: "maha-chai",
    href: "/areas/maha-chai/ban-phaeo",
    subdistricts: [
      { name: "บ้านแพ้ว", roads: ["ถนนพระราม 2", "ถนนเลียบคลองดำเนินสะดวก"], landmarks: ["ตลาดบ้านแพ้ว", "คลองดำเนินสะดวก"], propertyTypes: ["บ้านเดี่ยว", "โรงงาน", "อาคารพาณิชย์"] },
      { name: "หลักสาม", roads: ["ถนนพระราม 2", "ถนนเลียบคลองดำเนินสะดวก"], landmarks: ["วัดหลักสาม", "คลองหลักสาม"], propertyTypes: ["บ้านจัดสรร", "โรงงาน", "หอพัก"] },
      { name: "ยกกระบัตร", roads: ["ถนนพระราม 2", "ถนนยกกระบัตร"], landmarks: ["วัดยกกระบัตร", "คลองยกกระบัตร"], propertyTypes: ["โรงงาน", "บ้านเดี่ยว", "หอพักพนักงาน"] },
      { name: "โรงเข้", roads: ["ถนนพระราม 2", "ถนนเลียบคลองดำเนินสะดวก"], landmarks: ["คลองโรงเข้", "ย่านเกษตรกรรมโรงเข้"], propertyTypes: ["บ้านเดี่ยว", "โรงงาน", "บ้านจัดสรร"] },
      { name: "หนองสองห้อง", roads: ["ถนนพระราม 2", "ถนนหนองสองห้อง"], landmarks: ["คลองหนองสองห้อง", "ย่านเกษตรกรรมหนองสองห้อง"], propertyTypes: ["บ้านเดี่ยว", "โรงงาน", "หอพัก"] },
      { name: "หนองบัว", roads: ["ถนนพระราม 2", "ถนนหนองบัว"], landmarks: ["คลองหนองบัว", "ย่านเกษตรกรรมหนองบัว"], propertyTypes: ["บ้านเดี่ยว", "โรงงาน", "บ้านจัดสรร"] },
      { name: "หลักสอง", roads: ["ถนนพระราม 2", "ถนนหลักสอง"], landmarks: ["ตลาดหลักสอง", "คลองหลักสอง"], propertyTypes: ["บ้านจัดสรร", "อาคารพาณิชย์", "โรงงาน"] },
      { name: "เจ็ดริ้ว", roads: ["ถนนพระราม 2", "ถนนเจ็ดริ้ว"], landmarks: ["วัดเจ็ดริ้ว", "คลองเจ็ดริ้ว"], propertyTypes: ["โรงงาน", "บ้านเดี่ยว", "บ้านจัดสรร"] },
      { name: "คลองตัน", roads: ["ถนนพระราม 2", "ถนนคลองตัน"], landmarks: ["คลองตัน", "ย่านเกษตรกรรมคลองตัน"], propertyTypes: ["บ้านเดี่ยว", "โรงงาน", "บ้านจัดสรร"] },
      { name: "อำแพง", roads: ["ถนนพระราม 2", "ถนนอำแพง"], landmarks: ["วัดอำแพง", "คลองอำแพง"], propertyTypes: ["โรงงาน", "บ้านเดี่ยว", "หอพัก"] },
      { name: "สวนส้ม", roads: ["ถนนพระราม 2", "ถนนสวนส้ม"], landmarks: ["คลองสวนส้ม", "ย่านสวนส้ม"], propertyTypes: ["บ้านเดี่ยว", "โรงงาน", "บ้านจัดสรร"] },
      { name: "เกษตรพัฒนา", roads: ["ถนนพระราม 2", "ถนนเกษตรพัฒนา"], landmarks: ["คลองเกษตรพัฒนา", "ย่านเกษตรกรรมเกษตรพัฒนา"], propertyTypes: ["บ้านเดี่ยว", "โรงงาน", "บ้านจัดสรร"] }
    ]
  }
];

export const thonburiCoverage: DistrictCoverageGroup[] = [
  {
    districtSlug: "nong-khaem",
    districtThaiName: "หนองแขม",
    province: "bkk-thonburi",
    zoneSlug: "nongkhaem-phetkasem81",
    href: "/areas/bkk-thonburi/nong-khaem",
    subdistricts: [
      { name: "หนองแขม", roads: ["ถนนเพชรเกษม", "ถนนมาเจริญ", "ถนนเลียบคลองภาษีเจริญ"], landmarks: ["ตลาดสดหนองแขม", "วัดหนองแขม", "MRT หลักสอง"], propertyTypes: ["ทาวน์โฮม", "บ้านจัดสรร", "หอพัก"] },
      { name: "หนองค้างพลู", roads: ["ถนนเพชรเกษม", "ถนนเลียบคลองภาษีเจริญ"], landmarks: ["วัดหนองค้างพลู", "คลองภาษีเจริญ"], propertyTypes: ["บ้านจัดสรร", "ทาวน์โฮม", "โรงงาน"] }
    ]
  },
  {
    districtSlug: "bang-khae",
    districtThaiName: "บางแค",
    province: "bkk-thonburi",
    zoneSlug: "bang-khae",
    href: "/areas/bkk-thonburi/bang-khae",
    subdistricts: [
      { name: "บางแค", roads: ["ถนนเพชรเกษม", "ถนนกาญจนาภิเษก"], landmarks: ["เดอะมอลล์บางแค", "MRT หลักสอง", "วัดม่วง"], propertyTypes: ["คอนโดมิเนียม", "ทาวน์โฮม", "อาคารพาณิชย์"] },
      { name: "บางแคเหนือ", roads: ["ถนนเพชรเกษม", "ถนนกัลปพฤกษ์"], landmarks: ["ซีคอนบางแค", "ตลาดบางแค"], propertyTypes: ["บ้านจัดสรร", "ทาวน์โฮม", "หอพัก"] },
      { name: "บางไผ่", roads: ["ถนนเพชรเกษม", "ถนนพุทธมณฑลสาย 1"], landmarks: ["วัดบางไผ่", "ตลาดบางไผ่"], propertyTypes: ["บ้านเดี่ยว", "ทาวน์โฮม", "อาคารพาณิชย์"] },
      { name: "หลักสอง", roads: ["ถนนเพชรเกษม", "ถนนกาญจนาภิเษก"], landmarks: ["MRT หลักสอง", "ตลาดหลักสอง"], propertyTypes: ["คอนโดมิเนียม", "ทาวน์โฮม", "บ้านจัดสรร"] }
    ]
  },
  {
    districtSlug: "bang-bon",
    districtThaiName: "บางบอน",
    province: "bkk-thonburi",
    zoneSlug: "bangbon-ekachai",
    href: "/areas/bkk-thonburi/bang-bon",
    subdistricts: [
      { name: "บางบอนเหนือ", roads: ["ถนนเอกชัย", "ถนนบางบอน 3"], landmarks: ["ตลาดสำเพ็ง 2", "คลองบางบอน"], propertyTypes: ["ทาวน์โฮม", "โรงงาน", "อาคารพาณิชย์"] },
      { name: "บางบอนใต้", roads: ["ถนนบางบอน 5", "ถนนกาญจนาภิเษก"], landmarks: ["คลองบางพราน", "ตลาดบางบอน"], propertyTypes: ["บ้านจัดสรร", "โรงงาน", "ทาวน์โฮม"] },
      { name: "คลองบางบอน", roads: ["ถนนเอกชัย", "ถนนบางบอน 1"], landmarks: ["คลองบางบอน", "วัดบางบอน"], propertyTypes: ["ทาวน์โฮม", "อาคารพาณิชย์", "โรงงาน"] },
      { name: "คลองบางพราน", roads: ["ถนนกัลปพฤกษ์", "ถนนบางบอน 5"], landmarks: ["คลองบางพราน", "ชุมชนคลองบางพราน"], propertyTypes: ["บ้านจัดสรร", "โรงงาน", "หอพัก"] }
    ]
  },
  {
    districtSlug: "bang-khun-thian",
    districtThaiName: "บางขุนเทียน",
    province: "bkk-thonburi",
    zoneSlug: "rama2-bangkradi",
    href: "/areas/bkk-thonburi/bang-khun-thian",
    subdistricts: [
      { name: "ท่าข้าม", roads: ["ถนนพระราม 2", "ถนนท่าข้าม"], landmarks: ["วัดท่าข้าม", "เคหะธนบุรี"], propertyTypes: ["บ้านจัดสรร", "อาคารพาณิชย์", "โรงงาน"] },
      { name: "แสมดำ", roads: ["ถนนพระราม 2", "ถนนบางขุนเทียน-ชายทะเล"], landmarks: ["วัดแสมดำ", "คลองแสมดำ"], propertyTypes: ["บ้านจัดสรร", "โรงงาน", "หอพัก"] }
    ]
  },
  {
    districtSlug: "phasi-charoen",
    districtThaiName: "ภาษีเจริญ",
    province: "bkk-thonburi",
    zoneSlug: "bang-khae",
    href: "/areas/bkk-thonburi/phasi-charoen",
    subdistricts: [
      { name: "บางหว้า", roads: ["ถนนเพชรเกษม", "ถนนราชพฤกษ์"], landmarks: ["BTS บางหว้า", "ตลาดบางหว้า"], propertyTypes: ["คอนโดมิเนียม", "อาคารพาณิชย์", "ทาวน์โฮม"] },
      { name: "บางด้วน", roads: ["ถนนเพชรเกษม", "ถนนบางแวก"], landmarks: ["คลองบางด้วน", "ชุมชนบางด้วน"], propertyTypes: ["ทาวน์โฮม", "อาคารพาณิชย์", "คอนโดมิเนียม"] },
      { name: "บางจาก", roads: ["ถนนเพชรเกษม", "ถนนกัลปพฤกษ์"], landmarks: ["คลองบางจาก", "ชุมชนบางจาก"], propertyTypes: ["ทาวน์โฮม", "บ้านจัดสรร", "อาคารพาณิชย์"] },
      { name: "บางแวก", roads: ["ถนนบางแวก", "ถนนกัลปพฤกษ์"], landmarks: ["วัดบางแวก", "คลองบางแวก"], propertyTypes: ["บ้านจัดสรร", "ทาวน์โฮม", "อาคารพาณิชย์"] },
      { name: "คลองขวาง", roads: ["ถนนบางแวก", "ถนนเพชรเกษม"], landmarks: ["คลองขวาง", "ชุมชนคลองขวาง"], propertyTypes: ["ทาวน์โฮม", "บ้านจัดสรร", "อาคารพาณิชย์"] },
      { name: "ปากคลองภาษีเจริญ", roads: ["ถนนเพชรเกษม", "ถนนราชพฤกษ์"], landmarks: ["วัดปากน้ำภาษีเจริญ", "คลองภาษีเจริญ"], propertyTypes: ["อาคารพาณิชย์", "บ้านไม้ริมคลอง", "ทาวน์โฮม"] },
      { name: "คูหาสวรรค์", roads: ["ถนนเพชรเกษม", "ถนนราชพฤกษ์"], landmarks: ["คลองบางกอกใหญ่", "ชุมชนคูหาสวรรค์"], propertyTypes: ["อาคารพาณิชย์", "บ้านไม้ริมคลอง", "ทาวน์โฮม"] }
    ]
  },
  {
    districtSlug: "chom-thong",
    districtThaiName: "จอมทอง",
    province: "bkk-thonburi",
    zoneSlug: "rama2-bangkradi",
    href: "/areas/bkk-thonburi/chom-thong",
    subdistricts: [
      { name: "บางขุนเทียน", roads: ["ถนนพระราม 2", "ถนนจอมทอง"], landmarks: ["ชุมชนบางขุนเทียน", "คลองบางขุนเทียน"], propertyTypes: ["ทาวน์โฮม", "อาคารพาณิชย์", "โรงงาน"] },
      { name: "บางค้อ", roads: ["ถนนพระราม 2", "ถนนสุขสวัสดิ์"], landmarks: ["วัดบางค้อ", "คลองบางค้อ"], propertyTypes: ["บ้านจัดสรร", "ทาวน์โฮม", "โรงงาน"] },
      { name: "บางมด", roads: ["ถนนประชาอุทิศ", "ถนนพระราม 2"], landmarks: ["มจธ.บางมด", "วัดบางมด"], propertyTypes: ["หอพักนักศึกษา", "ทาวน์โฮม", "อาคารพาณิชย์"] },
      { name: "จอมทอง", roads: ["ถนนจอมทอง", "ถนนราชพฤกษ์"], landmarks: ["วัดราชโอรส", "ตลาดจอมทอง"], propertyTypes: ["ทาวน์โฮม", "อาคารพาณิชย์", "คอนโดมิเนียม"] }
    ]
  },
  {
    districtSlug: "thon-buri",
    districtThaiName: "ธนบุรี",
    province: "bkk-thonburi",
    zoneSlug: "bang-khae",
    href: "/areas/bkk-thonburi/thon-buri",
    subdistricts: [
      { name: "วัดกัลยาณ์", roads: ["ถนนสมเด็จพระเจ้าตากสิน", "ถนนอิสรภาพ"], landmarks: ["วัดกัลยาณมิตร", "วงเวียนใหญ่"], propertyTypes: ["อาคารพาณิชย์", "คอนโดมิเนียม", "บ้านไม้"] },
      { name: "หิรัญรูจี", roads: ["ถนนหิรัญรูจี", "ถนนสมเด็จพระเจ้าตากสิน"], landmarks: ["วัดหิรัญรูจี", "ตลาดหิรัญรูจี"], propertyTypes: ["อาคารพาณิชย์", "คอนโดมิเนียม", "บ้านไม้"] },
      { name: "บางยี่เรือ", roads: ["ถนนสมเด็จพระเจ้าตากสิน", "ถนนเทอดไท"], landmarks: ["วัดบางยี่เรือ", "ตลาดบางยี่เรือ"], propertyTypes: ["ทาวน์โฮม", "อาคารพาณิชย์", "คอนโดมิเนียม"] },
      { name: "บุคคโล", roads: ["ถนนสมเด็จพระเจ้าตากสิน", "ถนนบุคคโล"], landmarks: ["วัดบุคคโล", "ตลาดบุคคโล"], propertyTypes: ["อาคารพาณิชย์", "คอนโดมิเนียม", "ทาวน์โฮม"] },
      { name: "ตลาดพลู", roads: ["ถนนสมเด็จพระเจ้าตากสิน", "ถนนเทอดไท"], landmarks: ["BTS ตลาดพลู", "ตลาดพลู"], propertyTypes: ["คอนโดมิเนียม", "อาคารพาณิชย์", "ทาวน์โฮม"] },
      { name: "ดาวคะนอง", roads: ["ถนนสมเด็จพระเจ้าตากสิน", "ถนนดาวคะนอง"], landmarks: ["วัดดาวคะนอง", "BTS กรุงธนบุรี"], propertyTypes: ["อาคารพาณิชย์", "คอนโดมิเนียม", "บ้านไม้"] },
      { name: "สำเหร่", roads: ["ถนนสมเด็จพระเจ้าตากสิน", "ถนนสำเหร่"], landmarks: ["วัดสำเหร่", "ชุมชนสำเหร่"], propertyTypes: ["ทาวน์โฮม", "อาคารพาณิชย์", "โรงงาน"] }
    ]
  },
  {
    districtSlug: "khlong-san",
    districtThaiName: "คลองสาน",
    province: "bkk-thonburi",
    zoneSlug: "bang-khae",
    href: "/areas/bkk-thonburi/khlong-san",
    subdistricts: [
      { name: "สมเด็จเจ้าพระยา", roads: ["ถนนสมเด็จเจ้าพระยา", "ถนนเจริญนคร"], landmarks: ["วัดอนงคาราม", "ชุมชนสมเด็จเจ้าพระยา"], propertyTypes: ["อาคารพาณิชย์", "คอนโดมิเนียม", "บ้านไม้"] },
      { name: "คลองสาน", roads: ["ถนนเจริญนคร", "ถนนคลองสาน"], landmarks: ["ไอคอนสยาม", "BTS สะพานตากสิน"], propertyTypes: ["คอนโดมิเนียม", "อาคารพาณิชย์", "บ้านไม้"] },
      { name: "บางลำภูล่าง", roads: ["ถนนเจริญนคร", "ถนนสมเด็จเจ้าพระยา"], landmarks: ["ชุมชนบางลำภูล่าง", "คลองบางลำภูล่าง"], propertyTypes: ["อาคารพาณิชย์", "คอนโดมิเนียม", "บ้านไม้"] },
      { name: "คลองต้นไทร", roads: ["ถนนสมเด็จเจ้าพระยา", "ถนนเจริญนคร"], landmarks: ["ชุมชนคลองต้นไทร", "คลองต้นไทร"], propertyTypes: ["อาคารพาณิชย์", "คอนโดมิเนียม", "บ้านไม้"] }
    ]
  },
  {
    districtSlug: "bangkok-yai",
    districtThaiName: "บางกอกใหญ่",
    province: "bkk-thonburi",
    zoneSlug: "bang-khae",
    href: "/areas/bkk-thonburi/bangkok-yai",
    subdistricts: [
      { name: "วัดอรุณ", roads: ["ถนนอรุณอมรินทร์", "ถนนวังเดิม"], landmarks: ["วัดอรุณราชวราราม", "แม่น้ำเจ้าพระยา"], propertyTypes: ["อาคารพาณิชย์", "บ้านไม้", "คอนโดมิเนียม"] },
      { name: "วัดท่าพระ", roads: ["ถนนเพชรเกษม", "ถนนราชพฤกษ์"], landmarks: ["MRT ท่าพระ", "วัดท่าพระ", "แยกท่าพระ"], propertyTypes: ["อาคารพาณิชย์", "คอนโดมิเนียม", "ทาวน์โฮม"] }
    ]
  },
  {
    districtSlug: "bangkok-noi",
    districtThaiName: "บางกอกน้อย",
    province: "bkk-thonburi",
    zoneSlug: "bang-khae",
    href: "/areas/bkk-thonburi/bangkok-noi",
    subdistricts: [
      { name: "ศิริราช", roads: ["ถนนพรานนก", "ถนนวังหลัง"], landmarks: ["รพ.ศิริราช", "ท่าวังหลัง"], propertyTypes: ["อาคารพาณิชย์", "บ้านไม้", "คอนโดมิเนียม"] },
      { name: "บ้านช่างหล่อ", roads: ["ถนนพรานนก", "ถนนอิสรภาพ"], landmarks: ["วัดช่างหล่อ", "ตลาดพรานนก"], propertyTypes: ["ทาวน์โฮม", "อาคารพาณิชย์", "บ้านไม้"] },
      { name: "บางขุนนนท์", roads: ["ถนนบรมราชชนนี", "ถนนจรัญสนิทวงศ์"], landmarks: ["MRT บางขุนนนท์", "ตลาดบางขุนนนท์"], propertyTypes: ["อาคารพาณิชย์", "คอนโดมิเนียม", "ทาวน์โฮม"] },
      { name: "บางขุนศรี", roads: ["ถนนจรัญสนิทวงศ์", "ถนนบรมราชชนนี"], landmarks: ["วัดบางขุนศรี", "ตลาดบางขุนศรี"], propertyTypes: ["ทาวน์โฮม", "อาคารพาณิชย์", "บ้านไม้"] },
      { name: "อรุณอมรินทร์", roads: ["ถนนอรุณอมรินทร์", "ถนนบรมราชชนนี"], landmarks: ["วัดอมรินทราราม", "สะพานพระราม 8"], propertyTypes: ["อาคารพาณิชย์", "คอนโดมิเนียม", "บ้านไม้"] }
    ]
  },
  {
    districtSlug: "bang-phlat",
    districtThaiName: "บางพลัด",
    province: "bkk-thonburi",
    zoneSlug: "bang-khae",
    href: "/areas/bkk-thonburi/bang-phlat",
    subdistricts: [
      { name: "บางพลัด", roads: ["ถนนบรมราชชนนี", "ถนนจรัญสนิทวงศ์"], landmarks: ["MRT บางพลัด", "สะพานพระราม 7"], propertyTypes: ["คอนโดมิเนียม", "อาคารพาณิชย์", "ทาวน์โฮม"] },
      { name: "บางอ้อ", roads: ["ถนนบรมราชชนนี", "ถนนราชวิถี"], landmarks: ["MRT สิรินธร", "วัดบางอ้อ"], propertyTypes: ["คอนโดมิเนียม", "ทาวน์โฮม", "อาคารพาณิชย์"] },
      { name: "บางบำหรุ", roads: ["ถนนบรมราชชนนี", "ถนนจรัญสนิทวงศ์"], landmarks: ["สถานีรถไฟบางบำหรุ", "วัดบางบำหรุ"], propertyTypes: ["ทาวน์โฮม", "อาคารพาณิชย์", "บ้านไม้"] },
      { name: "บางยี่ขัน", roads: ["ถนนบรมราชชนนี", "ถนนจรัญสนิทวงศ์"], landmarks: ["MRT บางยี่ขัน", "วัดบางยี่ขัน"], propertyTypes: ["คอนโดมิเนียม", "อาคารพาณิชย์", "บ้านไม้"] }
    ]
  },
  {
    districtSlug: "taling-chan",
    districtThaiName: "ตลิ่งชัน",
    province: "bkk-thonburi",
    zoneSlug: "phutthamonthon-sai-1-4",
    href: "/areas/bkk-thonburi/taling-chan",
    subdistricts: [
      { name: "คลองชักพระ", roads: ["ถนนบรมราชชนนี", "ถนนราชพฤกษ์"], landmarks: ["คลองชักพระ", "ชุมชนคลองชักพระ"], propertyTypes: ["ทาวน์โฮม", "บ้านจัดสรร", "อาคารพาณิชย์"] },
      { name: "ตลิ่งชัน", roads: ["ถนนบรมราชชนนี", "ถนนราชพฤกษ์"], landmarks: ["ตลาดน้ำตลิ่งชัน", "วัดตลิ่งชัน"], propertyTypes: ["ทาวน์โฮม", "บ้านจัดสรร", "อาคารพาณิชย์"] },
      { name: "ฉิมพลี", roads: ["ถนนบรมราชชนนี", "ถนนฉิมพลี"], landmarks: ["วัดฉิมพลี", "คลองฉิมพลี"], propertyTypes: ["บ้านจัดสรร", "ทาวน์โฮม", "อาคารพาณิชย์"] },
      { name: "บางพรม", roads: ["ถนนบรมราชชนนี", "ถนนราชพฤกษ์"], landmarks: ["วัดบางพรม", "คลองบางพรม"], propertyTypes: ["บ้านจัดสรร", "ทาวน์โฮม", "อาคารพาณิชย์"] },
      { name: "บางระมาด", roads: ["ถนนบรมราชชนนี", "ถนนราชพฤกษ์"], landmarks: ["วัดบางระมาด", "คลองบางระมาด"], propertyTypes: ["บ้านจัดสรร", "ทาวน์โฮม", "อาคารพาณิชย์"] },
      { name: "บางเชือกหนัง", roads: ["ถนนบรมราชชนนี", "ถนนราชพฤกษ์"], landmarks: ["วัดบางเชือกหนัง", "คลองบางเชือกหนัง"], propertyTypes: ["บ้านจัดสรร", "ทาวน์โฮม", "โรงงาน"] }
    ]
  },
  {
    districtSlug: "thawi-watthana",
    districtThaiName: "ทวีวัฒนา",
    province: "bkk-thonburi",
    zoneSlug: "phutthamonthon-sai-1-4",
    href: "/areas/bkk-thonburi/thawi-watthana",
    subdistricts: [
      { name: "ทวีวัฒนา", roads: ["ถนนบรมราชชนนี", "ถนนพุทธมณฑลสาย 2"], landmarks: ["ตลาดทวีวัฒนา", "วัดทวีวัฒนา"], propertyTypes: ["บ้านจัดสรร", "ทาวน์โฮม", "อาคารพาณิชย์"] },
      { name: "ศาลาธรรมสพน์", roads: ["ถนนบรมราชชนนี", "ถนนพุทธมณฑลสาย 3"], landmarks: ["วัดศาลาธรรมสพน์", "ตลาดศาลาธรรมสพน์"], propertyTypes: ["บ้านจัดสรร", "ทาวน์โฮม", "โรงงาน"] }
    ]
  },
  {
    districtSlug: "rat-burana",
    districtThaiName: "ราษฎร์บูรณะ",
    province: "bkk-thonburi",
    zoneSlug: "rama2-bangkradi",
    href: "/areas/bkk-thonburi/rat-burana",
    subdistricts: [
      { name: "ราษฎร์บูรณะ", roads: ["ถนนราษฎร์บูรณะ", "ถนนสุขสวัสดิ์"], landmarks: ["วัดราษฎร์บูรณะ", "ตลาดราษฎร์บูรณะ"], propertyTypes: ["ทาวน์โฮม", "อาคารพาณิชย์", "คอนโดมิเนียม"] },
      { name: "บางปะกอก", roads: ["ถนนสุขสวัสดิ์", "ถนนราษฎร์บูรณะ"], landmarks: ["วัดบางปะกอก", "ตลาดบางปะกอก"], propertyTypes: ["ทาวน์โฮม", "อาคารพาณิชย์", "บ้านจัดสรร"] }
    ]
  },
  {
    districtSlug: "thung-khru",
    districtThaiName: "ทุ่งครุ",
    province: "bkk-thonburi",
    zoneSlug: "rama2-bangkradi",
    href: "/areas/bkk-thonburi/thung-khru",
    subdistricts: [
      { name: "บางมด", roads: ["ถนนประชาอุทิศ", "ถนนพระราม 2"], landmarks: ["มจธ.บางมด", "วัดบางมด"], propertyTypes: ["หอพักนักศึกษา", "ทาวน์โฮม", "อาคารพาณิชย์"] },
      { name: "ทุ่งครุ", roads: ["ถนนประชาอุทิศ", "ถนนทุ่งครุ"], landmarks: ["ตลาดทุ่งครุ", "วัดทุ่งครุ"], propertyTypes: ["บ้านจัดสรร", "ทาวน์โฮม", "อาคารพาณิชย์"] }
    ]
  }
];

const COVERAGE_BY_PROVINCE: Record<string, DistrictCoverageGroup[]> = {
  samutsakhon: samutSakhonCoverage,
  "bkk-thonburi": thonburiCoverage
};

export function getCoverageGroups(province: "samutsakhon" | "bkk-thonburi"): DistrictCoverageGroup[] {
  return COVERAGE_BY_PROVINCE[province] || [];
}

export function getZoneCoverage(zoneSlug: string): DistrictCoverageGroup[] {
  return [...samutSakhonCoverage, ...thonburiCoverage].filter((group) => group.zoneSlug === zoneSlug);
}

export function getDistrictCoverage(districtSlug: string): DistrictCoverageGroup | undefined {
  return [...samutSakhonCoverage, ...thonburiCoverage].find((group) => group.districtSlug === districtSlug);
}

export function getAllCoverageSubdistrictNames(): string[] {
  return [...samutSakhonCoverage, ...thonburiCoverage].flatMap((group) =>
    group.subdistricts.map((sub) => sub.name)
  );
}

/**
 * Shared FAQ set for the Thonburi hub. Rendered visibly by ThonburiHubView and
 * emitted as FAQPage JSON-LD by /service/bkk-thonburi so schema text === visible text.
 */
export const thonburiHubFaqs: { q: string; a: string }[] = [
  {
    q: "รถรับจ้างตู้ทึบ WMS สามารถเข้าลานจอดใต้อาคารคอนโดมิเนียมฝั่งธนบุรีได้หรือไม่?",
    a: "รถกระบะตู้ทึบของ WMS TRANSPORT เป็นรถกระบะตู้ทึบหลังคาสูงปิดมิดชิด (โปรดแจ้งรายละเอียดหน้างานเพื่อให้เจ้าหน้าที่ตรวจสอบรถและอุปกรณ์ที่เหมาะสม) สำหรับรองรับสิ่งของชิ้นใหญ่ การเข้าจอดเทียบขนย้ายแนะนำให้ประสานงานจุดโหลดของชั้นล่าง (Loading Bay) หรือลานจอดที่ไม่มีสิ่งกีดขวางความสูงกับนิติบุคคลของอาคาร"
  },
  {
    q: "ตรอกซอยแคบในชุมชนเก่าฝั่งธนบุรี เช่น ย่านตลาดพลู บางยี่เรือ หรือซอยเพชรเกษม รถเข้าได้ไหม?",
    a: "รถกระบะตอนเดียวตู้ทึบของเรามีความคล่องตัวสูง สามารถเลี้ยวเข้าตรอกซอยแคบ ข้ามสะพานคลอง และหลบหลีกสายไฟต่ำได้ดีกว่ารถบรรทุก 6 ล้อ ทำให้เข้าถึงหน้าบ้านในซอยลึกของฝั่งธนบุรีได้อย่างปลอดภัย"
  },
  {
    q: "การขนย้ายข้ามฝั่งแม่น้ำเจ้าพระยา หรือข้ามจังหวัดจากฝั่งธนบุรีคิดราคาอย่างไร?",
    a: "เราคำนวณราคาเริ่มต้นตามระยะทางวิ่งจริงจากพิกัดรับของในฝั่งธนบุรีไปยังจุดหมายปลายทาง ไม่ว่าจะเป็นการข้ามสะพานเข้าฝั่งพระนคร หรือการวิ่งออกต่างจังหวัด (เช่น สมุทรสาคร นครปฐม หรือสายใต้) โดยแจ้งราคาและเงื่อนไขตามขอบเขตงานอย่างโปร่งใสก่อนเริ่มงาน"
  },
  {
    q: "มีบริการพนักงานช่วยยกของด้วยหรือไม่ และต้องจองคิวล่วงหน้านานแค่ไหน?",
    a: "มีพนักงานช่วยยกของตามขนาดงานที่ตกลง คอยดูแลความปลอดภัยของสิ่งของ จัดเรียง และแรปฟิล์มกันรอยเฟอร์นิเจอร์ แนะนำให้จองคิวล่วงหน้า 1-2 วัน โดยเฉพาะช่วงวันหยุดสุดสัปดาห์หรือช่วงสิ้นเดือนเพื่อให้ตรงกับคิวจองลิฟต์ของนิติบุคคล"
  },
  {
    q: "รถรับจ้างย้ายบ้านฝั่งธน ราคาเท่าไหร่ และรวมคนยกหรือยัง?",
    a: "แนวราคาเริ่มต้น 1,500 บาทสำหรับรถอย่างเดียวในระยะใกล้ และเริ่มต้น 1,800–2,200 บาทเมื่อเพิ่มพนักงานช่วยยก 1–2 คน ราคาสุทธิขึ้นอยู่กับระยะทาง ชั้นอาคาร การมีลิฟต์ และปริมาณสัมภาระ โดยแจ้งราคาชัดเจนก่อนเริ่มงาน"
  },
  {
    q: "รถรับจ้างย้ายบ้านมหาชัยไปฝั่งธน ใช้เวลานานแค่ไหน?",
    a: "เส้นทางมหาชัย–ฝั่งธนบุรี ผ่านถนนพระราม 2 และถนนกาญจนาภิเษก ระยะทางประมาณ 30–40 กม. ใช้เวลาเดินทางราว 1–2 ชั่วโมง ขึ้นอยู่กับสภาพจราจรและเวลาโหลดของหน้างาน"
  },
  {
    q: "ย้ายคอนโดแถว BTS บางหว้า ต้องจองลิฟต์ขนของล่วงหน้าไหม?",
    a: "แนะนำให้ติดต่อนิติบุคคลล่วงหน้า 1–2 วันเพื่อจองลิฟต์ขนของและสำรองจุดจอดเทียบรถ จากนั้นแจ้งช่วงเวลาที่ได้รับอนุญาตให้ทีมงาน WMS เพื่อวางแผนลำดับการขนย้ายให้เสร็จภายในเวลาที่กำหนด"
  }
];
