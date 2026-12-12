/**
 * Helper de analítica (GA4 + Meta Pixel) respetando consentimiento Ley 1581.
 * Todos los eventos de e-commerce envían currency: "COP".
 */

export type AnalyticsEventName =
  | "view_item_list"
  | "filter_catalog"
  | "search"
  | "view_item"
  | "open_size_guide"
  | "click_whatsapp_assist"
  | "notify_back_in_stock"
  | "add_to_cart"
  | "remove_from_cart"
  | "select_gift_option"
  | "begin_checkout"
  | "add_shipping_info"
  | "add_payment_info"
  | "purchase";

export const CONSENT_STORAGE_KEY = "ab_analytics_consent_v1";

export function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(CONSENT_STORAGE_KEY) === "granted";
  } catch {
    return false;
  }
}

export function setAnalyticsConsent(granted: boolean): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      CONSENT_STORAGE_KEY,
      granted ? "granted" : "denied"
    );
  } catch {
    // Ignorar errores de almacenamiento privado
  }
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName: AnalyticsEventName,
  params: Record<string, unknown> = {}
): void {
  if (typeof window === "undefined" || !hasAnalyticsConsent()) return;

  const payload = {
    currency: "COP",
    ...params,
  };

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, payload);
  }

  if (typeof window.fbq === "function") {
    const metaEventMap: Partial<Record<AnalyticsEventName, string>> = {
      view_item: "ViewContent",
      add_to_cart: "AddToCart",
      begin_checkout: "InitiateCheckout",
      purchase: "Purchase",
      search: "Search",
    };
    const standardName = metaEventMap[eventName];
    if (standardName) {
      window.fbq("track", standardName, payload);
    } else {
      window.fbq("trackCustom", eventName, payload);
    }
  }
}
