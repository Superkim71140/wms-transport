import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  CheckCircle,
  ShieldCheck,
  Clock,
  Users,
  Home,
  Bike,
  Package,
  ArrowRight,
  Truck,
} from "lucide-react";
import InternalLinks from "@/components/InternalLinks";
import { provinceMap } from "../page";
import { geoMatrix } from "@/app/data/geoMatrix";
import ServiceAreaLayout from "@/components/service-area/ServiceAreaLayout";
import ServiceAreaRouteTable from "@/components/service-area/ServiceAreaRouteTable";
import ServiceAreaFAQ from "@/components/service-area/ServiceAreaFAQ";
import ServiceAreaQuoteForm from "@/components/service-area/ServiceAreaQuoteForm";
import { PillarUpwardLinks } from "@/components/service-area/ServiceAreaRelatedServices";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/seo/site-config";
import { escapeJsonLd } from "@/lib/seo/schema";
import { entityGraph } from "@/lib/seo/entityGraph";

// Factual operational profile by province (distance from Samut Sakhon HQ, corridor, realistic dispatch/transit window)
const PROVINCE_OPS_PROFILE: Record<
  string,
  {
    distanceFromHq: string;
    primaryHighway: string;
    dispatchWindow: string;
    transitEstimate: string;
    accessTip: string;
  }
> = {
  samutsakhon: {
    distanceFromHq: "0–25 กม. (ฐานปฏิบัติการหลัก ต.บ้านเกาะ อ.เมืองสมุทรสาคร)",
    primaryHighway: "ถ.พระราม 2 · ถ.เศรษฐกิจ 1 · ถ.เอกชัย · ถ.พุทธสาคร",
    dispatchWindow: "นัดคิวด่วนหรือเข้าถึงหน้างานในพื้นที่ ~30–60 นาทีตามรอบรถว่าง",
    transitEstimate: "จบงานภายในวันเดียว (1–3 ชม. ตามปริมาณของ)",
    accessTip: "รองรับการเข้าเทียบโหลดหน้าโรงงาน นิคมฯ สมุทรสาคร/สินสาคร และซอยหมู่บ้านจัดสรร (ทางเข้าต้องสูง ≥3.00 ม.)",
  },
  "bkk-thonburi": {
    distanceFromHq: "15–35 กม. จากฐานมหาชัย–พระราม 2",
    primaryHighway: "ถ.เพชรเกษม · ถ.กาญจนาภิเษก · ถ.กัลปพฤกษ์ · ถ.ราชพฤกษ์",
    dispatchWindow: "นัดคิวด่วนหรือเข้าถึงหน้างาน ~45–60 นาทีตามสภาพจราจร",
    transitEstimate: "จบงานภายในวันเดียว (1–4 ชม. ตามชั้นอาคารและลิฟต์)",
    accessTip: "คอนโดแนว MRT/BTS ต้องจองลิฟต์ขนของล่วงหน้าและใช้จุด Loading Bay ชั้นล่าง (ตัวรถสูงภายนอก ~2.75–2.85 ม.)",
  },
  bangkok: {
    distanceFromHq: "30–50 กม. จากฐานมหาชัย–สมุทรสาคร",
    primaryHighway: "ถ.พระราม 2 · ทางด่วนเฉลิมมหานคร · ถ.กาญจนาภิเษก",
    dispatchWindow: "แนะนำจองล่วงหน้า 1 วัน (หรือเช็กรอบว่างในวันเดียวกัน)",
    transitEstimate: "จบงานภายในวันเดียว (2–5 ชม. ตามสภาพจราจรและจุดจอด)",
    accessTip: "รถกระบะ 4 ล้อไม่ติดเวลาตามกฎหมาย แนะนำหลีกเลี่ยงช่วงเร่งด่วนและแจ้งระเบียบอาคารล่วงหน้า",
  },
  "bkk-phra-nakhon": {
    distanceFromHq: "35–45 กม. จากฐานมหาชัย–สมุทรสาคร",
    primaryHighway: "ถ.พระราม 2 · สะพานพระปกเกล้า/พระราม 8 · ถ.ราชดำเนิน",
    dispatchWindow: "แนะนำจองล่วงหน้า 1 วันเพื่อวางแผนจุดจอด",
    transitEstimate: "จบงานภายในวันเดียว (2–4 ชม.)",
    accessTip: "โซนเมืองเก่าและตึกแถวมีข้อจำกัดเวลาจอดริมถนน แนะนำนัดช่วงสาย (09:30–15:00 น.) หรือหลัง 20:00 น.",
  },
  "samut-songkhram": {
    distanceFromHq: "35–55 กม. จากฐานมหาชัย–สมุทรสาคร",
    primaryHighway: "ถ.พระราม 2 (ทล.35) · ถ.สมุทรสงคราม–บางแพ",
    dispatchWindow: "เข้าถึงหน้างาน ~45–90 นาทีตามรอบคิวว่าง",
    transitEstimate: "จบงานภายในวันเดียว (1.5–4 ชม.)",
    accessTip: "พื้นที่ริมคลองอัมพวา/แม่กลองบางจุดมีสะพานแคบ แนะนำส่งพิกัดและรูปทางเข้าให้ตรวจก่อนออกรถ",
  },
  chonburi: {
    distanceFromHq: "110–155 กม. จากฐานสมุทรสาคร/กรุงเทพฯ",
    primaryHighway: "ทางด่วนบูรพาวิถี · มอเตอร์เวย์สาย 7 · ถ.สุขุมวิท",
    dispatchWindow: "แนะนำจองล่วงหน้า 1–2 วันเพื่อล็อกคิววิ่งตรง",
    transitEstimate: "ส่งถึงภายในวันเดียว (เดินทาง ~2.5–4 ชม.)",
    accessTip: "งานส่งเข้าคลังหรือนิคมฯ EEC (อมตะซิตี้/ปิ่นทอง/แหลมฉบัง) กรุณาแจ้งเอกสารเข้าพื้นที่และชุด PPE ล่วงหน้า",
  },
  "chiang-mai": {
    distanceFromHq: "700–730 กม. จากกรุงเทพฯ/สมุทรสาคร",
    primaryHighway: "ถ.พหลโยธิน (ทล.1) · ทล.11 (สายเหนือ)",
    dispatchWindow: "แนะนำจองล่วงหน้า 1–3 วันเพื่อวางแผนรอบวิ่งตรง",
    transitEstimate: "ประมาณ 1–2 วัน (18–30 ชม.) แบบเหมารถวิ่งตรง",
    accessTip: "งานสายยาวเหนือควรแรปฟิล์มและล็อกสัมภาระแน่นหนา พร้อมแจ้งเวลานัดรับ–ส่งปลายทางล่วงหน้า",
  },
  phuket: {
    distanceFromHq: "840–860 กม. จากกรุงเทพฯ/สมุทรสาคร",
    primaryHighway: "ถ.พระราม 2 · ถ.เพชรเกษม (ทล.4) · ทล.41 · ทล.402",
    dispatchWindow: "แนะนำจองล่วงหน้า 1–3 วันเพื่อล็อกรอบรถสายใต้",
    transitEstimate: "ประมาณ 1–2 วัน (24–36 ชม.) แบบเหมารถวิ่งตรง",
    accessTip: "เส้นทางสายใต้มีช่วงฝนตกชุก รถกระบะตู้ทึบปิดมิดชิดช่วยป้องกันน้ำฝนและละอองถนนได้ตลอดทาง",
  },
};

// ─────────────────────────────────────────────
// Service metadata by slug
// ─────────────────────────────────────────────
const serviceConfig: Record<
  string,
  {
    label: string;
    labelEn: string;
    icon: React.ElementType;
    badge: string;
    badgeColor: string;
    headline: string;
    subheadline: string;
    description: string;
    highlights: { title: string; body: string }[];
    faqs: { q: string; a: string }[];
    pricing: { type: string; detail: string; price: string }[];
  }
> = {
  moving: {
    label: "ย้ายบ้าน / คอนโด / หอพัก",
    labelEn: "Moving Service",
    icon: Home,
    badge: "ยอดนิยม",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    headline: "บริการย้ายบ้าน คอนโด",
    subheadline: "และหอพัก ทั่วไทย",
    description:
      "บริการย้ายบ้าน ย้ายคอนโด ย้ายหอพัก ด้วยรถกระบะตู้ทึบมาตรฐานสูง ปิดมิดชิดกันฝน กันฝุ่น พร้อมทีมงานช่วยยกของมืออาชีพ แพ็กซีลเฟอร์นิเจอร์ให้ฟรี ส่งตรงถึงที่หมายอย่างปลอดภัย",
    highlights: [
      {
        title: "รถกระบะตู้ทึบมาตรฐาน",
        body: "โครงสร้างอลูมิเนียมปิดล็อกมิดชิด ความสูง 2.1 ม. จุโซฟา ที่นอน 6 ฟุต และของได้จำนวนมาก",
      },
      {
        title: "พนักงานช่วยยกของมืออาชีพ",
        body: "ทีมงานยกของระมัดระวัง ลดความเหนื่อยล้าและป้องกันของชำรุดเสียหาย",
      },
      {
        title: "อุปกรณ์แพ็กพร้อมบริการ",
        body: "บริการแรปพลาสติก แอร์บับเบิล ป้องกันริ้วรอยเฟอร์นิเจอร์ชิ้นสำคัญตลอดทาง",
      },
      {
        title: "ดูแลความปลอดภัยตลอดเส้นทาง",
        body: "มีมาตรการป้องกันความเสียหายระหว่างการขนย้าย อุ่นใจทุกขั้นตอน",
      },
    ],
    faqs: [
      {
        q: "ย้ายบ้านข้ามจังหวัดต้องจองล่วงหน้ากี่วัน?",
        a: "แนะนำให้จองล่วงหน้า 1-3 วันสำหรับงานข้ามจังหวัด เพื่อให้ทีมงานเตรียมรถและวางแผนเส้นทางได้อย่างเหมาะสม",
      },
      {
        q: "บริการพร้อมคนยกของรวมอยู่ในราคาหรือไม่?",
        a: "บริการคนช่วยยกของสามารถเลือกเพิ่มได้ตามปริมาณสัมภาระ โดยแจ้งรายละเอียดเพื่อให้ทีมงานประเมินจำนวนคนที่เหมาะสม",
      },
      {
        q: "ของชิ้นใหญ่ เช่น ตู้เสื้อผ้า โซฟา ที่นอน 6 ฟุต ใส่รถกระบะตู้ทึบได้ไหม?",
        a: "รถกระบะตู้ทึบหลังคาสูง 2.1 เมตร สามารถบรรจุที่นอน 6 ฟุตในแนวตั้ง โซฟา ตู้เย็น และกล่องสัมภาระจำนวนมากได้สบาย",
      },
    ],
    pricing: [
      {
        type: "ย้ายหอพัก / ห้องขนาดเล็ก (รถ+คนขับ ≤15 กม.)",
        detail: "ที่นอน 3-5 ฟุต, ตู้เย็นเล็ก, กล่อง 5-15 ใบ",
        price: "เริ่มต้น 1,500 บาท",
      },
      {
        type: "ย้ายคอนโด / ห้องชุด (+คนช่วยยก 1–2 คน)",
        detail: "ที่นอน 6 ฟุต, ตู้เย็น 2 ประตู, เครื่องซักผ้า, โซฟา",
        price: "เริ่มต้น 1,800–2,200 บาท",
      },
      {
        type: "ย้ายบ้าน / ออฟฟิศ (ข้ามจังหวัด)",
        detail: "เฟอร์นิเจอร์ครบชุด, เครื่องใช้ไฟฟ้า (ระยะทางเกิน ~15–18 บ./กม.)",
        price: "ประเมินตามระยะทางจริง",
      },
    ],
  },
  motorcycle: {
    label: "ขนส่งมอเตอร์ไซค์ / บิ๊กไบค์",
    labelEn: "Motorcycle Transport",
    icon: Bike,
    badge: "ดูแลปลอดภัย",
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
    headline: "ขนส่งมอเตอร์ไซค์",
    subheadline: "และบิ๊กไบค์ ทุกรุ่น ทุกเส้นทาง",
    description:
      "บริการขนส่งมอเตอร์ไซค์และบิ๊กไบค์ทุกรุ่น ด้วยรถกระบะตู้ทึบปิดมิดชิด รัดตรึงด้วยสายรัดพิเศษ ป้องกันรอยขีดข่วนและการกระแทก ส่งถึงบ้านอย่างปลอดภัยและได้มาตรฐาน",
    highlights: [
      {
        title: "รถกระบะตู้ทึบปิดมิดชิด",
        body: "ป้องกันฝน ฝุ่น แสงแดด และสะเก็ดหิน มอเตอร์ไซค์ถึงปลายทางสะอาด ปลอดภัย",
      },
      {
        title: "รัดตรึงด้วยสายรัดพิเศษ 4 จุด",
        body: "ยึดรถมอเตอร์ไซค์ให้อยู่นิ่ง ไม่ล้มระหว่างทาง ด้วยอุปกรณ์ล็อกล้อและสายรัดมาตรฐาน",
      },
      {
        title: "รับได้ทุกรุ่น ทุกขนาด",
        body: "ตั้งแต่มอเตอร์ไซค์ครอบครัว สกู๊ตเตอร์ ไปจนถึงบิ๊กไบค์ 300cc - 1000cc+",
      },
      {
        title: "ส่งมอบ Door-to-Door",
        body: "รับรถถึงหน้าบ้านและส่งมอบถึงจุดหมายปลายทาง ไม่ต้องไปรับที่สถานีหรือขนส่ง",
      },
    ],
    faqs: [
      {
        q: "ค่าขนส่งมอเตอร์ไซค์คิดราคาอย่างไร?",
        a: "คิดตามระยะทางจริงและขนาด cc (ขนตัวรถในตู้ทึบ ไม่ใช่ไรเดอร์ส่งพัสดุ): 100–125cc ใกล้ ≤100 กม. เริ่ม 1,000 / ข้ามภาคเริ่ม 2,500 บาท, 150–300cc เริ่ม 1,500 / 3,000 บาท, บิ๊กไบค์ 400cc+ เริ่ม 2,000 / 4,500 บาท",
      },
      {
        q: "ต้องเตรียมรถอย่างไรก่อนส่ง?",
        a: "ตรวจสอบว่าน้ำมันในถังไม่มากเกินไป (แนะนำไม่เกิน 1/4 ถัง) เตรียมกุญแจและสำเนาเล่มทะเบียนรถ และปลดล็อกคอรถเพื่อให้เข็นขึ้นทางลาดได้สะดวก",
      },
      {
        q: "ใช้เวลานานแค่ไหนในการจัดส่ง?",
        a: "ระยะทางใกล้จบในวันเดียวกัน งานข้ามภาคเฉลี่ย 1–2 วัน ทีมงานแจ้งเวลารับ–ส่งและราคาสุทธิชัดเจนก่อนเริ่มงาน",
      },
    ],
    pricing: [
      {
        type: "มอเตอร์ไซค์ทั่วไป 100–125cc",
        detail: "Wave, Scoopy, Fazzio (ใกล้ ≤100 กม. / ข้ามภาค)",
        price: "เริ่ม 1,000 / 2,500 บาท",
      },
      {
        type: "มอเตอร์ไซค์ขนาดกลาง 150–300cc",
        detail: "PCX, NMAX, Forza, XMAX (ใกล้ / ข้ามภาค)",
        price: "เริ่ม 1,500 / 3,000 บาท",
      },
      {
        type: "บิ๊กไบค์ 400cc+ ทุกสาย",
        detail: "400cc – 1000cc+ ล็อกล้อ Wheel Chock (ใกล้ / ข้ามภาค)",
        price: "เริ่ม 2,000 / 4,500 บาท",
      },
    ],
  },
  freight: {
    label: "ขนส่งสินค้า / เหมาคัน",
    labelEn: "Freight Transport",
    icon: Package,
    badge: "เหมาคัน",
    badgeColor: "bg-amber-50 text-amber-800 border-amber-200",
    headline: "ขนส่งสินค้า",
    subheadline: "เหมาคัน ตู้ทึบ รับส่งทั่วไทย",
    description:
      "บริการรถรับจ้างขนส่งสินค้าเหมาคัน ด้วยรถกระบะตู้ทึบหลังคาสูง รับส่งสินค้าทั่วไป วัสดุก่อสร้าง อุปกรณ์สำนักงาน และสินค้าอุตสาหกรรม ทั่วทุกจังหวัดในประเทศไทย",
    highlights: [
      {
        title: "รถตู้ทึบหลังคาสูง",
        body: "ความสูงภายใน 2.1 ม. จุสินค้าได้ปริมาณมาก วางซ้อนกล่องหรือพาเลทได้อย่างมีประสิทธิภาพ",
      },
      {
        title: "เหมาคันตลอดเส้นทาง",
        body: "จองรถเฉพาะสินค้าของคุณ ไม่แชร์กับผู้อื่น ปลอดภัยจากของปะปนและตรงเวลา",
      },
      {
        title: "บริการวิ่งรอบดึก 24 ชม.",
        body: "พร้อมวิ่งงานด่วน วิ่งรอบดึกเพื่อหลบหลีกเวลาติดเวลาของรถบรรทุกใหญ่",
      },
      {
        title: "ดูแลความปลอดภัยทุกเที่ยว",
        body: "มีอุปกรณ์ยึดตรึงสัมภาระ มั่นใจได้ว่าสินค้าถึงโรงงานหรือปลายทางสมบูรณ์ 100%",
      },
    ],
    faqs: [
      {
        q: "รับขนส่งสินค้าประเภทอะไรบ้าง?",
        a: "รับขนส่งสินค้าทั่วไปทุกประเภท เช่น สินค้าอุปโภคบริโภค วัสดุก่อสร้าง อุปกรณ์สำนักงาน เฟอร์นิเจอร์ และชิ้นส่วนอุตสาหกรรม ยกเว้นวัตถุอันตรายและสารเคมีไวไฟ",
      },
      {
        q: "สามารถจองรถล่วงหน้าหรือเรียกงานด่วนได้ไหม?",
        a: "สามารถเรียกงานด่วนหรือจองคิวล่วงหน้า 1-2 วัน ทีมงานพร้อมสแตนด์บายตลอด 24 ชั่วโมง",
      },
      {
        q: "คิดราคาอย่างไร มีค่าใช้จ่ายซ่อนเร้นไหม?",
        a: "คิดราคาตามระยะทางจริงและจุดรับส่ง แจ้งราคาสุทธิและเงื่อนไขครบถ้วนก่อนเริ่มงาน ตามขอบเขตที่ตกลง",
      },
    ],
    pricing: [
      {
        type: "เหมารถส่งสินค้า ระยะใกล้ (1 จุดรับ–ส่ง)",
        detail: "กล่อง/พาเลท ความจุ 7.62 ลบ.ม. น้ำหนักปลอดภัย 1,000–1,200 กก.",
        price: "เริ่มต้น 1,000 บาท",
      },
      {
        type: "เหมาคันข้ามจังหวัด (ระยะไกล 300+ กม.)",
        detail: "วิ่งตรงถึงโรงงาน/คลังปลายทาง ไม่ปะปนสินค้าอื่น",
        price: "เฉลี่ย ~16 บาท/กม.",
      },
      {
        type: "วิ่งกระจายหลายจุด (Multiple Drops)",
        detail: "เพิ่มจุดแวะรับ–ส่งในเส้นทางเดียวกัน (+200–300 บ./จุด)",
        price: "ประเมินตามเส้นทางจริง",
      },
    ],
  },
};

const serviceIds = Object.keys(serviceConfig);

// ─────────────────────────────────────────────
// Static params: all province × service combos
// ─────────────────────────────────────────────
export async function generateStaticParams() {
  const provinces = Object.keys(provinceMap);
  return provinces.flatMap((province) =>
    serviceIds.map((serviceId) => ({ province, serviceId }))
  );
}

export const revalidate = 3600;
export const dynamicParams = false;

// ─────────────────────────────────────────────
// SEO Metadata
// ─────────────────────────────────────────────
export async function generateMetadata({
  params,
}: {
  params: Promise<{ province: string; serviceId: string }>;
}): Promise<Metadata> {
  const { province, serviceId } = await params;
  const loc = provinceMap[province];
  const service = serviceConfig[serviceId];

  if (!loc || !service) {
    return {
      title: "ไม่พบบริการที่ต้องการ | WMS TRANSPORT",
      robots: { index: false, follow: false },
    };
  }

  const provinceName = loc.name;
  const serviceLabel = service.label;

  return buildPageMetadata({
    title: `${serviceLabel} ${provinceName} | WMS TRANSPORT`,
    description: `บริการ${serviceLabel}ในพื้นที่${provinceName} และทั่วไทย โดย WMS Transport — รถกระบะตู้ทึบมาตรฐาน พร้อมคนยกของ ดูแลความปลอดภัย ติดต่อได้ 24 ชม.`,
    canonicalPath: `/service/${province}/${serviceId}`,
  });
}

// ─────────────────────────────────────────────
// PAGE COMPONENT
// ─────────────────────────────────────────────
export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ province: string; serviceId: string }>;
}) {
  const { province, serviceId } = await params;
  const loc = provinceMap[province];
  const provinceName = loc?.name ?? province;
  const provinceShort = loc?.shortName ?? province;

  const service = serviceConfig[serviceId];

  if (!loc || !service) {
    notFound();
  }

  const otherServices = serviceIds
    .filter((s) => s !== serviceId)
    .map((s) => ({ id: s, ...serviceConfig[s] }));

  const geoData = geoMatrix[province];
  const opsProfile = PROVINCE_OPS_PROFILE[province] || {
    distanceFromHq: "คำนวณตามระยะทางจริงจากพิกัดต้นทาง–ปลายทาง",
    primaryHighway: geoData?.corridors?.join(" · ") || "ทางหลวงสายหลักทั่วประเทศ",
    dispatchWindow: "แนะนำจองล่วงหน้า 1–2 วันเพื่อล็อกคิวรถ",
    transitEstimate: "ตามระยะทางจริง (แจ้งเวลานัดรับ–ส่งชัดเจนก่อนออกรถ)",
    accessTip: "รถกระบะตู้ทึบสูงภายนอก ~2.75–2.85 ม. ต้องการทางเข้าสูง ≥3.00 ม. น้ำหนักปลอดภัย 1,000–1,200 กก.",
  };

  const localDistrictPreview = geoData?.districts?.slice(0, 6).join(", ") || provinceName;
  const localLandmarkPreview = geoData?.landmarks?.slice(0, 4).join(", ") || provinceShort;

  // Distinct per-(province, serviceId) FAQs merged with core service FAQs so each page answers real local questions
  const combinedFaqs = [
    {
      q: `${service.label}ในพื้นที่${provinceName} ใช้เส้นทางไหนและใช้เวลาเดินทางเท่าไร?`,
      a: `WMS TRANSPORT ให้บริการ${service.label}ครอบคลุมพื้นที่ ${localDistrictPreview} โดยใช้เส้นทางหลัก ${opsProfile.primaryHighway} (${opsProfile.distanceFromHq}) ระยะเวลาดำเนินงานโดยประมาณ ${opsProfile.transitEstimate} (${opsProfile.dispatchWindow})`,
    },
    {
      q: `การเตรียมหน้างาน${service.label}ใน${provinceShort} มีข้อควรระวังอะไรบ้าง?`,
      a: `${opsProfile.accessTip} ภายในตู้บรรทุกขนาด 2.20 × 1.65 × 2.10 ม. (7.62 ลบ.ม.) รับน้ำหนักปลอดภัย 1,000–1,200 กก. แจ้งพิกัดใกล้ ${localLandmarkPreview} พร้อมรูปสิ่งของทาง LINE เพื่อยืนยันราคาสุทธิก่อนเริ่มงาน`,
    },
    ...service.faqs,
  ];

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteConfig.productionUrl}/service/${province}/${serviceId}#service`,
    name: `${service.label} ${provinceName}`,
    description: `${service.description} ครอบคลุมพื้นที่ ${localDistrictPreview} (${opsProfile.primaryHighway})`,
    provider: {
      "@id": entityGraph.movingCompany,
    },
    areaServed: [
      {
        "@type": "AdministrativeArea",
        name: provinceName,
      },
      ...(geoData
        ? [
            ...geoData.districts.map((d) => ({
              "@type": "Place",
              name: d,
            })),
            ...geoData.landmarks.map((l) => ({
              "@type": "Place",
              name: l,
            })),
          ]
        : []),
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: combinedFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const routeRates = service.pricing.map((p) => ({
    route: `${service.label} (${provinceShort}): ${p.type}`,
    distanceOrScope: p.detail,
    transitTime: opsProfile.transitEstimate,
    price: p.price,
  }));

  const formJobType =
    serviceId === "moving"
      ? "condo_dorm"
      : serviceId === "motorcycle"
      ? "motorcycle"
      : "factory_cargo";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: escapeJsonLd(JSON.stringify(serviceSchema)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: escapeJsonLd(JSON.stringify(faqSchema)) }}
      />

      <ServiceAreaLayout
        heroProps={{
          breadcrumbs: [
            { label: "หน้าแรก", href: "/" },
            { label: "พื้นที่ให้บริการ", href: "/areas" },
            { label: provinceName, href: `/service/${province}` },
            {
              label: service.label,
              href: `/service/${province}/${serviceId}`,
            },
          ],
          h1: `${service.headline} ${provinceName} (${service.subheadline})`,
          thaiName: `${service.label} ${provinceName}`,
          description: `${service.description} ครอบคลุม ${localDistrictPreview} ผ่านแนวเส้นทาง ${opsProfile.primaryHighway}`,
          isHeadquarters: province === "samutsakhon",
          isRegionalHub: province === "bangkok" || province === "bkk-thonburi",
          startingPrice: service.pricing[0]?.price || "เริ่มต้น 1,500 บาท",
          deliveryEstimate: opsProfile.dispatchWindow,
          imageSrc: geoData?.images?.[0]?.url || "/images/WM10.webp",
        }}
        sidebarProps={{
          thaiName: `${service.label} ${provinceName}`,
          isHeadquarters: province === "samutsakhon",
          isRegionalHub: province === "bangkok" || province === "bkk-thonburi",
          geographicType:
            province === "samutsakhon"
              ? "headquarters"
              : province === "bangkok" || province === "bkk-thonburi"
              ? "regional_hub"
              : "service_area",
          startingPrice: service.pricing[0]?.price || "เริ่มต้น 1,500 บาท",
          deliveryEstimate: opsProfile.dispatchWindow,
          parentArea: {
            name: `${provinceName} (ดูบริการทั้งหมด)`,
            href: `/service/${province}`,
          },
          corridors: geoData?.corridors?.map((c) => ({ name: c })) || [],
          nearbyAreas: otherServices.map((s) => ({
            name: s.label,
            slug: s.id,
            href: `/service/${province}/${s.id}`,
          })),
        }}
        nearbyAreas={otherServices.map((s) => ({
          name: `${s.label} (${provinceShort})`,
          badge: s.badge,
          description: s.description,
          href: `/service/${province}/${s.id}`,
        }))}
      >
        {/* ── 1. SERVICE INTRODUCTION & HIGHLIGHTS ── */}
        <section className="mb-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block animate-pulse" />
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
              {service.labelEn} · {loc?.region ?? "ทั่วประเทศ"}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-4">
            จุดเด่นบริการ{service.label}ในพื้นที่{provinceName}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6 font-medium">
            {service.description} พร้อมให้คำปรึกษาและวางแผนการขนย้ายโดยทีมงานผู้เชี่ยวชาญ คุ้มครองความปลอดภัยทุกขั้นตอน
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {service.highlights.map((h, i) => (
              <div
                key={i}
                className="bg-white border border-slate-200/80 rounded-2xl p-4.5 shadow-2xs flex items-start gap-3.5"
              >
                <div className="mt-0.5 p-2 bg-blue-50 border border-blue-200 rounded-xl shrink-0 text-blue-600">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 mb-1">
                    {h.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    {h.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── 1.5 PROVINCE-SPECIFIC ROUTE & FIELD OPERATIONS BRIEF (Anti-Duplicate Utility) ── */}
        <section className="mb-10 bg-blue-50/50 border border-blue-200/80 rounded-2xl p-5 sm:p-6">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-3">
            ข้อมูลหน้างานเฉพาะเส้นทาง{provinceName} — {service.label}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs sm:text-sm">
            <div className="bg-white rounded-xl border border-slate-200 p-3.5">
              <div className="font-bold text-slate-900 mb-1">ระยะทางจากฐานปฏิบัติการ &amp; เส้นทางหลัก</div>
              <p className="text-slate-600 leading-relaxed">{opsProfile.distanceFromHq}</p>
              <p className="text-blue-700 font-semibold mt-1">{opsProfile.primaryHighway}</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-3.5">
              <div className="font-bold text-slate-900 mb-1">กรอบเวลานัดหมาย &amp; ระยะเวลาดำเนินงาน</div>
              <p className="text-slate-600 leading-relaxed">{opsProfile.dispatchWindow}</p>
              <p className="text-emerald-700 font-semibold mt-1">{opsProfile.transitEstimate}</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-3.5">
              <div className="font-bold text-slate-900 mb-1">พื้นที่/จุดหมายที่วิ่งประจำใน{provinceShort}</div>
              <p className="text-slate-600 leading-relaxed">{localDistrictPreview}</p>
              <p className="text-slate-500 mt-1">จุดสังเกต: {localLandmarkPreview}</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-3.5">
              <div className="font-bold text-slate-900 mb-1">ข้อควรเตรียมหน้างานเฉพาะพื้นที่</div>
              <p className="text-slate-600 leading-relaxed">{opsProfile.accessTip}</p>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-blue-200/70 flex flex-wrap gap-3 text-xs sm:text-sm">
            <Link href={`/service/${province}`} className="font-bold text-blue-700 hover:underline">
              ← ดูบริการทั้งหมดใน{provinceName}
            </Link>
            <Link
              href={
                serviceId === "moving"
                  ? "/pricing/moving"
                  : serviceId === "motorcycle"
                    ? "/pricing/motorcycle-transport"
                    : "/pricing/freight"
              }
              className="font-bold text-emerald-700 hover:underline"
            >
              ดูตารางราคาหลัก {service.label} WMS TRANSPORT →
            </Link>
          </div>
        </section>

        {/* ── 2. TRANSPORT & ROUTE TABLE ── */}
        <ServiceAreaRouteTable
          thaiName={`${service.label} ${provinceName}`}
          rates={routeRates}
          customTitle={`อัตราค่าบริการ ${service.label} ใน${provinceShort}`}
          customDescription={`อัตราค่าบริการอ้างอิงสำหรับการบริการในพื้นที่ ${provinceName} และเส้นทางข้ามจังหวัด`}
        />

        {/* ── 3. FLEET & SAFETY STANDARDS ── */}
        <section className="mb-10 bg-slate-50 border border-slate-200 rounded-2xl p-5">
          <h3 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-blue-600" />
            <span>มาตรฐานความปลอดภัยและการดูแลสัมภาระ</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-white border border-slate-200/80 rounded-xl p-3.5">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold mb-2">
                <Truck className="w-4 h-4" />
              </div>
              <div className="font-bold text-xs text-slate-900 mb-1">
                รถตู้ทึบหลังคาสูง 2.1 ม.
              </div>
              <div className="text-[11px] text-slate-600 leading-relaxed">
                โครงสร้างปิดมิดชิด ป้องกันสิ่งของตกหล่น กันแดด กันฝน 100%
              </div>
            </div>
            <div className="bg-white border border-slate-200/80 rounded-xl p-3.5">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold mb-2">
                <Clock className="w-4 h-4" />
              </div>
              <div className="font-bold text-xs text-slate-900 mb-1">
                บริการตลอด 24 ชั่วโมง
              </div>
              <div className="text-[11px] text-slate-600 leading-relaxed">
                ทีมงานพร้อมสแตนด์บายรับงานด่วนและงานวิ่งรอบดึกทั่วประเทศ
              </div>
            </div>
            <div className="bg-white border border-slate-200/80 rounded-xl p-3.5">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold mb-2">
                <Users className="w-4 h-4" />
              </div>
              <div className="font-bold text-xs text-slate-900 mb-1">
                ทีมงานมืออาชีพ
              </div>
              <div className="text-[11px] text-slate-600 leading-relaxed">
                พนักงานสุภาพ ผ่านการอบรมการจัดเรียงและการยกของหนักอย่างถูกต้อง
              </div>
            </div>
          </div>
        </section>

        {/* ── 5. FAQS ── */}
        <ServiceAreaFAQ
          thaiName={`${service.label} ${provinceName}`}
          faqs={combinedFaqs}
        />

        {/* ── 5.5 UPWARD PILLAR LINKS ── */}
        <div className="mb-10">
          <PillarUpwardLinks
            seedIndex={province.length + serviceId.length}
            context={
              serviceId === "motorcycle"
                ? "motorcycle"
                : serviceId === "freight"
                  ? "industrial"
                  : "residential"
            }
            heading={`ตารางราคามาตรฐานและบริการหลักสำหรับลูกค้า${provinceShort}`}
          />
        </div>

        {/* ── 6. OTHER SERVICES IN THIS PROVINCE ── */}
        <section className="mb-10">
          <h3 className="text-xl font-bold text-slate-900 mb-3">
            บริการอื่นๆ ใน{provinceShort}
          </h3>
          <p className="text-slate-500 text-xs sm:text-sm mb-4">
            เลือกบริการที่เหมาะสมกับรูปแบบงานขนย้ายของคุณ
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {otherServices.map((s) => {
              const SIcon = s.icon;
              return (
                <Link
                  key={s.id}
                  href={`/service/${province}/${s.id}`}
                  className="p-4 rounded-xl border border-slate-200 bg-white hover:border-blue-300 hover:shadow-xs transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold shrink-0">
                      <SIcon className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <div className="font-bold text-sm text-slate-900 group-hover:text-blue-600 transition-colors">
                        {s.label}
                      </div>
                      <div className="text-[11px] text-slate-500 line-clamp-1">
                        {s.description}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all shrink-0" />
                </Link>
              );
            })}
          </div>
        </section>

        {/* ── 7. QUOTATION REQUEST FORM ── */}
        <ServiceAreaQuoteForm
          currentLocationName={provinceName}
          currentProvince={province}
          prefillJobType={formJobType}
        />
      </ServiceAreaLayout>

      {/* Internal links for crawlability */}
      <InternalLinks currentCategory="service" currentSlug={province} />
    </>
  );
}
