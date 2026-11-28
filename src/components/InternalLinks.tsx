import Link from "next/link";
import { ArrowUpRight, MapPin, Truck, ShieldCheck, Calculator } from "lucide-react";
import { approvedRouteCorridors } from "@/data/approvedRouteCorridors";

interface InternalLinksProps {
  currentCategory?: "service" | "area" | "route" | "pricing" | "guide";
  currentSlug?: string;
  className?: string;
}

export default function InternalLinks({
  currentCategory,
  currentSlug,
  className = "",
}: InternalLinksProps) {
  // Filter out current page to eliminate self-linking and maximize contextual SEO value
  const isCurrent = (href: string) => {
    if (!currentSlug && !currentCategory) return false;
    if (currentCategory === "pricing" && href === "/pricing") return true;
    if (currentSlug && (href.endsWith(`/${currentSlug}`) || href.includes(`/${currentSlug}/`))) return true;
    if (currentCategory === "route" && currentSlug && href === `/route/${currentSlug}`) return true;
    return false;
  };

  const serviceLinks = [
    { title: "บริการย้ายบ้าน คอนโด หอพัก", href: "/pricing/moving", desc: "พร้อมทีมงานช่วยยกของและอุปกรณ์แพ็กป้องกันรอย" },
    { title: "บริการขนส่งมอเตอร์ไซค์ บิ๊กไบค์", href: "/pricing/motorcycle-transport", desc: "ตู้ทึบมิดชิด สายรัดนิรภัยเฉพาะทาง ปลอดภัย มั่นใจได้" },
    { title: "บริการเหมารถกระบะตู้ทึบขนส่งสินค้า", href: "/pricing/freight", desc: "เหมาเที่ยวส่งสินค้าโรงงานและกระจายสินค้าทั่วไทย" },
    { title: "ตารางคำนวณขนาดตู้และความจุ (CBM)", href: "/guides/truck-capacity-cbm", desc: "วิธีวัดขนาดของก่อนย้ายเพื่อเลือกรถที่เหมาะสมที่สุด" },
  ];

  const hubLinks = [
    { name: "กรุงเทพฯ และปริมณฑล", href: "/service/bangkok", note: "ศูนย์กลางกระจายสินค้าและขนย้ายในเมือง" },
    { name: "ฝั่งธนบุรี (บางแค / ปิ่นเกล้า)", href: "/service/bkk-thonburi", note: "เข้าซอยแคบ ตรอกเล็ก ชำนาญเส้นทาง" },
    { name: "สมุทรสาคร (มหาชัย / กระทุ่มแบน)", href: "/service/samutsakhon", note: "ฐานปฏิบัติการหลัก ขนของโรงงานและบ้านพัก" },
    { name: "สมุทรสงคราม (อัมพวา / บางคนที)", href: "/service/samut-songkhram", note: "เชื่อมต่อเส้นทางแม่กลองสู่ภาคใต้และ กทม." },
    { name: "ชลบุรี (พัทยา / ศรีราชา)", href: "/service/chonburi", note: "สายส่งโซนภาคตะวันออกและนิคมอุตสาหกรรม" },
    { name: "ภูเก็ต (เมืองภูเก็ต / กะทู้ / ถลาง)", href: "/service/phuket", note: "สายยาวลงใต้ ขนย้ายของและบิ๊กไบค์" },
  ];

  const popularRoutes = approvedRouteCorridors.map((c) => ({
    from: c.from,
    to: c.to,
    label: c.label || `${c.from} ⇄ ${c.to}`,
  }));

  const displayRoutes = popularRoutes.filter(
    (route) => !isCurrent(`/route/${route.from}/${route.to}`)
  );

  // Adjacent-area corridors: Samut Sakhon ⇄ Thonburi equity flow.
  // Each chain keeps the crawl path between the HQ province and the Thonburi hub.
  const adjacentCorridorChains: { label: string; links: { name: string; href: string }[] }[] = [
    {
      label: "อ้อมน้อย ⇄ หนองแขม ⇄ บางแค ⇄ ภาษีเจริญ",
      links: [
        { name: "อ้อมน้อย", href: "/areas/krathumbaen-omnoi/om-noi" },
        { name: "หนองแขม", href: "/areas/bkk-thonburi/nong-khaem" },
        { name: "บางแค", href: "/areas/bkk-thonburi/bang-khae" },
        { name: "ภาษีเจริญ–บางหว้า", href: "/areas/bkk-thonburi/phasi-charoen" },
      ],
    },
    {
      label: "มหาชัย ⇄ พันท้ายนรสิงห์ ⇄ บางขุนเทียน ⇄ จอมทอง",
      links: [
        { name: "มหาชัย", href: "/areas/maha-chai" },
        { name: "พันท้ายนรสิงห์", href: "/areas/maha-chai/phanthai-norasing" },
        { name: "บางขุนเทียน", href: "/areas/bkk-thonburi/bang-khun-thian" },
        { name: "จอมทอง", href: "/areas/bkk-thonburi/chom-thong" },
      ],
    },
    {
      label: "กระทุ่มแบน ⇄ บ้านแพ้ว ⇄ บางบอน ⇄ ธนบุรี",
      links: [
        { name: "กระทุ่มแบน", href: "/areas/krathumbaen-omnoi/krathum-baen" },
        { name: "บ้านแพ้ว", href: "/areas/maha-chai/ban-phaeo" },
        { name: "บางบอน", href: "/areas/bkk-thonburi/bang-bon" },
        { name: "ธนบุรี", href: "/areas/bkk-thonburi/thon-buri" },
      ],
    },
  ];

  return (
    <section aria-label="ลิงก์บริการและพื้นที่ที่เกี่ยวข้อง" className={`bg-slate-50 border-t border-slate-200/80 py-12 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 font-sans">
        <div className="mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            บริการและเส้นทางขนส่งที่เกี่ยวข้อง
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            สำรวจบริการขนส่ง พื้นที่ให้บริการครอบคลุม และเส้นทางยอดนิยมของ WMS TRANSPORT
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Services Column */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-blue-600 font-semibold text-sm mb-1">
              <Truck className="w-4 h-4" />
              <span>บริการหลักของเรา</span>
            </div>
            <div className="flex flex-col gap-2.5">
              {serviceLinks.filter(item => !isCurrent(item.href)).slice(0, 3).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group block p-3 rounded-xl bg-white border border-slate-200/90 hover:border-blue-300 hover:shadow-sm transition-all"
                >
                  <div className="flex items-center justify-between text-sm font-semibold text-slate-800 group-hover:text-blue-600">
                    <span>{item.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-1">{item.desc}</p>
                </Link>
              ))}
            </div>
          </div>

          {/* Area Hubs Column */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-emerald-600 font-semibold text-sm mb-1">
              <MapPin className="w-4 h-4" />
              <span>พื้นที่ให้บริการประจำ</span>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {hubLinks.filter(item => !isCurrent(item.href)).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group p-2.5 rounded-lg bg-white border border-slate-200/90 hover:border-emerald-300 hover:bg-emerald-50/20 transition-all flex items-center justify-between"
                >
                  <div>
                    <span className="text-sm font-medium text-slate-800 group-hover:text-emerald-700 block">
                      {item.name}
                    </span>
                    <span className="text-xs text-slate-500">{item.note}</span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600 shrink-0 ml-2" />
                </Link>
              ))}
            </div>
          </div>

          {/* Popular Routes Column (Self-links filtered out) */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-indigo-600 font-semibold text-sm mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>เส้นทางวิ่งงานยอดนิยม</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2">
              {displayRoutes.slice(0, 5).map((route) => (
                <Link
                  key={`${route.from}-${route.to}`}
                  href={`/route/${route.from}/${route.to}`}
                  className="group px-3 py-2.5 rounded-lg bg-white border border-slate-200/90 hover:border-indigo-300 hover:bg-indigo-50/20 transition-all flex items-center justify-between text-xs font-semibold text-slate-700 hover:text-indigo-600"
                >
                  <span>{route.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600" />
                </Link>
              ))}
            </div>

            <div className="mt-4 p-3 rounded-xl bg-blue-50/70 border border-blue-100 flex items-start gap-2.5">
              <Calculator className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div className="text-xs text-slate-600">
                <span className="font-semibold text-slate-800 block">ต้องการประเมินราคาเส้นทางอื่น?</span>
                สอบถามค่าบริการตามระยะทางจริงได้ตลอด 24 ชม. แจ้งราคาชัดเจนก่อนเริ่มงาน
              </div>
            </div>
          </div>
        </div>

        {/* Adjacent-area corridor chains (Samut Sakhon ⇄ Thonburi) */}
        <div className="mt-10 pt-8 border-t border-slate-200/80">
          <div className="flex items-center gap-2 text-slate-700 font-semibold text-sm mb-1">
            <MapPin className="w-4 h-4 text-blue-600" />
            <span>เส้นทางเชื่อมพื้นที่สมุทรสาครกับฝั่งธนบุรี</span>
          </div>
          <p className="text-xs text-slate-500 mb-4">
            พื้นที่ที่รถวิ่งเชื่อมถึงกันเป็นประจำ เหมาะสำหรับงานย้ายบ้านและขนของข้ามโซน
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {adjacentCorridorChains.map((chain) => {
              const visibleLinks = chain.links.filter((link) => !isCurrent(link.href));
              if (visibleLinks.length === 0) return null;
              return (
                <div key={chain.label} className="p-3.5 rounded-xl bg-white border border-slate-200/90">
                  <div className="text-[11px] font-bold text-slate-500 mb-2">{chain.label}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {visibleLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 hover:text-blue-600 hover:border-blue-300 transition-colors"
                      >
                        <span>{link.name}</span>
                        <ArrowUpRight className="w-3 h-3 text-slate-400" />
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
