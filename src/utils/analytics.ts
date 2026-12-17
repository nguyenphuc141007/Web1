import { siteConfig } from "../config/siteConfig";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let initialized = false;

export function initAnalytics(): void {
  if (typeof window === "undefined" || initialized) return;
  const measurementId = siteConfig.gaMeasurementId.trim();
  if (!measurementId) return;

  initialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };

  window.gtag("js", new Date());
  window.gtag("config", measurementId);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
}

export type AnalyticsEventName =
  | "open_30_day_menu"
  | "view_recipe"
  | "calculate_budget"
  | "submit_workshop_registration"
  | "switch_nutrition_tab"
  | "toggle_favorite"
  | "customize_meal"
  | "open_shopping_list"
  | "submit_feedback"
  | "open_guide_video";

export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params ?? {});
  }
}
