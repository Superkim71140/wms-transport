"use client";

import { useEffect } from "react";
import Script from "next/script";
import { GA_ID, trackEvent } from "@/lib/analytics";

/**
 * CWV-safe Google Analytics 4 loader and delegated CRO click tracker.
 * Loads gtag.js (afterInteractive) only when NEXT_PUBLIC_GA_ID is configured,
 * and tracks phone (tel:) and LINE (line.me / lin.ee) link clicks.
 */
export default function GoogleAnalytics() {
  useEffect(() => {
    if (!GA_ID) return;

    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href") || "";
      const page_path = window.location.pathname;
      const location_label =
        anchor.getAttribute("data-location") ||
        anchor.getAttribute("aria-label") ||
        anchor.textContent?.trim().slice(0, 60) ||
        "unknown";

      if (href.startsWith("tel:")) {
        trackEvent("phone_click", { page_path, location_label });
        return;
      }

      if (href.includes("line.me") || href.includes("lin.ee")) {
        trackEvent("line_click", { page_path, location_label });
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
