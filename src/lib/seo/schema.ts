import { siteConfig } from "./site-config";
import { entityGraph } from "./entityGraph";
import { samutSakhonCoverage, thonburiCoverage } from "@/app/data/geoMatrix";
import { pricingPolicyData } from "@/data/pricingPolicy";

/**
 * Authoritative service-area list: provinces + every official district and
 * subdistrict covered by the ops atlas (40 Samut Sakhon + 57 Thonburi).
 * Kept derived from the coverage dataset so schema can never drift from pages.
 */
const coverageGroups = [...samutSakhonCoverage, ...thonburiCoverage];

export const COVERED_DISTRICTS: string[] = Array.from(
  new Set(coverageGroups.map((group) => group.districtThaiName))
);

export const COVERED_SUBDISTRICTS: string[] = Array.from(
  new Set(coverageGroups.flatMap((group) => group.subdistricts.map((sub) => sub.name)))
);

export const DEFAULT_AREA_SERVED: string[] = Array.from(
  new Set([...siteConfig.serviceAreas, ...COVERED_DISTRICTS, ...COVERED_SUBDISTRICTS])
);

/**
 * Utility to safely escape JSON-LD strings.
 * Mitigates XSS risks in dynamically injected schema.
 */
export function escapeJsonLd(str: string): string {
  if (!str) return str;
  return str.replace(/</g, "\\u003c").replace(/>/g, "\\u003e");
}

/**
 * Organization Schema for WMS TRANSPORT
 * Linked with stable @id to establish organization authority
 */
export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org" as const,
    "@type": "Organization" as const,
    "@id": `${siteConfig.productionUrl}/#organization`,
    name: siteConfig.businessName,
    alternateName: siteConfig.businessFullName,
    url: siteConfig.baseUrl,
    logo: `${siteConfig.baseUrl}${siteConfig.logoUrl}`,
    contactPoint: {
      "@type": "ContactPoint" as const,
      telephone: siteConfig.phoneFormatted,
      contactType: "customer service",
      areaServed: "TH",
      availableLanguage: ["Thai", "English"],
    },
    sameAs: siteConfig.socials,
  };
}

/**
 * MovingCompany / LocalBusiness Schema for WMS TRANSPORT
 */
export function buildMovingCompanySchema(areaServed: string[] = DEFAULT_AREA_SERVED) {
  const addressObj: Record<string, string> = {
    "@type": "PostalAddress",
    addressLocality: siteConfig.address.addressLocality,
    addressRegion: siteConfig.address.addressRegion,
    postalCode: siteConfig.address.postalCode,
    addressCountry: siteConfig.address.addressCountry,
  };
  const addr = siteConfig.address as { streetAddress?: string; addressLocality: string; addressRegion: string; postalCode: string; addressCountry: string };
  if (addr.streetAddress) {
    addressObj.streetAddress = addr.streetAddress;
  }

  return {
    "@context": "https://schema.org" as const,
    "@type": "MovingCompany" as const,
    "@id": `${siteConfig.productionUrl}/#moving-company`,
    name: siteConfig.businessName,
    image: `${siteConfig.baseUrl}${siteConfig.defaultOgImage}`,
    url: siteConfig.baseUrl,
    telephone: siteConfig.phoneFormatted,
    hasMap: siteConfig.googleMapsUrl,
    ...(siteConfig.priceRange ? { priceRange: siteConfig.priceRange } : {}),
    address: addressObj,
    geo: {
      "@type": "GeoCoordinates" as const,
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    areaServed: areaServed,
    hasOfferCatalog: {
      "@type": "OfferCatalog" as const,
      name: "บริการรถกระบะตู้ทึบรับจ้าง WMS TRANSPORT",
      itemListElement: siteConfig.primaryServices.map((service, idx) => ({
        "@type": "Offer" as const,
        position: idx + 1,
        itemOffered: {
          "@type": "Service" as const,
          name: service,
          provider: { "@id": `${siteConfig.productionUrl}/#moving-company` },
        },
      })),
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification" as const,
      dayOfWeek: [
        "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
      ],
      opens: "00:00",
      closes: "23:59",
    },
    sameAs: siteConfig.socials,
    description: siteConfig.defaultDescription,
    parentOrganization: {
      "@id": `${siteConfig.productionUrl}/#organization`,
    },
  };
}

/**
 * WebSite Schema for Search Action integration
 */
export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org" as const,
    "@type": "WebSite" as const,
    "@id": `${siteConfig.productionUrl}/#website`,
    url: `${siteConfig.baseUrl}/`,
    name: siteConfig.businessName,
    alternateName: ["WMS Transport", "wms-transport.com"],
    publisher: {
      "@id": `${siteConfig.productionUrl}/#organization`,
    },
  };
}

/**
 * Service Schema for specific transport & moving services
 */
export function buildServiceSchema(
  name: string,
  description: string,
  path: string,
  serviceType: string = "Transportation"
) {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return {
    "@context": "https://schema.org" as const,
    "@type": "Service" as const,
    "@id": `${siteConfig.productionUrl}${cleanPath}#service`,
    name,
    description,
    provider: {
      "@id": `${siteConfig.productionUrl}/#moving-company`,
    },
    serviceType,
    areaServed: siteConfig.serviceAreas,
    url: `${siteConfig.baseUrl}${cleanPath}`,
  };
}

/**
 * Route Service Schema for inter-provincial transport
 * Omit calculated price from offers to comply with pricing accuracy policies.
 */
export function buildRouteServiceSchema(
  fromName: string,
  toName: string,
  fromSlug: string,
  toSlug: string
) {
  return {
    "@context": "https://schema.org" as const,
    "@type": "Service" as const,
    "@id": `${siteConfig.productionUrl}/route/${fromSlug}/${toSlug}#service`,
    name: `บริการรถรับจ้างขนของจาก ${fromName} ไป ${toName}`,
    description: `บริการรถกระบะตู้ทึบรับจ้าง ย้ายบ้าน ขนส่งมอเตอร์ไซค์ และสินค้าจาก ${fromName} ไปยัง ${toName}`,
    provider: {
      "@id": `${siteConfig.productionUrl}/#moving-company`,
    },
    serviceType: "Long Distance Transport",
    areaServed: [
      {
        "@type": "AdministrativeArea" as const,
        name: fromName,
      },
      {
        "@type": "AdministrativeArea" as const,
        name: toName,
      },
    ],
  };
}

/**
 * FAQ Schema for visible frequently asked questions
 */
export function buildFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org" as const,
    "@type": "FAQPage" as const,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question" as const,
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer" as const,
        text: faq.answer.replace(/\*\*/g, "").replace(/\*/g, "").trim(),
      },
    })),
  };
}

/**
 * Breadcrumb Schema generator ensuring absolute HTTPS URLs and correct positions
 */
export function buildBreadcrumbSchema(
  items: { name: string; item?: string; href?: string }[],
  baseUrl: string = siteConfig.baseUrl
) {
  const firstPath = items[0]?.item || items[0]?.href;
  const normalized = (firstPath === "/" || items[0]?.name === "หน้าแรก")
    ? items
    : [{ name: "หน้าแรก", item: "/" }, ...items];

  return {
    "@context": "https://schema.org" as const,
    "@type": "BreadcrumbList" as const,
    itemListElement: normalized.map((item, index) => {
      const path = item.item || item.href || "/";
      const fullUrl = path.startsWith("http")
        ? path
        : `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`;

      return {
        "@type": "ListItem" as const,
        position: index + 1,
        name: item.name,
        item: fullUrl,
      };
    }),
  };
}

/**
 * Pillar Service + OfferCatalog schema pulling prices strictly from pricingPolicyData (Single Source of Truth)
 */
export function buildPillarServiceOfferSchema(
  serviceType: "moving" | "motorcycle" | "freight",
  options: {
    name: string;
    description: string;
    path: string;
    catalogName: string;
    schemaServiceType: string;
  }
) {
  const cleanPath = options.path.startsWith("/") ? options.path : `/${options.path}`;
  const policy = pricingPolicyData.find((p) => p.serviceType === serviceType);
  const canonicalUrl = `${siteConfig.productionUrl}${cleanPath}`;

  return {
    "@context": "https://schema.org" as const,
    "@type": "Service" as const,
    "@id": `${canonicalUrl}#service`,
    name: options.name,
    description: options.description,
    url: canonicalUrl,
    serviceType: options.schemaServiceType,
    provider: {
      "@id": entityGraph.movingCompany,
    },
    areaServed: siteConfig.serviceAreas,
    ...(policy
      ? {
          offers: {
            "@type": "Offer" as const,
            url: canonicalUrl,
            priceCurrency: "THB",
            priceSpecification: {
              "@type": "PriceSpecification" as const,
              priceCurrency: "THB",
              minPrice: policy.startingPrice,
              description: policy.scenario,
            },
            availability: "https://schema.org/InStock",
          },
          hasOfferCatalog: {
            "@type": "OfferCatalog" as const,
            name: options.catalogName,
            itemListElement: policy.includedItems.map((item, idx) => ({
              "@type": "Offer" as const,
              position: idx + 1,
              itemOffered: {
                "@type": "Service" as const,
                name: item,
              },
            })),
          },
        }
      : {}),
  };
}

/**
 * HowTo Schema matching visible step-by-step preparation/booking checklists
 */
export function buildHowToSchema(options: {
  name: string;
  description: string;
  path: string;
  steps: { title: string; desc: string }[];
}) {
  const cleanPath = options.path.startsWith("/") ? options.path : `/${options.path}`;
  return {
    "@context": "https://schema.org" as const,
    "@type": "HowTo" as const,
    "@id": `${siteConfig.productionUrl}${cleanPath}#howto`,
    name: options.name,
    description: options.description,
    step: options.steps.map((s, idx) => ({
      "@type": "HowToStep" as const,
      position: idx + 1,
      name: s.title,
      text: s.desc,
    })),
  };
}

/**
 * WebPage Schema with SpeakableSpecification targeting canonical H1 + AEO Direct Answer container
 */
export function buildSpeakableWebPageSchema(options: {
  name: string;
  description: string;
  path: string;
  cssSelectors: string[];
}) {
  const cleanPath = options.path.startsWith("/") ? options.path : `/${options.path}`;
  const canonicalUrl = `${siteConfig.productionUrl}${cleanPath === "/" ? "" : cleanPath}`;
  return {
    "@context": "https://schema.org" as const,
    "@type": "WebPage" as const,
    "@id": entityGraph.webpage(cleanPath),
    url: canonicalUrl,
    name: options.name,
    description: options.description,
    isPartOf: { "@id": entityGraph.website },
    about: { "@id": entityGraph.movingCompany },
    speakable: {
      "@type": "SpeakableSpecification" as const,
      cssSelector: options.cssSelectors,
    },
  };
}
