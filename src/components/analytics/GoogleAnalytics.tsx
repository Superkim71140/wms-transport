"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import {
  GA_ID,
  resolveCtaLocation,
  resolveServiceCategory,
  trackConversion,
  trackEvent,
} from "@/lib/analytics";

/**
 * CWV-safe Google Analytics 4 loader and delegated CRO conversion tracker.
 * - Loads gtag.js (afterInteractive) ONLY when NEXT_PUBLIC_GA_ID is configured.
 * - Tracks SPA route transitions without duplicating the initial pageview.
 * - Captures all primary LINE, Phone, and Facebook CTA clicks across every page
 *   with page_template, service_category, cta_location, and area_slug.
 * - Never fires duplicate Google Ads conversion labels.
 */
export default function GoogleAnalytics() {
  const pathname = usePathname();
  const isFirstRender = useRef(true);

  // SPA navigation page_view (skips initial mount to avoid double-counting gtag config)
  useEffect(() => {
    if (!GA_ID) return;
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    trackEvent("page_view", {
      page_path: pathname,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [pathname]);

  useEffect(() => {
    if (!GA_ID) return;

    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest("a");
      if (!anchor) return;

      const href = (anchor.getAttribute("href") || "").trim().toLowerCase();
      if (!href) return;

      const currentPath = window.location.pathname;
      const context = {
        cta_location: resolveCtaLocation(anchor),
        service_category: resolveServiceCategory(currentPath, anchor),
      };

      if (href.includes("line.me") || href.includes("lin.ee")) {
        trackConversion("click_line_cta", context);
        return;
      }

      if (href.startsWith("tel:")) {
        trackConversion("click_phone_cta", context);
        return;
      }

      if (href.includes("facebook.com") || href.includes("fb.me") || href.includes("m.me")) {
        trackConversion("click_facebook_cta", context);
      }
    };

    document.addEventListener("click", handleClick, {
      capture: true,
      passive: true,
    });

    return () => {
      document.removeEventListener("click", handleClick, { capture: true });
    };
  }, []);

  if (!GA_ID) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_ID}', {
            page_path: window.location.pathname,
          });
        `}
      </Script>
    </>
  );
}
