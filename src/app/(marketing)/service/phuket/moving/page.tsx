import { Metadata } from "next";
import { Phone, CheckCircle, ChevronDown } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import TableOfContents from "@/components/TableOfContents";
import RelatedServices from "@/components/RelatedServices";
import InContentCTA from "@/components/InContentCTA";
import { siteConfig } from "@/lib/seo/site-config";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "รับย้ายบ้าน ภูเก็ต ย้ายหอ คอนโด อพาร์ทเม้นท์ | WMS TRANSPORT",
  description: "บริการรับย้ายบ้าน ภูเก็ต ขนย้ายหอพัก คอนโดมิเนียม เฟอร์นิเจอร์สำนักงาน จากกรุงเทพฯ ไปภูเก็ต หรือภายในจังหวัดภูเก็ต พร้อมคนช่วยยกของ แพ็กซีลกันกระแทกอย่างหนาแน่น 24 ชม.",
  canonicalPath: "/service/phuket/moving",
});

export default function PhuketMovingPage() {
  const faqs = [
    {
      q: "ย้ายบ้านไปภูเก็ตใช้เวลากี่วัน? ต้องจองล่วงหน้าไหม?",
      a: "การย้ายบ้านระยะไกลแนะนำให้จองคิวก่อนล่วงหน้า 1-3 วันครับ โดยเฉลี่ยจากกรุงเทพฯ ไปภูเก็ต ใช้เวลาเดินทางและจัดส่งของถึงที่หมายประมาณ 1 วัน (24 ชั่วโมง)"
    },
    {
      q: "มีบริการพร้อมคนช่วยยกของและแพ็กเฟอร์นิเจอร์ให้หรือไม่?",
      a: "มีแน่นอนครับ! ทีมงานขนย้ายของ WMS Transport มาพร้อมคนช่วยยกของและดูแลการแพ็กซีลเฟอร์นิเจอร์ชิ้นสำคัญให้ฟรี (กล่องกระดาษและเทป) เพื่อกันรอยขีดข่วนและฝุ่นละอองตลอดเส้นทาง"
    },
    {
      q: "มาตรการดูแลความปลอดภัยสิ่งของระหว่างเดินทางเป็นอย่างไร?",
      a: "เพื่อความสบายใจสูงสุดของลูกค้า เรามีมาตรการดูแลและป้องกันความเสียหายของสิ่งของระหว่างเดินทางอย่างรัดกุมตามเงื่อนไขที่ตกลง"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 overflow-x-hidden font-sans">
      <main className="flex-1 relative pt-28 pb-20 md:pt-36 md:pb-28">
        {/* Ambient subtle light background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#2563eb_1px,transparent_1px)] bg-size-[32px_32px]" />
          <div className="absolute top-0 right-0 w-150 h-150 bg-blue-100/40 rounded-full blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          
          <div className="flex justify-start">
            <Breadcrumbs
              items={[
                { name: "บริการของเรา", item: "/#services" },
                { name: "ย้ายบ้าน ภูเก็ต", item: "/service/phuket/moving" },
              ]}
            />
          </div>

          <div className="mt-6">
            <span className="text-blue-700 tracking-wider uppercase font-bold text-xs bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-200 mb-4 inline-block">
              Phuket Moving Services
            </span>
            
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-tight mb-8">
              บริการรับย้ายบ้าน <br />
              <span className="text-blue-600">
                ย้ายคอนโด หอพัก ถึงภูเก็ต
              </span>
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 mt-8 items-start">
              
              {/* Content Column */}
              <div className="lg:col-span-8 toc-content space-y-10">
                
                {/* 1. Overview Section */}
                <section className="bg-white border border-slate-200/80 rounded-2xl shadow-xs p-6 md:p-8 space-y-6">
                  <h2 id="overview" className="text-xl md:text-2xl font-black text-slate-900 border-b border-slate-100 pb-3">
                    ภาพรวมบริการย้ายบ้านภูเก็ต
                  </h2>
                  <p className="text-slate-600 leading-relaxed font-medium">
                    การขนย้ายสิ่งของเครื่องใช้ในบ้าน ย้ายคอนโด หรือย้ายหอพักทางไกลไปยังภาคใต้ โดยเฉพาะภูเก็ต 
                    ไม่ใช่เรื่องง่ายเนื่องจากระยะทางที่ไกลและสภาพภูมิอากาศ WMS Transport ยินดีให้บริการ 
                    <strong className="text-slate-900"> ย้ายบ้าน ภูเก็ต</strong> และย้ายหอพัก คอนโด ด้วย <strong className="text-slate-900">รถกระบะตู้ทึบ</strong> มาตรฐานสูง 
                    ที่จะช่วยปกป้องตู้เย็น ทีวี ที่นอน และของรักของท่านไม่ให้เปียกน้ำฝนหรือโดนความร้อนจากแดด 
                    บริการของเราดูแลแบบครบวงจร <strong className="text-slate-900">พร้อมคนช่วยยก</strong> ช่วยยกลงถอดประกอบย้ายจุดตามที่คุณต้องการ 
                    เพื่อส่งสิ่งของชิ้นสำคัญของท่าน <strong className="text-slate-900">ส่งตรงถึงภูเก็ต</strong> ปลายทางอย่างปลอดภัยและตรงเวลา
                  </p>
                  
                  {/* Highlight card */}
                  <div className="bg-blue-50/70 border border-blue-200/80 rounded-xl p-5">
                    <p className="text-sm font-semibold text-slate-700">
                      🏡 <strong>บริการย้ายบ้านข้ามจังหวัดครบวงจร</strong>: เรามีกล่องกระดาษ ซีลพลาสติกแรป 
                      และวัสดุกันกระแทกต่างๆ คอยซัพพอร์ตให้แก่เฟอร์นิเจอร์ชิ้นสำคัญของท่านฟรี ไม่มีบวกราคาจุกจิก
                    </p>
                  </div>
                </section>

                {/* 2. Key Advantages Section */}
                <section className="bg-white border border-slate-200/80 rounded-2xl shadow-xs p-6 md:p-8 space-y-6">
                  <h2 id="advantages" className="text-xl md:text-2xl font-black text-slate-900 border-b border-slate-100 pb-3">
                    จุดเด่นบริการย้ายบ้าน WMS
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="bg-slate-50/70 border border-slate-200/80 p-5 rounded-xl">
                      <h3 id="truck-box" className="text-base font-bold text-slate-900 mb-1.5 flex items-center gap-2">
                        <CheckCircle className="w-4.5 h-4.5 text-blue-600 shrink-0" />
                        ขนส่งด้วยรถกระบะตู้ทึบ
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        โครงสร้างตู้อลูมิเนียมปิดล็อกมิดชิด ความสูง 2.1 เมตร สามารถจุโซฟา ที่นอน 6 ฟุต และกล่องสัมภาระได้จำนวนมาก
                      </p>
                    </div>

                    <div className="bg-slate-50/70 border border-slate-200/80 p-5 rounded-xl">
                      <h3 id="helper-staff" className="text-base font-bold text-slate-900 mb-1.5 flex items-center gap-2">
                        <CheckCircle className="w-4.5 h-4.5 text-blue-600 shrink-0" />
                        พนักงานช่วยยกของมืออาชีพ
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        มีพนักงานช่วยยกจัดวางและยกของหนักอย่างระมัดระวัง ลดความเหนื่อยล้าของท่านในการย้ายบ้านใหม่อย่างเห็นผล
                      </p>
                    </div>

                    <div className="bg-slate-50/70 border border-slate-200/80 p-5 rounded-xl">
                      <h3 id="wrapping-supplies" className="text-base font-bold text-slate-900 mb-1.5 flex items-center gap-2">
                        <CheckCircle className="w-4.5 h-4.5 text-blue-600 shrink-0" />
                        อุปกรณ์แพ็กเกจจิ้งรองรับฟรี
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        บริการแรปพลาสติกกันฝุ่น แอร์บับเบิล และกล่องบรรจุภัณฑ์มาตรฐานเพื่อจัดระเบียบของขนาดเล็ก
                      </p>
                    </div>

                    <div className="bg-slate-50/70 border border-slate-200/80 p-5 rounded-xl">
                      <h3 id="damage-insurance" className="text-base font-bold text-slate-900 mb-1.5 flex items-center gap-2">
                        <CheckCircle className="w-4.5 h-4.5 text-blue-600 shrink-0" />
                        ดูแลความปลอดภัยสิ่งของ
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        ดูแลความปลอดภัยสูงสุดตลอดทริปเดินทางย้ายสู่ภูเก็ตหรือย้ายออกนอกจังหวัดด้วยมาตรฐานมืออาชีพ
                      </p>
                    </div>
                  </div>
                </section>

                <InContentCTA />

                {/* 3. Pricing Section */}
                <section className="bg-white border border-slate-200/80 rounded-2xl shadow-xs p-6 md:p-8 space-y-6">
                  <h2 id="pricing-details" className="text-xl md:text-2xl font-black text-slate-900 border-b border-slate-100 pb-3">
                    อัตราค่าบริการย้ายบ้าน
                  </h2>
                  <p className="text-slate-600 leading-relaxed font-medium text-sm sm:text-base">
                    เราคิดราคาจริงใจ โปร่งใส ตามปริมาณของและประเภทของระยะทางการขนย้ายจริง:
                  </p>
                  
                  <div className="overflow-x-auto border border-slate-200/80 rounded-xl">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-slate-100 text-slate-600 font-bold bg-slate-50/80">
                          <th className="p-3.5">ประเภทงานย้าย</th>
                          <th className="p-3.5">รายละเอียดสิ่งของ</th>
                          <th className="p-3.5 text-right">ราคาเริ่มต้น</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                        <tr className="hover:bg-slate-50/60 transition-colors">
                          <td className="p-3.5 text-slate-900 font-bold">ย้ายหอพัก / ย้ายห้องชุดขนาดเล็ก</td>
                          <td className="p-3.5 text-slate-600">ที่นอน 3-5 ฟุต, ตู้เย็นขนาดเล็ก, กล่องพัสดุ 5-10 กล่อง, เสื้อผ้า</td>
                          <td className="p-3.5 text-right text-blue-600 font-bold">เริ่มต้น 1,500 บาท</td>
                        </tr>
                        <tr className="hover:bg-slate-50/60 transition-colors">
                          <td className="p-3.5 text-slate-900 font-bold">ย้ายคอนโด / ย้ายห้องขนาดกลาง</td>
                          <td className="p-3.5 text-slate-600">ที่นอน 6 ฟุต, ทีวี, ตู้เย็น, โซฟา, โต๊ะเครื่องแป้ง, ตู้เสื้อผ้า</td>
                          <td className="p-3.5 text-right text-blue-600 font-bold">เริ่มต้น 2,500 บาท</td>
                        </tr>
                        <tr className="hover:bg-slate-50/60 transition-colors">
                          <td className="p-3.5 text-slate-900 font-bold">ย้ายบ้าน / ออฟฟิศ (ข้ามจังหวัดไปภูเก็ต)</td>
                          <td className="p-3.5 text-slate-600">ที่นอนหลายชิ้น, โต๊ะทำงาน, เก้าอี้, เอกสาร, เครื่องใช้ไฟฟ้าครบชุด</td>
                          <td className="p-3.5 text-right text-blue-600 font-bold">เริ่มต้น 6,000 บาท</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-xs text-slate-500">
                    * ราคาเริ่มต้นข้างต้นเป็นราคารถเปล่าเฉพาะงานในพื้นที่ใกล้เคียง สำหรับงานข้ามจังหวัดไปภูเก็ตโปรดให้เจ้าหน้าที่ประเมินราคารวมคนยกแบบเหมาฟรี
                  </p>
                </section>

                {/* 4. FAQs Section */}
                <section className="bg-white border border-slate-200/80 rounded-2xl shadow-xs p-6 md:p-8 space-y-6">
                  <h2 id="faq-section" className="text-xl md:text-2xl font-black text-slate-900 border-b border-slate-100 pb-3">
                    คำถามที่พบบ่อย (FAQ)
                  </h2>
                  <div className="space-y-3.5">
                    {faqs.map((faq, index) => (
                      <details
                        key={index}
                        className="group bg-slate-50/60 border border-slate-200/80 open:border-blue-300 rounded-xl p-4.5 [&_summary::-webkit-details-marker]:hidden cursor-pointer transition-all"
                      >
                        <summary className="flex justify-between items-center font-bold text-slate-900 text-sm sm:text-base list-none select-none">
                          <span className="group-open:text-blue-600 transition-colors pr-4">
                            {faq.q}
                          </span>
                          <span className="ml-1.5 shrink-0 p-1.5 bg-white text-slate-500 group-open:text-blue-600 rounded-lg border border-slate-200 group-open:rotate-180 transition-all">
                            <ChevronDown className="w-4 h-4" />
                          </span>
                        </summary>
                        <div className="mt-3.5 pt-3 text-slate-600 leading-relaxed font-medium text-xs sm:text-sm border-t border-slate-200/60">
                          {faq.a}
                        </div>
                      </details>
                    ))}
                  </div>
                </section>

                {/* Inline CTA block */}
                <div className="bg-navy border border-blue-900/30 p-6 sm:p-8 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 text-white shadow-md">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">ประเมินราคาย้ายบ้านไปภูเก็ตฟรี</h3>
                    <p className="text-blue-100/80 text-sm">บริการประเมินจากภาพถ่ายหรือวิดีโอผ่าน LINE ตามระยะทางจริง ไม่มีค่าใช้จ่าย</p>
                  </div>
                  <a
                    href={siteConfig.phoneHref}
                    className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all flex items-center gap-2 shadow-xs active:scale-98 shrink-0"
                  >
                    <Phone className="w-4.5 h-4.5" />
                    <span>โทร {siteConfig.phone}</span>
                  </a>
                </div>

                {/* Related links cluster */}
                <RelatedServices province="phuket" currentServiceSlug="moving" />

              </div>

              {/* Sidebar Column */}
              <div className="lg:col-span-4 lg:sticky lg:top-28">
                <TableOfContents />
              </div>

            </div>

          </div>

        </div>
      </main>

    </div>
  );
}
