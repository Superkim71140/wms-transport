import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowRight, Phone, ShieldCheck, FileCheck, Layers } from "lucide-react";
import { siteConfig } from "@/lib/seo/site-config";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { escapeJsonLd } from "@/lib/seo/schema";
import { entityGraph } from "@/lib/seo/entityGraph";
import { PillarUpwardLinks } from "@/components/service-area/ServiceAreaRelatedServices";
import { posts } from "../posts";

// Re-export posts to support any backwards-compatibility import
export { posts };

export async function generateStaticParams() {
  return Object.keys(posts).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug);
  const post = posts[slug] || posts[decoded];
  if (!post) {
    return {
      title: "ไม่พบหน้าบทความ | WMS TRANSPORT",
      robots: { index: false, follow: false },
    };
  }

  if (post.isDraft) {
    return {
      title: `${post.title} (แบบร่าง) | WMS TRANSPORT`,
      robots: { index: false, follow: false },
    };
  }

  return buildPageMetadata({
    title: `${post.title} | WMS TRANSPORT`,
    description: post.description,
    canonicalPath: `/blog/${slug}`,
    ogImage: post.image,
    ogImageAlt: post.title,
    ogType: "article",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug);
  const post = posts[slug] || posts[decoded];

  if (!post) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "image": post.image.startsWith("http") ? post.image : `${siteConfig.baseUrl}${post.image}`,
    "datePublished": post.dateISO,
    "dateModified": post.dateISO,
    "author": {
      "@type": "Organization",
      "@id": entityGraph.organization,
      "name": siteConfig.businessName,
    },
    "publisher": {
      "@type": "Organization",
      "@id": entityGraph.organization,
      "name": siteConfig.businessName,
      "logo": {
        "@type": "ImageObject",
        "url": entityGraph.logo,
      },
    },
    "description": post.description,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${siteConfig.productionUrl}/blog/${slug}`,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "หน้าหลัก",
        item: siteConfig.baseUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "บทความและสาระน่ารู้",
        item: `${siteConfig.baseUrl}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${siteConfig.baseUrl}/blog/${slug}`,
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-white overflow-x-hidden font-sans text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: escapeJsonLd(JSON.stringify(articleSchema)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: escapeJsonLd(JSON.stringify(breadcrumbSchema)) }}
      />
      <main className="grow pt-12 pb-20 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          {/* Back button */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-500 hover:text-blue-600 mb-6 transition-colors"
          >
            <span>← กลับไปยังหน้าบทความทั้งหมด</span>
          </Link>

          <article>
            <header className="mb-8">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="text-xs text-blue-700 font-bold bg-blue-50 px-3 py-1 rounded-md border border-blue-200">
                  เผยแพร่เมื่อ {post.date}
                </span>
                {post.isDraft && (
                  <span className="text-xs text-amber-700 font-bold bg-amber-50 px-3 py-1 rounded-md border border-amber-200">
                    แบบร่าง (Draft)
                  </span>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-navy leading-tight mb-4 tracking-tight">
                {post.title}
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-slate-600 font-medium leading-relaxed">
                {post.description}
              </p>
            </header>

            {/* Featured Article Image */}
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden mb-8 border border-slate-200/90 shadow-xs bg-slate-100">
              <Image
                src={post.image}
                alt={post.title}
                fill
                sizes="(max-width: 768px) 100vw, 850px"
                className="object-cover"
                priority
              />
            </div>

            {/* 1. Direct Answer Callout Panel (SEO E-E-A-T) */}
            {post.directAnswer && (
              <div className="mb-8 p-5 sm:p-6 bg-blue-50/70 rounded-2xl border border-blue-200 shadow-2xs">
                <div className="flex items-center gap-2 mb-2">
                  <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0" />
                  <span className="text-xs font-bold text-blue-800 uppercase tracking-wider">
                    คำตอบสรุปตรงประเด็น (Direct Answer)
                  </span>
                </div>
                <p className="text-sm sm:text-base text-slate-800 font-medium leading-relaxed">
                  {post.directAnswer}
                </p>
              </div>
            )}

            {/* 2. Structured Article Sections */}
            {post.sections && post.sections.length > 0 ? (
              <div className="space-y-8 text-slate-700 text-base md:text-lg leading-relaxed font-normal">
                {post.sections.map((section, idx) => (
                  <section key={idx} className="space-y-3">
                    <h2 className="text-xl sm:text-2xl font-bold text-navy tracking-tight border-b border-slate-100 pb-2">
                      {section.title}
                    </h2>
                    <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-normal">
                      {section.content}
                    </p>
                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="list-disc list-inside space-y-2 pl-2 text-slate-700 text-xs sm:text-sm sm:leading-relaxed">
                        {section.bullets.map((b, bIdx) => (
                          <li key={bIdx} className="leading-normal">
                            <span className="font-normal text-slate-700">{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>
            ) : (
              /* Fallback for legacy posts */
              <div className="text-slate-700 text-base md:text-lg leading-relaxed space-y-6 font-normal whitespace-pre-line">
                {post.content}
              </div>
            )}

            {/* 3. Useful Checklist Panel (If provided) */}
            {post.checklist && post.checklist.length > 0 && (
              <div className="mt-10 p-5 sm:p-7 bg-slate-50 border border-slate-200 rounded-2xl shadow-xs">
                <div className="flex items-center gap-2.5 mb-4">
                  <FileCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                  <h3 className="text-base sm:text-lg font-bold text-navy">
                    เช็กลิสต์สำคัญสำหรับคุณ (Action Checklist)
                  </h3>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {post.checklist.map((item, cIdx) => (
                    <li key={cIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 bg-white p-3 rounded-xl border border-slate-200/80 shadow-2xs">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* 4. Contextual Internal Links Section */}
            {post.relatedLinks && post.relatedLinks.length > 0 && (
              <div className="mt-12 pt-8 border-t border-slate-200">
                <div className="flex items-center gap-2 mb-4">
                  <Layers className="w-4 h-4 text-blue-600 shrink-0" />
                  <h3 className="text-base sm:text-lg font-bold text-navy">
                    ลิงก์บริการและข้อมูลพื้นที่ที่เกี่ยวข้อง
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {post.relatedLinks.map((link, lIdx) => (
                    <Link
                      key={lIdx}
                      href={link.href}
                      className="p-4 rounded-xl border border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50/30 transition-all flex flex-col justify-between group no-underline shadow-2xs"
                    >
                      <div>
                        {link.badge && (
                          <span className="text-[10px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-md inline-block mb-2">
                            {link.badge}
                          </span>
                        )}
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-1">
                          {link.title}
                        </h4>
                        {link.description && (
                          <p className="text-[11px] sm:text-xs text-slate-500 line-clamp-2 leading-relaxed">
                            {link.description}
                          </p>
                        )}
                      </div>
                      <div className="mt-3 flex items-center gap-1 text-[11px] font-bold text-blue-600">
                        <span>อ่านข้อมูลบริการเพิ่มเติม</span>
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* 4.5 Upward Pillar Links (Reverse Hub-and-Spoke) */}
            <div className="mt-10">
              <PillarUpwardLinks
                seedIndex={slug.length}
                context={
                  slug.includes("motorcycle") || slug.includes("bigbike")
                    ? "motorcycle"
                    : slug.includes("factory") || slug.includes("freight") || slug.includes("cbm")
                      ? "industrial"
                      : "residential"
                }
                heading="บริการรถรับจ้างและตารางราคาที่เกี่ยวข้อง"
              />
            </div>

            {/* 5. Inline Conversion CTA */}
            <div className="mt-10 bg-navy border border-blue-950 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-white shadow-md">
              <div>
                <p className="text-white font-extrabold text-lg sm:text-xl mb-1">
                  ต้องการจ้างรถรับจ้างขนของ หรือปรึกษาประเมินราคา?
                </p>
                <p className="text-slate-300 text-xs sm:text-sm">
                  ทีมงาน WMS TRANSPORT พร้อมดูแล 24 ชม. แจ้งราคาสุทธิและเงื่อนไขครบถ้วนก่อนเริ่มงาน
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0 flex-wrap sm:flex-nowrap">
                <a
                  href={siteConfig.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whitespace-nowrap flex items-center gap-2 bg-[#06C755] hover:bg-[#05B34F] text-white font-bold px-5 py-3 rounded-xl shadow-xs transition-colors text-sm"
                >
                  <Image
                    src="/images/LINE_icon.webp"
                    alt="LINE"
                    width={18}
                    height={18}
                    className="h-4.5 w-4.5 object-contain shrink-0"
                  />
                  <span>ประเมินราคาทาง LINE</span>
                </a>
                <a
                  href={siteConfig.phoneHref}
                  className="whitespace-nowrap flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold px-5 py-3 rounded-xl transition-colors text-sm"
                >
                  <Phone className="w-4 h-4 text-sky-400" />
                  <span>{siteConfig.phone}</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </main>
    </div>
  );
}
