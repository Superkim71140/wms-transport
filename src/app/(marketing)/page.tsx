import React from "react";
import {
  Truck,
  CheckCircle,
  CheckCircle2,
  Phone,
  Users,
  Building,
  Package,
  Bike,
  BadgeDollarSign,
  ShieldCheck,
  CalendarCheck,
} from "lucide-react";

import Image from "next/image";
import HeroBackground from "@/components/HeroBackground";
import HeroImageCarousel from "@/components/HeroImageCarousel";
import ServiceSplitShowcase from "@/components/ServiceSplitShowcase";
import FloatingContact from "@/components/FloatingContact";
import dynamic from "next/dynamic";
import { searchIntentMap } from "@/data/searchIntentMap";

const ServiceMap = dynamic(() => import('@/components/ServiceMap'), {
  loading: () => <div className="h-100 w-full rounded-2xl bg-slate-100 border border-slate-200 animate-pulse" />
});

const ServiceSteps = dynamic(() => import('@/components/ServiceSteps'), {
  loading: () => <div className="h-40 w-full rounded-2xl bg-slate-100 border border-slate-200 animate-pulse" />
});

const CustomerReviews = dynamic(() => import('@/components/CustomerReviews'), {
  loading: () => <div className="h-75 w-full rounded-2xl bg-slate-100 border border-slate-200 animate-pulse" />
});


const GalleryMasonry = dynamic(() => import('@/components/GalleryMasonry'), {
  loading: () => <div className="h-100 w-full rounded-2xl bg-slate-100 border border-slate-200 animate-pulse" />,
});
const TrustCounters = dynamic(() => import('@/components/TrustCounters'), {
  loading: () => <div className="h-40 w-full rounded-2xl bg-slate-100 border border-slate-200 animate-pulse" />,
});
const FAQ = dynamic(() => import('@/components/FAQ'), {
  loading: () => <div className="h-75 w-full rounded-2xl bg-slate-100 border border-slate-200 animate-pulse" />,
});

import { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildSpeakableWebPageSchema, escapeJsonLd } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/site-config";
import HomeArticleSection from "@/components/home/HomeArticleSection";

// ISR: Revalidate every hour
export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: "รถรับจ้าง รถกระบะตู้ทึบรับจ้าง ขนของใกล้ฉัน | WMS TRANSPORT",
  description: "WMS TRANSPORT บริการรถรับจ้าง รถกระบะตู้ทึบรับจ้าง ขนของใกล้ฉัน ย้ายบ้าน คอนโด หอพัก พร้อมคนยก ส่งมอเตอร์ไซค์ และเหมาส่งสินค้า สมุทรสาคร ฝั่งธนฯ กรุงเทพฯ ทั่วไทย โทร 061-240-2436",
  canonicalPath: "/",
});

export default function Home() {
  const services = [
    {
      title: "ย้ายหอพัก / คอนโด / ย้ายบ้าน",
      thaiName: "ย้ายหอ / คอนโด",
      desc: "บริการรับจ้างย้ายบ้าน คอนโด หอพัก รถกระบะตู้ทึบ+คนขับ ≤15 กม. เริ่ม 1,500 บาท เพิ่มคนยก 1–2 คน เริ่ม 1,800–2,200 บาท แพ็กฟิล์มกันรอยพร้อมดูแลทุกขั้นตอน",
      features: ["รถ+คนขับเริ่ม 1,500 / +คนยกเริ่ม 1,800–2,200", "ตู้ทึบ 2.20×1.65×2.10 ม. (7.62 ลบ.ม.)", "แจ้งราคาสุทธิและเงื่อนไขชัดเจนก่อนเริ่มงาน"],
      icon: <Building className="h-8 w-8 text-blue-600" />,
      price: "1,500"
    },
    {
      title: "เหมารถส่งสินค้า / ทั่วไทย",
      thaiName: "ขนส่งสินค้า",
      desc: "เหมารถกระบะตู้ทึบส่งสินค้าโรงงาน โกดัง และพาเลททั่วไทย ระยะใกล้เริ่ม 1,000 บาท ระยะไกล 300+ กม. เฉลี่ย ~16 บาท/กม. น้ำหนักปลอดภัย 1,000–1,200 กก.",
      features: ["มีเอกสารใบเสร็จยืนยัน", "วิ่งตรงเหมาคัน ไม่ปะปนสินค้าอื่น", "ประสานงานติดตามสถานะได้ตลอดการขนส่ง"],
      icon: <Package className="h-8 w-8 text-blue-600" />,
      price: "1,000"
    },
    {
      title: "ขนส่งรถมอเตอร์ไซค์ / บิ๊กไบค์",
      thaiName: "ส่งมอเตอร์ไซค์",
      desc: "ขนส่งตัวรถมอเตอร์ไซค์และบิ๊กไบค์ในรถกระบะตู้ทึบ (ไม่ใช่ไรเดอร์ส่งพัสดุ) ระยะใกล้ ≤100 กม. เริ่ม 1,000 บาท ข้ามภาคเริ่ม 2,500 บาท ล็อกล้อ Wheel Chock รัดยึด 4 จุด",
      features: [
        "100–125cc ใกล้เริ่ม 1,000 / ข้ามภาคเริ่ม 2,500",
        "รองรับ 150–300cc และบิ๊กไบค์ 400cc+",
        "แรปกันรอยและทางลาดขึ้น–ลงมาตรฐาน"
      ],
      icon: <Bike className="h-8 w-8 text-blue-600" />,
      price: "1,000"
    },
    {
      title: "บริการพร้อมคนช่วยยกของ",
      thaiName: "คนช่วยยกของ",
      desc: "เพิ่มพนักงานช่วยยกของและจัดเรียงท้ายตู้ อัตราอ้างอิงเริ่มต้น 500 บาท/คน หรือเลือกแพ็กเกจรถพร้อมคนยก 1–2 คน เริ่มต้น 1,800–2,200 บาท",
      features: ["ช่วยยกขึ้น–ลงและจัดเรียงท้ายตู้", "แพ็กฟิล์มกันรอยเฟอร์นิเจอร์ชิ้นใหญ่", "ยืนยันจำนวนคนและราคาชัดเจนก่อนเริ่มงาน"],
      icon: <Users className="h-8 w-8 text-blue-600" />,
      price: "500"
    }
  ];

  const homeWebPageSchema = buildSpeakableWebPageSchema({
    name: "รถรับจ้าง รถกระบะตู้ทึบรับจ้าง ขนของใกล้ฉัน | WMS TRANSPORT",
    description:
      "WMS TRANSPORT บริการรถรับจ้าง รถกระบะตู้ทึบรับจ้าง ขนของใกล้ฉัน ย้ายบ้าน คอนโด หอพัก พร้อมคนยก ส่งมอเตอร์ไซค์ และเหมาส่งสินค้า สมุทรสาคร ฝั่งธนฯ กรุงเทพฯ ทั่วไทย",
    path: "/",
    cssSelectors: ["h1", "#aeo-home"],
  });

  return (
    <div className="flex flex-col min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: escapeJsonLd(JSON.stringify(homeWebPageSchema)) }}
      />
      <main className="grow relative bg-white text-slate-900 pb-24 md:pb-0">
        
        <HeroBackground>
          <HeroImageCarousel />
          
          {/* Two-Column Editorial Introduction & Assurance Bridge */}
          <div className="relative z-10 mt-8 sm:mt-11 lg:mt-13 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 lg:gap-12 xl:gap-16">
              
              {/* Left Column: Heading & Description (58%) */}
              <div className="w-full lg:w-[58%] xl:w-[60%] flex flex-col items-start text-left">
                {/* Minimalist Route Marker Decoration (No words) */}
                <div className="flex items-center gap-2 mb-4 sm:mb-5 pointer-events-none" aria-hidden="true">
                  <div className="w-12 h-1 bg-blue-600 rounded-full" />
                  <div className="w-2 h-2 bg-sky-400 rounded-full" />
                  <div className="w-1.5 h-1.5 bg-blue-300 rounded-full" />
                </div>

                {/* Exactly ONE Semantic H1 */}
                <h1 className="font-sans text-[1.875rem] sm:text-4xl lg:text-[2.65rem] xl:text-[2.95rem] font-extrabold text-navy tracking-tight leading-tight sm:leading-[1.22] text-left text-balance max-w-3xl">
                  <span className="text-navy">รถรับจ้างและรถกระบะตู้ทึบรับจ้าง </span>
                  <span className="text-blue-600">ขนของ ย้ายบ้าน</span>
                  <br className="hidden sm:inline" />
                  <span className="text-navy"> และ</span>
                  <span className="text-[#0284C7]">ส่งมอเตอร์ไซค์</span>
                </h1>

                {/* Supporting Description */}
                <p className="mt-4 sm:mt-5 text-base sm:text-lg lg:text-[1.0625rem] text-[#475569] font-normal leading-[1.7] max-w-2xl text-left text-pretty">
                  {searchIntentMap.home.heroSupportingStatement}
                </p>
              </div>

              {/* Right Column: Refined Assurance Panel (42%) */}
              <div className="w-full lg:w-[42%] xl:w-[40%]">
                <div className="rounded-2xl sm:rounded-3xl bg-blue-light border border-blue-200/80 p-6 sm:p-7 lg:p-8 shadow-xs text-left">
                  {/* Panel Heading */}
                  <h2 className="font-sans text-xl sm:text-2xl font-bold text-navy tracking-tight mb-1">
                    มั่นใจก่อนเริ่มงาน
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 font-medium mb-5 sm:mb-6">
                    รายละเอียดชัดเจนก่อนยืนยันการจอง
                  </p>

                  {/* Three Vertically Stacked Trust Items */}
                  <div className="space-y-3 sm:space-y-3.5">
                    <div className="flex items-center gap-3 bg-white/90 border border-blue-100 rounded-xl px-4 py-3 shadow-2xs">
                      <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                        <CheckCircle className="w-4 h-4 text-blue-600" aria-hidden="true" />
                      </div>
                      <span className="text-sm sm:text-base font-bold text-navy">
                        ประเมินราคาก่อนจอง
                      </span>
                    </div>

                    <div className="flex items-center gap-3 bg-white/90 border border-blue-100 rounded-xl px-4 py-3 shadow-2xs">
                      <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                        <CheckCircle className="w-4 h-4 text-blue-600" aria-hidden="true" />
                      </div>
                      <span className="text-sm sm:text-base font-bold text-navy">
                        แจ้งราคาชัดเจน
                      </span>
                    </div>

                    <div className="flex items-center gap-3 bg-white/90 border border-blue-100 rounded-xl px-4 py-3 shadow-2xs">
                      <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                        <CheckCircle className="w-4 h-4 text-blue-600" aria-hidden="true" />
                      </div>
                      <span className="text-sm sm:text-base font-bold text-navy">
                        แจ้งเงื่อนไขครบตามขอบเขตที่ตกลง
                      </span>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Subtle downward visual bridge to next section */}
            <div className="hidden lg:flex justify-center mt-9 -mb-3 pointer-events-none" aria-hidden="true">
              <div className="w-px h-6 bg-linear-to-b from-blue-300 to-transparent" />
            </div>
          </div>
        </HeroBackground>

        {/* 2. CONNECTED SERVICE SHOWCASE SECTION */}
        <ServiceSplitShowcase />

        {/* 2.5 PREMIUM SERVICES GRID SECTION */}
        <div id="services" className="scroll-mt-24 pointer-events-none" />
        <section id="services-grid" className="relative w-full max-w-full overflow-hidden px-4 sm:px-6 lg:px-8 py-16 md:py-24 z-10 bg-linear-to-b from-white via-[#F7FBFF] to-white">
          {/* Ambient radial highlight */}
          <div 
            className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_35%,rgba(37,99,235,0.035),transparent)] pointer-events-none" 
            aria-hidden="true" 
          />

          <div className="w-full max-w-7xl mx-auto relative z-10">
            {/* Heading Area */}
            <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-blue-50/90 text-blue-700 border border-blue-200/80 rounded-full text-xs font-semibold mb-3.5 shadow-xs">
                <Package className="w-3.5 h-3.5 text-blue-600" />
                <span>หมวดหมู่บริการ</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-navy tracking-tight leading-tight">
                บริการขนส่งและขนย้าย <span className="text-blue-600">ยอดนิยม</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-600 font-normal mt-3 max-w-xl mx-auto leading-relaxed">
                เลือกบริการที่เหมาะกับงานของคุณ พร้อมดูราคาเริ่มต้นได้อย่างชัดเจน
              </p>
            </div>

            {/* Services Grid with Connected Rail */}
            <div className="relative pt-10 sm:pt-12">
              {/* Horizontal route line connecting the service nodes on desktop (1200px+) */}
              <div 
                className="hidden xl:block absolute top-12 left-[12.5%] right-[12.5%] h-0.5 border-t-2 border-dashed border-blue-200/90 z-0 pointer-events-none" 
                aria-hidden="true" 
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-12 sm:gap-8 xl:gap-6 justify-center min-w-0">
                {services.map((service, i) => (
                  <div 
                    key={i}
                    className="relative flex flex-col group/card min-w-0 transition-transform duration-200 hover:-translate-y-1.5 motion-reduce:transform-none"
                  >
                    {/* Floating Circular Icon Node */}
                    <div className="relative z-20 mx-auto -mb-10 sm:-mb-11 flex items-center justify-center">
                      <div className="relative w-20 h-20 sm:w-21 sm:h-21 rounded-full bg-white border-2 border-blue-100 shadow-md shadow-blue-500/10 flex items-center justify-center text-blue-600 transition-colors duration-200 group-hover/card:border-blue-300">
                        {service.icon}
                        {/* Green status accent dot */}
                        <span 
                          className="absolute top-1.5 right-1.5 w-3 h-3 sm:w-3.5 sm:h-3.5 bg-emerald-500 rounded-full ring-2 ring-white" 
                          aria-hidden="true" 
                        />
                      </div>
                    </div>

                    {/* Elevated White Service Card Surface */}
                    <div className="w-full bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 pt-14 sm:pt-16 pb-6 px-5 sm:px-6 flex flex-col justify-between shadow-xs transition-all duration-200 group-hover/card:border-blue-300 group-hover/card:shadow-xl group-hover/card:shadow-blue-900/5 relative z-10 overflow-hidden flex-1">
                      {/* Subtle top accent strip */}
                      <div 
                        className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-blue-600 via-sky-500 to-emerald-500" 
                        aria-hidden="true" 
                      />

                      {/* Content Area */}
                      <div className="flex flex-col flex-1">
                        {/* Service Title */}
                        <h3 className="text-lg sm:text-xl font-bold text-navy tracking-tight mb-2 text-center">
                          {service.title}
                        </h3>

                        {/* Description */}
                        <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed mb-4 text-center min-h-0 sm:min-h-18">
                          {service.desc}
                        </p>

                        {/* Benefits List */}
                        <ul className="space-y-2.5 border-t border-slate-100 pt-4 mb-6">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 font-medium leading-normal">
                              <CheckCircle className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Footer: Price Capsule & Contact Actions */}
                      <div className="mt-auto pt-2">
                        {/* Green Price Capsule */}
                        <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl p-3 sm:p-3.5 mb-3 text-center">
                          <div className="text-xs font-semibold text-emerald-800 mb-0.5">
                            ราคาเริ่มต้น
                          </div>
                          <div className="flex items-baseline justify-center gap-1.5">
                            <span className="text-2xl sm:text-3xl font-black text-[#047857] tracking-tight">
                              {service.price}
                            </span>
                            <span className="text-sm sm:text-base font-bold text-emerald-700">
                              บาท
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-500 mt-1">
                            ราคาจริงขึ้นอยู่กับรายละเอียดงาน
                          </div>
                        </div>

                        {/* Contact Actions */}
                        <div className="flex flex-col gap-2">
                          <a 
                            href="https://line.me/ti/p/DtICkMaDet"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="ติดต่อผ่าน LINE เพื่อสอบถามราคา"
                            className="w-full bg-[#06C755] hover:bg-[#05B34F] active:bg-[#049B44] text-white font-sans font-bold text-xs sm:text-sm py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-xs transition-colors min-h-11 focus-visible:ring-2 focus-visible:ring-emerald-500 focus:outline-none"
                          >
                            <Image
                              src="/images/LINE_icon.webp"
                              alt="LINE"
                              width={18}
                              height={18}
                              className="h-4.5 w-4.5 object-contain shrink-0"
                            />
                            <span>สอบถามผ่าน LINE</span>
                          </a>
                          <a 
                            href={siteConfig.facebookPageAlt}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="สอบถามผ่าน Facebook"
                            className="w-full bg-blue-50/70 hover:bg-blue-100/80 text-blue-700 font-sans font-semibold text-xs sm:text-sm py-2 px-4 rounded-xl flex items-center justify-center gap-2 border border-blue-200/80 transition-colors min-h-11 focus-visible:ring-2 focus-visible:ring-blue-500 focus:outline-none"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0">
                              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                            </svg>
                            <span>สอบถามผ่าน Facebook</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. MOTORCYCLE PRICING SECTION */}
        <section id="pricing" className="relative w-full max-w-full overflow-hidden px-4 sm:px-6 lg:px-8 py-14 md:py-20 z-10 bg-slate-50/60 border-y border-slate-200/80">
          <div className="w-full max-w-7xl mx-auto relative z-10 min-w-0">
            <div className="text-center mb-12">
              <span className="px-4 py-1.5 bg-blue-50 text-blue-700 border border-blue-200 rounded-full text-xs font-bold uppercase tracking-wide">
                ราคาขนส่ง
              </span>
              <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy tracking-tight mb-3 mt-4">
                ราคาขนส่ง<span className="text-blue-600">มอเตอร์ไซค์และบิ๊กไบค์</span>
              </h2>
              <p className="text-base text-slate-600 font-medium max-w-3xl mx-auto leading-relaxed">
                บริการขนส่งรถมอเตอร์ไซค์และบิ๊กไบค์ระดับพรีเมียม ครอบคลุมทุกเส้นทางทั่วประเทศ ดูแลรถทุกคันด้วยมาตรฐานสูงสุดเสมือนรถของเราเอง ปลอดภัย ไร้รอยขีดข่วนตลอดการเดินทาง
              </p>
            </div>

            {/* Pricing Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 w-full max-w-7xl mx-auto min-w-0">
              {/* Card 1: 100-125cc */}
              <div className="w-full min-w-0 relative bg-white border border-slate-200/90 rounded-2xl p-7 shadow-xs hover:border-blue-300 hover:shadow-md flex flex-col transition-all duration-200 overflow-hidden">
                <div className="mb-5">
                  <span className="text-xs font-bold uppercase tracking-wide text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full">มอเตอร์ไซค์ทั่วไป</span>
                </div>
                <h3 className="text-xl font-extrabold text-navy mb-2">100cc – 125cc</h3>

                <div className="mt-auto">
                  <div className="text-3xl sm:text-4xl font-black text-navy mb-1">2,500 <span className="text-base font-bold text-slate-500">บาท</span></div>
                  <p className="text-xs text-slate-500 mb-5">เริ่มต้นข้ามภาค (ระยะใกล้ ≤100 กม. เริ่ม 1,000 บาท)</p>
                  <a
                    href="https://line.me/ti/p/DtICkMaDet"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Contact WMS Transport via LINE"
                    className="w-full bg-[#06C755] hover:bg-[#05b34c] text-white font-bold text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-xs transition-colors"
                  >
                    <Image
                      src="/images/LINE_icon.webp"
                      alt="LINE"
                      width={18}
                      height={18}
                      className="h-4.5 w-4.5 object-contain shrink-0"
                    />
                    <span>สอบถามราคาผ่าน LINE</span>
                  </a>
                </div>
              </div>

              {/* Card 2: 150-300cc */}
              <div className="w-full min-w-0 relative bg-white border border-slate-200/90 rounded-2xl p-7 shadow-xs hover:border-blue-300 hover:shadow-md flex flex-col transition-all duration-200 overflow-hidden">
                <div className="mb-5">
                  <span className="text-xs font-bold uppercase tracking-wide text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full">มอเตอร์ไซค์ขนาดกลาง</span>
                </div>
                <h3 className="text-xl font-extrabold text-navy mb-2">150cc – 300cc</h3>

                <div className="mt-auto">
                  <div className="text-3xl sm:text-4xl font-black text-navy mb-1">3,000 <span className="text-base font-bold text-slate-500">บาท</span></div>
                  <p className="text-xs text-slate-500 mb-5">เริ่มต้นข้ามภาค (ระยะใกล้เริ่ม 1,500 บาท)</p>
                  <a
                    href="https://line.me/ti/p/DtICkMaDet"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Contact WMS Transport via LINE"
                    className="w-full bg-[#06C755] hover:bg-[#05b34c] text-white font-bold text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-xs transition-colors"
                  >
                    <Image
                      src="/images/LINE_icon.webp"
                      alt="LINE"
                      width={18}
                      height={18}
                      className="h-4.5 w-4.5 object-contain shrink-0"
                    />
                    <span>สอบถามราคาผ่าน LINE</span>
                  </a>
                </div>
              </div>

              {/* Card 3: BigBike 400cc — PREMIUM HIGHLIGHT */}
              <div className="w-full min-w-0 relative bg-blue-50/40 rounded-2xl p-7 border-2 border-blue-500 shadow-sm flex flex-col transition-all duration-200 overflow-hidden">
                <div className="absolute top-4 right-4">
                  <span className="text-[11px] font-bold uppercase tracking-wide text-white bg-blue-600 px-2.5 py-1 rounded-md shadow-xs">⭐ ยอดนิยม</span>
                </div>
                <div className="mb-5">
                  <span className="text-xs font-bold uppercase tracking-wide text-blue-700 bg-blue-100 border border-blue-300 px-3 py-1 rounded-full">บิ๊กไบค์</span>
                </div>
                <h3 className="text-xl font-extrabold text-navy mb-2">400cc BigBike</h3>

                <div className="mt-auto">
                  <div className="text-3xl sm:text-4xl font-black text-blue-700 mb-1">4,500 <span className="text-base font-bold text-blue-600">บาท</span></div>
                  <p className="text-xs text-blue-900/70 mb-5 font-medium">เริ่มต้นข้ามภาค (ระยะใกล้เริ่ม 2,000 บาท)</p>
                  <a
                    href="https://line.me/ti/p/DtICkMaDet"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Contact WMS Transport via LINE"
                    className="w-full bg-[#06C755] hover:bg-[#05b34c] text-white font-bold text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-xs transition-colors"
                  >
                    <Image
                      src="/images/LINE_icon.webp"
                      alt="LINE"
                      width={18}
                      height={18}
                      className="h-4.5 w-4.5 object-contain shrink-0"
                    />
                    <span>สอบถามราคาผ่าน LINE</span>
                  </a>
                </div>
              </div>

              {/* Card 4: เหมาขนส่ง */}
              <div className="w-full min-w-0 relative bg-white border border-slate-200/90 rounded-2xl p-7 shadow-xs hover:border-blue-300 hover:shadow-md flex flex-col transition-all duration-200 overflow-hidden">
                <div className="mb-5">
                  <span className="text-xs font-bold uppercase tracking-wide text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">เหมาระยะไกล</span>
                </div>
                <h3 className="text-xl font-extrabold text-navy mb-2">บริการเหมาขนส่ง</h3>
                <p className="text-xs text-slate-500 mb-4">สำหรับระยะทาง 300 กม. ขึ้นไป</p>
                <div className="mt-auto">
                  <div className="text-3xl sm:text-4xl font-black text-emerald-700 mb-1">16 บาท<span className="text-base font-bold text-slate-500">/กม.</span></div>
                  <p className="text-xs text-slate-500 mb-5">ราคาเริ่มต้น ขึ้นอยู่กับเส้นทางและประเภทรถ</p>
                  <a
                    href="https://line.me/ti/p/DtICkMaDet"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Contact WMS Transport via LINE"
                    className="w-full bg-[#06C755] hover:bg-[#05b34c] text-white font-bold text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-xs transition-colors"
                  >
                    <Image
                      src="/images/LINE_icon.webp"
                      alt="LINE"
                      width={18}
                      height={18}
                      className="h-4.5 w-4.5 object-contain shrink-0"
                    />
                    <span>สอบถามราคาผ่าน LINE</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Main CTA + note */}
            <div className="text-center">
              <a
                href="https://line.me/ti/p/DtICkMaDet"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact WMS Transport via LINE for pricing"
                className="inline-flex items-center gap-3 px-8 py-4 text-white font-bold text-base sm:text-lg rounded-xl shadow-xs bg-[#06C755] hover:bg-[#05b34c] transition-colors mb-4"
              >
                <Image
                  src="/images/LINE_icon.webp"
                  alt="LINE"
                  width={22}
                  height={22}
                  className="h-5 w-5 sm:h-5.5 sm:w-5.5 object-contain shrink-0"
                />
                <span>ล็อกคิวราคานี้ (ทัก LINE ฟรี)</span>
              </a>
              <p className="text-xs sm:text-sm text-slate-500 max-w-2xl mx-auto">
                หมายเหตุ: ราคาขึ้นอยู่กับจุดรับ-ส่งจริง ประเภทรถ และเงื่อนไขการขนส่ง กรุณาติดต่อแอดมินเพื่อประเมินราคาที่แม่นยำ
              </p>
            </div>
          </div>
        </section>

        {/* 4. REAL JOB PORTFOLIO SECTION */}
        <section id="gallery" className="relative w-full max-w-full overflow-hidden px-4 sm:px-6 lg:px-8 py-12 md:py-20 z-10 content-auto section-contain bg-white">
          <div className="w-full max-w-7xl mx-auto min-w-0">
            <GalleryMasonry />
          </div>
        </section>

        {/* 4. TRUST COUNTER SECTION */}
        <TrustCounters />

        {/* 5. CUSTOMER REVIEW SECTION */}
        <CustomerReviews />

        {/* 6. SERVICE COVERAGE & OPERATIONS BASE MAP */}
        <section id="areas" className="scroll-mt-20 md:scroll-mt-24 relative w-full max-w-full overflow-hidden px-4 sm:px-6 lg:px-8 py-14 md:py-20 z-10 content-auto section-contain bg-slate-50/70 border-y border-slate-200/80">
          <div className="w-full max-w-7xl mx-auto min-w-0">
            <ServiceMap />
          </div>
        </section>

        {/* WHY CHOOSE US / TRUST SECTION */}
        <section id="why-choose-us" className="relative w-full max-w-full overflow-hidden px-4 sm:px-6 lg:px-8 py-12 md:py-20 z-10 bg-white">
          <div className="w-full max-w-7xl mx-auto min-w-0">
            <div className="relative rounded-2xl sm:rounded-3xl bg-navy border border-blue-900/80 p-6 sm:p-10 lg:p-12 overflow-hidden shadow-xl">
              {/* Subtle CSS road/dot pattern in background */}
              <div 
                className="absolute inset-0 opacity-[0.06] pointer-events-none select-none"
                style={{
                  backgroundImage: "radial-gradient(circle at 1px 1px, #60A5FA 1px, transparent 0)",
                  backgroundSize: "24px 24px"
                }}
                aria-hidden="true"
              />
              <div 
                className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"
                aria-hidden="true"
              />
              <div 
                className="absolute -bottom-24 -left-24 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
                
                {/* Left side on desktop: Employee Image (order-2 on mobile, order-1 on lg) */}
                <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col items-center justify-end relative pt-4 lg:pt-0">
                  {/* Employee Image Container anchored to bottom without awkward cropping */}
                  <div className="relative w-full max-w-70 sm:max-w-85 lg:max-w-95 xl:max-w-105 aspect-1197/1314 filter drop-shadow-[0_12px_28px_rgba(0,0,0,0.4)]">
                    <Image
                      src="/wms-transport-employee.png"
                      alt="พนักงาน WMS Transport ดูแลทุกขั้นตอนการขนย้าย"
                      fill
                      sizes="(max-width: 640px) 280px, (max-width: 1024px) 340px, 420px"
                      className="object-contain object-bottom"
                      priority={false}
                    />
                  </div>
                </div>

                {/* Right side on desktop: Content (order-1 on mobile, order-2 on lg) */}
                <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-between">
                  {/* Header */}
                  <div>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                      มั่นใจตั้งแต่รับของ<span className="text-sky-400">ถึงปลายทาง</span>
                    </h2>

                    <p className="mt-3 text-sm sm:text-base text-slate-300 font-normal leading-relaxed">
                      ทุกงานขนย้ายได้รับการวางแผนตามลักษณะสิ่งของและเส้นทางจริง พร้อมแจ้งรายละเอียดก่อนเริ่มงาน เพื่อให้ลูกค้าตัดสินใจได้อย่างมั่นใจ
                    </p>
                  </div>

                  {/* 2x2 Feature Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 my-6 sm:my-8">
                    {/* Point 1 */}
                    <div className="bg-white/6 hover:bg-white/9 border border-white/10 rounded-xl p-4 transition-colors">
                      <div className="flex items-center gap-2.5 mb-2">
                        <div className="w-8 h-8 rounded-lg bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-400 shrink-0">
                          <BadgeDollarSign className="w-4 h-4" />
                        </div>
                        <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
                          แจ้งราคาก่อนเริ่มงาน
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300 font-normal leading-relaxed">
                        ประเมินจากเส้นทาง ประเภทสิ่งของ และบริการช่วยยก พร้อมแจ้งรายละเอียดให้ทราบก่อนยืนยันคิว
                      </p>
                    </div>

                    {/* Point 2 */}
                    <div className="bg-white/6 hover:bg-white/9 border border-white/10 rounded-xl p-4 transition-colors">
                      <div className="flex items-center gap-2.5 mb-2">
                        <div className="w-8 h-8 rounded-lg bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-400 shrink-0">
                          <ShieldCheck className="w-4 h-4" />
                        </div>
                        <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
                          ดูแลสิ่งของอย่างเหมาะสม
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300 font-normal leading-relaxed">
                        จัดวางและรัดตรึงสิ่งของตามลักษณะงาน เพื่อลดการเคลื่อนตัวระหว่างการขนส่ง
                      </p>
                    </div>

                    {/* Point 3 */}
                    <div className="bg-white/6 hover:bg-white/9 border border-white/10 rounded-xl p-4 transition-colors">
                      <div className="flex items-center gap-2.5 mb-2">
                        <div className="w-8 h-8 rounded-lg bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-400 shrink-0">
                          <CalendarCheck className="w-4 h-4" />
                        </div>
                        <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
                          นัดหมายและประสานงานชัดเจน
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300 font-normal leading-relaxed">
                        ยืนยันวัน เวลา จุดรับ และจุดส่ง พร้อมติดต่อประสานงานระหว่างดำเนินงาน
                      </p>
                    </div>

                    {/* Point 4 */}
                    <div className="bg-white/6 hover:bg-white/9 border border-white/10 rounded-xl p-4 transition-colors">
                      <div className="flex items-center gap-2.5 mb-2">
                        <div className="w-8 h-8 rounded-lg bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-400 shrink-0">
                          <Truck className="w-4 h-4" />
                        </div>
                        <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
                          เลือกบริการให้เหมาะกับงาน
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300 font-normal leading-relaxed">
                        รองรับงานย้ายบ้าน ขนส่งมอเตอร์ไซค์ และขนส่งสินค้า พร้อมทีมช่วยยกตามความต้องการ
                      </p>
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <a
                      href="https://line.me/ti/p/DtICkMaDet"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="สอบถามและประเมินราคาทาง LINE"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#06C755] hover:bg-[#05B34F] text-white font-bold text-xs sm:text-sm rounded-xl shadow-xs transition-colors min-h-11"
                    >
                      <Image
                        src="/images/LINE_icon.webp"
                        alt="LINE"
                        width={18}
                        height={18}
                        className="w-4.5 h-4.5 object-contain shrink-0"
                      />
                      <span>สอบถามและประเมินราคาทาง LINE</span>
                    </a>

                    <a
                      href="tel:0612402436"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-white/10 hover:bg-white/15 text-white border border-white/20 font-bold text-xs sm:text-sm rounded-xl transition-colors min-h-11"
                    >
                      <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                      <span>โทร 061-240-2436</span>
                    </a>
                  </div>

                </div>

              </div>
            </div>
          </div>
        </section>

        {/* PROCESS TIMELINE */}
        <div className="relative z-10 w-full py-10 bg-slate-50/50 border-y border-slate-200/70">
          <ServiceSteps />
        </div>

        {/* SERVICE MATCHING & PREPARATION */}
        <section className="relative z-10 w-full px-4 sm:px-6 lg:px-8 py-12 md:py-16 bg-white border-t border-slate-100">
          <div className="w-full max-w-7xl mx-auto">
            {/* Heading Area */}
            <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
              <span className="inline-block px-3.5 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded-full text-xs font-bold tracking-wide mb-3">
                บริการที่เหมาะกับงานของคุณ
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-navy tracking-tight leading-tight">
                เลือกบริการขนส่งให้ตรงกับสิ่งที่ต้องการย้าย
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
                WMS Transport ให้บริการรถกระบะตู้ทึบรับจ้าง ย้ายบ้าน ขนส่งมอเตอร์ไซค์ และขนส่งสินค้าทั่วประเทศ เลือกประเภทงานและเตรียมรายละเอียดเบื้องต้น เพื่อให้ทีมงานประเมินราคาได้รวดเร็วและชัดเจน
              </p>
            </div>

            {/* 3 Responsive Service Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {/* Card 1: ย้ายบ้าน หอพัก และคอนโด */}
              <div className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-7 shadow-xs hover:border-blue-300 hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 mb-5">
                  <Building className="w-6 h-6" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-navy tracking-tight mb-2">
                  ย้ายบ้าน หอพัก และคอนโด
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">
                  ขนย้ายเฟอร์นิเจอร์ เครื่องใช้ไฟฟ้า กล่องเสื้อผ้า และของใช้ส่วนตัว พร้อมทีมช่วยยกตามความต้องการ
                </p>
                <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-3 text-xs text-slate-600">
                  <span className="font-semibold text-navy">ข้อมูลที่ควรเตรียม:</span> แจ้งจำนวนสิ่งของ ชั้นอาคาร ลิฟต์ และจุดจอดรถ
                </div>
              </div>

              {/* Card 2: ขนส่งมอเตอร์ไซค์และบิ๊กไบค์ */}
              <div className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-7 shadow-xs hover:border-blue-300 hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 mb-5">
                  <Bike className="w-6 h-6" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-navy tracking-tight mb-2">
                  ขนส่งมอเตอร์ไซค์และบิ๊กไบค์
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">
                  ขนส่งรถจักรยานยนต์ทั้งระยะใกล้และต่างจังหวัด พร้อมอุปกรณ์ยึดรถและการดูแลระหว่างเดินทาง
                </p>
                <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-3 text-xs text-slate-600">
                  <span className="font-semibold text-navy">ข้อมูลที่ควรเตรียม:</span> แจ้งรุ่นรถ จุดรับ จุดส่ง และวันที่ต้องการขนส่ง
                </div>
              </div>

              {/* Card 3: ขนส่งสินค้าและของทั่วไป */}
              <div className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-7 shadow-xs hover:border-blue-300 hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 mb-5">
                  <Package className="w-6 h-6" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-navy tracking-tight mb-2">
                  ขนส่งสินค้าและของทั่วไป
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">
                  เหมาะสำหรับร้านค้า ธุรกิจ และลูกค้าทั่วไปที่ต้องการขนส่งกล่องสินค้า อุปกรณ์ หรือสิ่งของหลายชิ้น
                </p>
                <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-3 text-xs text-slate-600">
                  <span className="font-semibold text-navy">ข้อมูลที่ควรเตรียม:</span> แจ้งประเภทสินค้า ขนาด จำนวนชิ้น และน้ำหนักโดยประมาณ
                </div>
              </div>
            </div>

            {/* Compact Preparation & CTA Panel */}
            <div className="bg-slate-50/80 border border-slate-200 rounded-2xl p-6 sm:p-8">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                  <h4 className="text-base sm:text-lg font-bold text-navy mb-3">
                    เตรียม 4 ข้อมูลก่อนประเมินราคา
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-slate-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>สถานที่รับและสถานที่ส่ง</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>รายการและจำนวนสิ่งของ</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>วันที่และเวลาที่ต้องการใช้บริการ</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>ต้องการทีมช่วยยกหรือไม่</span>
                    </li>
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                  <a
                    href="https://line.me/ti/p/DtICkMaDet"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="ส่งรายละเอียดทาง LINE"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#06C755] hover:bg-[#05B34F] text-white font-bold text-sm rounded-xl shadow-xs transition-colors min-h-11"
                  >
                    <Image
                      src="/images/LINE_icon.webp"
                      alt="LINE"
                      width={18}
                      height={18}
                      className="w-4.5 h-4.5 object-contain shrink-0"
                    />
                    <span>ส่งรายละเอียดทาง LINE</span>
                  </a>

                  <a
                    href="tel:0612402436"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-white hover:bg-slate-50 border border-slate-300 text-navy font-bold text-sm rounded-xl transition-colors min-h-11"
                  >
                    <Phone className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>โทรประเมินงาน 061-240-2436</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* RECOMMENDED ARTICLES BEFORE MOVING */}
        <HomeArticleSection />

        {/* 6.5 EDITORIAL SERVICE & RATE REFERENCE (AEO/GEO Speakable Anchor — Positioned Above FAQ) */}
        <section
          id="aeo-home"
          aria-labelledby="aeo-home-heading"
          className="relative z-10 w-full bg-white py-12 md:py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-200/70"
        >
          <div className="max-w-7xl mx-auto">
            <div className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xs">
              {/* Editorial Kicker */}
              <div className="flex items-center gap-3 mb-3">
                <span className="w-8 h-0.5 bg-blue-600 rounded-full shrink-0" aria-hidden="true" />
                <span className="text-xs font-bold tracking-wider uppercase text-blue-700">
                  สรุปบริการและอัตราเริ่มต้น · WMS TRANSPORT
                </span>
              </div>

              <h2
                id="aeo-home-heading"
                className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#0B1F3A] tracking-tight leading-snug mb-5"
              >
                รถรับจ้าง รถกระบะตู้ทึบรับจ้าง WMS TRANSPORT ราคาเริ่มต้นเท่าไหร่ และให้บริการที่ไหนบ้าง?
              </h2>

              {/* Refined Editorial Direct Answer Summary */}
              <div className="bg-slate-50/90 border border-slate-200/80 rounded-xl px-5 py-4 mb-7">
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal m-0">
                  <strong className="font-bold text-[#0B1F3A]">WMS TRANSPORT</strong> ให้บริการรถกระบะตู้ทึบรับจ้าง (ตู้ภายใน 2.20 × 1.65 × 2.10 ม. จุ 7.62 ลบ.ม. น้ำหนักปลอดภัย 1,000–1,200 กก.) ฐานหลักสมุทรสาคร ครอบคลุมฝั่งธนบุรี กรุงเทพฯ ปริมณฑล และวิ่งตรงทั่วไทย ย้ายบ้าน/หอเริ่ม 1,500 บาท (รวมคนยก 1–2 คนเริ่ม 1,800–2,200 บาท) ส่งมอเตอร์ไซค์และเหมาส่งสินค้าเริ่ม 1,000 บาท แจ้งราคาสุทธิและเงื่อนไขครบถ้วนก่อนเริ่มงาน ตามขอบเขตที่ตกลง
                </p>
              </div>

              {/* Clean Responsive Semantic Reference Table */}
              <div className="overflow-x-auto rounded-xl border border-slate-200/90">
                <table className="w-full text-left border-collapse text-sm">
                  <thead className="bg-[#0B1F3A] text-white">
                    <tr>
                      <th scope="col" className="px-4 sm:px-5 py-3.5 font-bold text-xs sm:text-sm tracking-wide">
                        บริการหลัก
                      </th>
                      <th scope="col" className="px-4 sm:px-5 py-3.5 font-bold text-xs sm:text-sm tracking-wide whitespace-nowrap">
                        อัตราเริ่มต้น
                      </th>
                      <th scope="col" className="px-4 sm:px-5 py-3.5 font-bold text-xs sm:text-sm tracking-wide">
                        ขอบเขตและรายละเอียดสำคัญ
                      </th>
                      <th scope="col" className="px-4 sm:px-5 py-3.5 font-bold text-xs sm:text-sm tracking-wide text-right whitespace-nowrap">
                        ลิงก์หน้าบริการ
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white text-slate-700">
                    <tr className="hover:bg-slate-50/70 transition-colors">
                      <td className="px-4 sm:px-5 py-4 font-bold text-[#0B1F3A] align-top">
                        รับจ้างย้ายบ้าน / คอนโด / หอพัก
                      </td>
                      <td className="px-4 sm:px-5 py-4 align-top whitespace-nowrap">
                        <span className="inline-block font-extrabold text-blue-700 tabular-nums bg-blue-50/80 border border-blue-100 px-2.5 py-1 rounded-lg text-xs sm:text-sm">
                          1,500 บาท
                        </span>
                        <span className="block text-[11px] text-slate-500 mt-1">รถ+คนขับ ≤15 กม.</span>
                      </td>
                      <td className="px-4 sm:px-5 py-4 text-xs sm:text-sm text-slate-600 leading-relaxed align-top">
                        เพิ่มคนยก 1 คนเริ่ม 1,800 บาท · 2 คนเริ่ม 2,200 บาท (คนยกเสริมอ้างอิง 500 บาท/คน) แรปฟิล์มกันรอยชิ้นใหญ่ฟรี 1–2 ชิ้น
                      </td>
                      <td className="px-4 sm:px-5 py-4 text-right align-top whitespace-nowrap">
                        <Link
                          href="/pricing/moving"
                          className="inline-flex items-center justify-end min-h-11 px-2 text-xs sm:text-sm font-bold text-blue-700 hover:text-[#0B1F3A] transition-colors"
                        >
                          เช็กราคาย้ายบ้าน →
                        </Link>
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50/70 transition-colors">
                      <td className="px-4 sm:px-5 py-4 font-bold text-[#0B1F3A] align-top">
                        ส่งมอเตอร์ไซค์ / บิ๊กไบค์ ตู้ทึบ
                      </td>
                      <td className="px-4 sm:px-5 py-4 align-top whitespace-nowrap">
                        <span className="inline-block font-extrabold text-blue-700 tabular-nums bg-blue-50/80 border border-blue-100 px-2.5 py-1 rounded-lg text-xs sm:text-sm">
                          1,000 บาท
                        </span>
                        <span className="block text-[11px] text-slate-500 mt-1">ระยะใกล้ ≤100 กม.</span>
                      </td>
                      <td className="px-4 sm:px-5 py-4 text-xs sm:text-sm text-slate-600 leading-relaxed align-top">
                        ขนส่งตัวรถในตู้ทึบ (ไม่ใช่ไรเดอร์ส่งพัสดุ) ข้ามภาค 100–125cc เริ่ม 2,500 · 150–300cc เริ่ม 3,000 · บิ๊กไบค์ 400cc+ เริ่ม 4,500 บาท
                      </td>
                      <td className="px-4 sm:px-5 py-4 text-right align-top whitespace-nowrap">
                        <Link
                          href="/pricing/motorcycle-transport"
                          className="inline-flex items-center justify-end min-h-11 px-2 text-xs sm:text-sm font-bold text-blue-700 hover:text-[#0B1F3A] transition-colors"
                        >
                          เช็กราคาส่งมอเตอร์ไซค์ →
                        </Link>
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50/70 transition-colors">
                      <td className="px-4 sm:px-5 py-4 font-bold text-[#0B1F3A] align-top">
                        เหมารถกระบะตู้ทึบส่งสินค้า
                      </td>
                      <td className="px-4 sm:px-5 py-4 align-top whitespace-nowrap">
                        <span className="inline-block font-extrabold text-blue-700 tabular-nums bg-blue-50/80 border border-blue-100 px-2.5 py-1 rounded-lg text-xs sm:text-sm">
                          1,000 บาท
                        </span>
                        <span className="block text-[11px] text-slate-500 mt-1">300+ กม. ~16 บ./กม.</span>
                      </td>
                      <td className="px-4 sm:px-5 py-4 text-xs sm:text-sm text-slate-600 leading-relaxed align-top">
                        วิ่งตรงเหมาคันไม่ปะปนสินค้าอื่น สำหรับโรงงานและโกดัง ความจุ 7.62 ลบ.ม. น้ำหนักบรรทุกปลอดภัย 1,000–1,200 กก.
                      </td>
                      <td className="px-4 sm:px-5 py-4 text-right align-top whitespace-nowrap">
                        <Link
                          href="/pricing/freight"
                          className="inline-flex items-center justify-end min-h-11 px-2 text-xs sm:text-sm font-bold text-blue-700 hover:text-[#0B1F3A] transition-colors"
                        >
                          เช็กราคาเหมารถส่งของ →
                        </Link>
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50/70 transition-colors">
                      <td className="px-4 sm:px-5 py-4 font-bold text-[#0B1F3A] align-top">
                        รถรับจ้างใกล้ฉัน (7 โซน + ทั่วไทย)
                      </td>
                      <td className="px-4 sm:px-5 py-4 align-top whitespace-nowrap">
                        <span className="inline-block font-bold text-[#0B1F3A] bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-lg text-xs sm:text-sm">
                          ตามระยะทางจริง
                        </span>
                        <span className="block text-[11px] text-slate-500 mt-1">แจ้งราคาก่อนเริ่มงาน</span>
                      </td>
                      <td className="px-4 sm:px-5 py-4 text-xs sm:text-sm text-slate-600 leading-relaxed align-top">
                        ฐานหลักสมุทรสาคร 40 ตำบล · ฝั่งธนบุรี 15 เขต · ปริมณฑล (สามพราน อ้อมน้อย ศาลายา) และวิ่งตรง 77 จังหวัด
                      </td>
                      <td className="px-4 sm:px-5 py-4 text-right align-top whitespace-nowrap">
                        <Link
                          href="/areas"
                          className="inline-flex items-center justify-end min-h-11 px-2 text-xs sm:text-sm font-bold text-blue-700 hover:text-[#0B1F3A] transition-colors"
                        >
                          ดูพื้นที่บริการทั้งหมด →
                        </Link>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* 7. FAQ SECTION */}
        <div className="relative z-10 w-full py-8 bg-slate-50/50 border-y border-slate-200/70">
          <FAQ />
        </div>

        {/* 8. FINAL CTA SECTION */}
        <section className="relative w-full max-w-full overflow-hidden px-4 sm:px-6 lg:px-8 py-14 md:py-20 z-10 bg-white">
          <div className="w-full max-w-7xl mx-auto min-w-0">
            <div className="relative rounded-2xl overflow-hidden bg-navy border border-blue-950 p-8 sm:p-14 text-center shadow-md">
              <div className="relative z-10 flex flex-col items-center">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
                  พร้อมสัมผัสประสบการณ์<span className="text-blue-400">ระดับมืออาชีพ?</span>
                </h2>
                <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto font-normal mb-10">
                  จองคิวเช่ารถล่วงหน้า หรือโทรปรึกษาประเมินราคาด่วนได้ทันที ตลอด 24 ชั่วโมง ดำเนินการโดยมืออาชีพ
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-5">
                  <a
                    href="tel:0612402436"
                    className="flex items-center justify-center gap-2.5 px-6 py-3.5 bg-white/10 hover:bg-white/15 border border-white/20 text-white rounded-xl font-bold text-base transition-colors shadow-xs"
                  >
                    <Phone className="h-5 w-5 text-blue-400" />
                    <span className="font-mono tracking-wide text-lg">061-240-2436</span>
                  </a>
                  <a
                    href="tel:0981796946"
                    className="flex items-center justify-center gap-2.5 px-6 py-3.5 bg-white/10 hover:bg-white/15 border border-white/20 text-white rounded-xl font-bold text-sm transition-colors shadow-xs"
                  >
                    <Phone className="h-4.5 w-4.5 text-blue-400" />
                    <span className="font-mono tracking-wide">098-179-6946 (คุณดาว - สำรอง)</span>
                  </a>
                  
                  <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                    <a
                      href="https://line.me/ti/p/DtICkMaDet"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Contact WMS Transport via LINE"
                      className="flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#06C755] hover:bg-[#05B34F] text-white rounded-xl font-bold text-base transition-colors shadow-xs"
                    >
                      <Image
                        src="/images/LINE_icon.webp"
                        alt="LINE"
                        width={20}
                        height={20}
                        className="h-5 w-5 object-contain shrink-0"
                      />
                      <span>ติดต่อผ่าน LINE</span>
                    </a>
                    
                    <a
                      href={siteConfig.facebookPageAlt}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#1877F2] hover:bg-[#166FE5] text-white rounded-xl font-bold text-base transition-colors shadow-xs"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5 fill-current shrink-0">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                      <span>สอบถามผ่าน Facebook</span>
                    </a>
                  </div>
                </div>
                
                <p className="text-xs text-slate-400 mt-8 font-medium">
                  * มีมาตรการดูแลความปลอดภัยสินค้าตลอดเที่ยวการขนส่งตามเงื่อนไขที่ตกลง
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>

      <FloatingContact />
    </div>
  );
}
