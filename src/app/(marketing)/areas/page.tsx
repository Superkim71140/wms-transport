import type { Metadata } from "next";
import { siteConfig } from "@/lib/seo/site-config";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { escapeJsonLd } from "@/lib/seo/schema";
import { entityGraph } from "@/lib/seo/entityGraph";
import { getPublishedLocalPoints } from "@/data/areaZonesData";
import AreasDirectoryView from "@/components/service-area/AreasDirectoryView";

export const metadata: Metadata = buildPageMetadata({
  title: "พื้นที่บริการรถรับจ้าง WMS Transport | สมุทรสาคร กรุงเทพฯ และทั่วประเทศ",
  description: "ตรวจสอบพื้นที่บริการรถรับจ้าง WMS Transport สำหรับย้ายบ้าน ขนส่งมอเตอร์ไซค์ และขนส่งสินค้า จากสมุทรสาคร กรุงเทพฯ และปริมณฑล ไปยังปลายทางทั่วประเทศ",
  canonicalPath: "/areas",
});

export default function AreasPage() {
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
        name: "พื้นที่บริการ",
        item: `${siteConfig.baseUrl}/areas`,
      },
    ],
  };

  const collectionPageSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": entityGraph.webpage("/areas"),
    url: `${siteConfig.productionUrl}/areas`,
    name: "พื้นที่บริการรถรับจ้าง WMS Transport",
    description: "สารบัญพื้นที่บริการรถรับจ้าง 7 โซนยุทธศาสตร์ และจังหวัดครอบคลุมทั่วประเทศ",
    isPartOf: {
      "@id": entityGraph.website,
    },
    about: {
      "@id": entityGraph.movingCompany,
    },
    mainEntity: {
      "@type": "ItemList",
      name: "7 โซนบริการยุทธศาสตร์ WMS Transport",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "โซน 1: มหาชัย – เมืองสมุทรสาคร",
          url: `${siteConfig.baseUrl}/areas/maha-chai`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "โซน 2: กระทุ่มแบน – อ้อมน้อย",
          url: `${siteConfig.baseUrl}/areas/krathumbaen-omnoi`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "โซน 3: พระราม 2 – บางกระดี่",
          url: `${siteConfig.baseUrl}/areas/rama2-bangkradi`,
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "โซน 4: บางบอน – เอกชัย",
          url: `${siteConfig.baseUrl}/areas/bangbon-ekachai`,
        },
        {
          "@type": "ListItem",
          position: 5,
          name: "โซน 5: หนองแขม – เพชรเกษม 81",
          url: `${siteConfig.baseUrl}/areas/nongkhaem-phetkasem81`,
        },
        {
          "@type": "ListItem",
          position: 6,
          name: "โซน 6: บางแค – เพชรเกษม",
          url: `${siteConfig.baseUrl}/areas/bang-khae`,
        },
        {
          "@type": "ListItem",
          position: 7,
          name: "โซน 7: พุทธมณฑลสาย 1–4 – ศาลายา",
          url: `${siteConfig.baseUrl}/areas/phutthamonthon-sai-1-4`,
        },
      ],
    },
  };

  const publishedPoints = getPublishedLocalPoints().map((p) => ({
    pointId: p.pointId,
    zoneSlug: p.zoneSlug,
    slug: p.slug,
    thaiName: p.thaiName,
    disambiguation: p.disambiguation,
    preferredUrl: p.preferredUrl,
    primaryKeyword: p.primaryKeyword,
  }));

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 font-sans">
      {/* Schema Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: escapeJsonLd(JSON.stringify(breadcrumbSchema)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: escapeJsonLd(JSON.stringify(collectionPageSchema)) }}
      />

      <main className="flex-1">
        <AreasDirectoryView initialPoints={publishedPoints} />
      </main>
    </div>
  );
}
