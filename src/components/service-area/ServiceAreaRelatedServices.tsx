import React from "react";
import Link from "next/link";
import { Link2 } from "lucide-react";

export interface RelatedServiceCard {
  title: string;
  subtitle: string;
  href: string;
}

export interface ServiceAreaRelatedServicesProps {
  thaiName?: string;
  provinceSlug?: string;
  currentProvince?: string;
  services?: RelatedServiceCard[];
}

export default function ServiceAreaRelatedServices({
  thaiName,
  provinceSlug,
  currentProvince,
  services,
}: ServiceAreaRelatedServicesProps) {
  const resolvedSlug = currentProvince || provinceSlug;
  const resolvedName = thaiName || (resolvedSlug === "samutsakhon" ? "สมุทรสาคร" : resolvedSlug === "bkk-thonburi" ? "ฝั่งธนบุรี" : "พื้นที่บริการ");

  const defaultServices: RelatedServiceCard[] = [
    {
      title: `บริการรับจ้างย้ายบ้าน คอนโด หอพัก (${resolvedName})`,
      subtitle: "รถ+คนขับเริ่ม 1,500 บาท เพิ่มคนยก 1–2 คนเริ่ม 1,800–2,200 บาท",
      href: "/pricing/moving",
    },
    {
      title: `เหมารถกระบะตู้ทึบส่งของและสินค้าโรงงาน (${resolvedName})`,
      subtitle: "ระยะใกล้เริ่ม 1,000 บาท ระยะไกล ~16 บ./กม. ความจุ 7.62 ลบ.ม.",
      href: "/pricing/freight",
    },
    {
      title: `บริการส่งมอเตอร์ไซค์และบิ๊กไบค์ต่างจังหวัด (${resolvedName})`,
      subtitle: "ขนตัวรถในตู้ทึบ ระยะใกล้เริ่ม 1,000 ข้ามภาคเริ่ม 2,500 บาท",
      href: "/pricing/motorcycle-transport",
    },
    {
      title: `บริการรถรับจ้างพื้นที่${resolvedName} (หน้าบริการจังหวัด)`,
      subtitle: "รายละเอียดเส้นทางและตารางเวลาพื้นที่ให้บริการหลักของ WMS TRANSPORT",
      href: resolvedSlug ? `/service/${resolvedSlug}/moving` : "/",
    },
  ];

  const activeServices = services && services.length > 0 ? services : defaultServices;

  return (
    <section
      className="mb-8 p-4 sm:p-5 rounded-2xl border border-slate-200/90 bg-white shadow-2xs"
      aria-label={`บริการและตัวอย่างงานขนส่งที่เกี่ยวข้อง ${thaiName}`}
    >
      <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-1.5 flex items-center gap-2">
        <Link2 className="w-4.5 h-4.5 text-blue-600 shrink-0" />
        <span>บริการและตัวอย่างงานขนส่งที่เกี่ยวข้องในพื้นที่ {thaiName}</span>
      </h3>
      <p className="text-slate-600 text-xs sm:text-sm mb-3">
        เชื่อมโยงบริการรถรับจ้างตู้ทึบเฉพาะทางและผลงานขนส่งจริงของ WMS TRANSPORT ในเขต{thaiName}และพื้นที่ใกล้เคียง
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {activeServices.map((svc, idx) => (
          <Link
            key={idx}
            href={svc.href}
            className="p-3 sm:p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-white hover:border-blue-400 hover:shadow-xs transition-all flex justify-between items-center no-underline group"
          >
            <div>
              <div className="font-bold text-slate-900 group-hover:text-blue-600 text-xs sm:text-sm">
                {svc.title}
              </div>
              <div className="text-slate-500 text-xs mt-0.5 leading-relaxed">
                {svc.subtitle}
              </div>
            </div>
            <span className="text-blue-600 font-bold group-hover:translate-x-1 transition-transform ml-2 shrink-0">
              →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

const INDUSTRIAL_ZONES = new Set([
  "maha-chai",
  "krathumbaen-omnoi",
  "rama2-bangkradi",
  "bangbon-ekachai",
]);

const PILLAR_ANCHOR_POOLS = {
  home: [
    "รถรับจ้างและรถกระบะตู้ทึบรับจ้าง WMS TRANSPORT",
    "บริการรถขนของใกล้ฉัน ครอบคลุมทั่วไทย",
    "รถกระบะรับจ้างตู้ทึบ ย้ายบ้าน ส่งของ",
    "ศูนย์บริการรถรับจ้างใกล้ฉัน WMS",
  ],
  moving: [
    "บริการรับจ้างย้ายบ้าน ย้ายคอนโด พร้อมคนยก",
    "เช็กราคาเช่ารถรับจ้างย้ายหอพักและอพาร์ตเมนต์",
    "รถรับจ้างย้ายบ้านและเฟอร์นิเจอร์ (เริ่ม 1,500.-)",
    "อัตราค่ารถรับจ้างพร้อมคนยกของ ย้ายบ้านใกล้ฉัน",
  ],
  motorcycle: [
    "บริการส่งมอเตอร์ไซค์ต่างจังหวัดด้วยรถตู้ทึบ",
    "เช็กราคาขนส่งมอเตอร์ไซค์และส่งบิ๊กไบค์ทั่วไทย",
    "รถรับจ้างส่งมอเตอร์ไซค์ใกล้ฉัน Door-to-Door",
  ],
  freight: [
    "ราคาเหมารถกระบะ เหมารถตู้ทึบส่งของทั่วไทย",
    "บริการรถรับจ้างขนส่งสินค้าโรงงานและโกดัง",
    "เหมารถส่งของตู้ทึบเหมาคัน (เริ่ม 1,000.-)",
  ],
} as const;

export function PillarUpwardLinks({
  seedIndex = 0,
  zoneSlug,
  context,
  heading = "บริการหลักและตารางราคามาตรฐาน WMS TRANSPORT",
}: {
  seedIndex?: number;
  zoneSlug?: string;
  context?: "residential" | "industrial" | "motorcycle" | "general";
  heading?: string;
}) {
  const isIndustrial =
    context === "industrial" || (zoneSlug ? INDUSTRIAL_ZONES.has(zoneSlug) : false);
  const isMotorcycle = context === "motorcycle";

  const pick = <T,>(arr: readonly T[], offset: number): T =>
    arr[Math.abs(seedIndex + offset) % arr.length];

  const cards = [
    {
      key: "home",
      href: "/",
      title: pick(PILLAR_ANCHOR_POOLS.home, 0),
      subtitle: "รถกระบะตู้ทึบ 7.62 ลบ.ม. สมุทรสาคร ฝั่งธนฯ กรุงเทพฯ และทั่วไทย",
    },
    {
      key: "moving",
      href: "/pricing/moving",
      title: pick(PILLAR_ANCHOR_POOLS.moving, 1),
      subtitle: "รถ+คนขับ ≤15 กม. เริ่ม 1,500 บาท · +คนยก 1–2 คนเริ่ม 1,800–2,200 บาท",
    },
    {
      key: "freight",
      href: "/pricing/freight",
      title: pick(PILLAR_ANCHOR_POOLS.freight, 2),
      subtitle: "ระยะใกล้เริ่ม 1,000 บาท · วิ่งตรง 300+ กม. เฉลี่ย ~16 บาท/กม.",
    },
    {
      key: "motorcycle",
      href: "/pricing/motorcycle-transport",
      title: pick(PILLAR_ANCHOR_POOLS.motorcycle, 3),
      subtitle: "ขนตัวรถในตู้ทึบ ระยะใกล้เริ่ม 1,000 · ข้ามภาคเริ่ม 2,500 บาท",
    },
  ];

  // Zone-weighted ordering so residential zones prioritize Moving+Home, industrial zones prioritize Freight+Home
  const order = isMotorcycle
    ? ["motorcycle", "home", "moving", "freight"]
    : isIndustrial
      ? ["freight", "home", "moving", "motorcycle"]
      : ["moving", "home", "motorcycle", "freight"];

  const orderedCards = order
    .map((k) => cards.find((c) => c.key === k)!)
    .filter(Boolean);

  return (
    <section
      className="bg-white rounded-2xl p-5 sm:p-7 border border-slate-200/90 shadow-2xs"
      aria-label={heading}
    >
      <h2 className="text-base sm:text-lg font-bold text-slate-900 mb-1.5 flex items-center gap-2">
        <Link2 className="w-4.5 h-4.5 text-blue-600 shrink-0" aria-hidden="true" />
        <span>{heading}</span>
      </h2>
      <p className="text-slate-600 text-xs sm:text-sm mb-3.5">
        ดูรายละเอียดบริการหลัก ตารางราคา และเงื่อนไขการจองคิวจากศูนย์ปฏิบัติการ WMS TRANSPORT
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {orderedCards.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-white hover:border-blue-400 hover:shadow-xs transition-all flex justify-between items-center no-underline group"
          >
            <div>
              <div className="font-bold text-slate-900 group-hover:text-blue-600 text-xs sm:text-sm">
                {item.title}
              </div>
              <div className="text-slate-500 text-xs mt-0.5 leading-relaxed">
                {item.subtitle}
              </div>
            </div>
            <span className="text-blue-600 font-bold group-hover:translate-x-1 transition-transform ml-2 shrink-0" aria-hidden="true">
              →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
