export const GA_ID = process.env.NEXT_PUBLIC_GA_ID?.trim() || "";

type AnalyticsParamValue = string | number | boolean | undefined;
export type AnalyticsEventParams = Record<string, AnalyticsParamValue>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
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

  window.gtag("event", eventName, params);
}
