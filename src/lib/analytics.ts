export const GA_ID = process.env.NEXT_PUBLIC_GA_ID?.trim() || "";

type AnalyticsParamValue = string | number | boolean | undefined;
export type AnalyticsEventParams = Record<string, AnalyticsParamValue>;

export type ConversionEventName =
  | "click_line_cta"
  | "click_phone_cta"
  | "click_facebook_cta"
  | "submit_quotation_form";

export type ServiceCategory = "moving" | "motorcycle" | "freight" | "general";

export interface ConversionContext {
  page_template: string;
  service_category: ServiceCategory;
  cta_location: string;
  area_slug: string;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const DEDUP_WINDOW_MS = 800;
let lastConversionKey = "";
let lastConversionTime = 0;

/** Derive normalized page_template and area_slug from pathname (PII-free). */
export function derivePathContext(pathname: string): Pick<ConversionContext, "page_template" | "area_slug" | "service_category"> {
  const clean = (pathname || "/").replace(/\/+$/, "") || "/";
  const segments = clean.split("/").filter(Boolean);

  let page_template = "other";
  let area_slug = "none";

  if (clean === "/") {
    page_template = "home";
  } else if (segments[0] === "pricing") {
    page_template = "pricing";
  } else if (segments[0] === "areas") {
    if (segments.length === 1) {
      page_template = "areas_directory";
    } else if (segments.length === 2) {
      page_template = "area_zone";
      area_slug = segments[1];
    } else {
      page_template = "area_point";
      area_slug = segments.slice(1).join("/");
    }
  } else if (segments[0] === "service") {
    page_template = segments.length >= 3 ? "service_detail" : "service_province";
    area_slug = segments[1] || "none";
  } else if (segments[0] === "route") {
    page_template = "route";
    area_slug = segments.length >= 3 ? `${segments[1]}-to-${segments[2]}` : segments[1] || "none";
  } else if (segments[0] === "portfolio") {
    page_template = "portfolio";
  } else if (segments[0] === "blog") {
    page_template = "blog";
  } else if (segments[0] === "guides") {
    page_template = "guide";
  } else if (segments[0] === "compare") {
    page_template = "compare";
  }

  let service_category: ServiceCategory = "general";
  const lower = clean.toLowerCase();
  if (lower.includes("motorcycle")) {
    service_category = "motorcycle";
  } else if (lower.includes("freight") || lower.includes("factory")) {
    service_category = "freight";
  } else if (lower.includes("moving")) {
    service_category = "moving";
  }

  return { page_template, area_slug, service_category };
}

/** Resolve semantic cta_location from explicit data attribute or DOM landmark. */
export function resolveCtaLocation(anchor: Element): string {
  const explicit =
    anchor.getAttribute("data-cta-location") ||
    anchor.getAttribute("data-location") ||
    anchor.closest("[data-cta-location]")?.getAttribute("data-cta-location");
  if (explicit) return explicit;

  if (anchor.closest("nav")) return "navbar";
  if (anchor.closest("footer")) return "footer";
  if (anchor.closest("aside")) return "mobile_bottom_bar";

  const section = anchor.closest("section[id], div[id]");
  const sectionId = section?.getAttribute("id");
  if (sectionId) return sectionId.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 40);

  return "content";
}

/** Infer service_category from explicit attribute, pathname, or CTA context. */
export function resolveServiceCategory(
  pathname: string,
  anchor?: Element | null
): ServiceCategory {
  const explicit =
    anchor?.getAttribute("data-service-category") ||
    anchor?.closest("[data-service-category]")?.getAttribute("data-service-category");
  if (explicit === "moving" || explicit === "motorcycle" || explicit === "freight" || explicit === "general") {
    return explicit;
  }

  const fromPath = derivePathContext(pathname).service_category;
  if (fromPath !== "general") return fromPath;

  const hint = `${anchor?.getAttribute("aria-label") || ""} ${anchor?.textContent || ""}`.toLowerCase();
  if (hint.includes("มอเตอร์ไซค์") || hint.includes("motorcycle") || hint.includes("บิ๊กไบค์")) {
    return "motorcycle";
  }
  if (hint.includes("โรงงาน") || hint.includes("สินค้า") || hint.includes("freight")) {
    return "freight";
  }
  if (hint.includes("ย้ายบ้าน") || hint.includes("ย้ายคอนโด") || hint.includes("ย้ายหอ") || hint.includes("moving")) {
    return "moving";
  }

  return "general";
}

/**
 * Safely send a custom GA4 event via window.gtag.
 * Gracefully no-ops when NEXT_PUBLIC_GA_ID is unset or gtag is not yet loaded.
 */
export function trackEvent(
  eventName: string,
  params?: AnalyticsEventParams
): void {
  if (!GA_ID || typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  const cleanParams: Record<string, string | number | boolean> = {};
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      if (v !== undefined) cleanParams[k] = v;
    }
  }

  window.gtag("event", eventName, cleanParams);
}

/**
 * Fire a deduplicated, PII-free GA4 lead conversion event with full page/CTA context.
 * Does NOT fire direct Google Ads `conversion` labels (prevents double-counting with GA4 Key Events).
 */
export function trackConversion(
  eventName: ConversionEventName,
  overrides?: Partial<ConversionContext>
): void {
  if (!GA_ID || typeof window === "undefined") return;

  const pathname = window.location.pathname;
  const base = derivePathContext(pathname);
  const payload: ConversionContext = {
    page_template: overrides?.page_template ?? base.page_template,
    service_category: overrides?.service_category ?? base.service_category,
    cta_location: overrides?.cta_location ?? "content",
    area_slug: overrides?.area_slug ?? base.area_slug,
  };

  const dedupKey = `${eventName}:${payload.cta_location}:${pathname}`;
  const now = Date.now();
  if (dedupKey === lastConversionKey && now - lastConversionTime < DEDUP_WINDOW_MS) {
    return;
  }
  lastConversionKey = dedupKey;
  lastConversionTime = now;

  trackEvent(eventName, { ...payload, page_path: pathname });
}
