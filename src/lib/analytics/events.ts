export type AnalyticsEventName =
  | "view_landing"
  | "click_whatsapp_hero"
  | "click_whatsapp_sticky"
  | "click_whatsapp_floating"
  | "call_click_floating"
  | "view_rates"
  | "select_service"
  | "select_vehicle"
  | "start_quote"
  | "submit_quote"
  | "lead_success"
  | "call_click"
  | "faq_open";

export function trackEvent(eventName: AnalyticsEventName, payload?: Record<string, unknown>) {
  if (typeof window !== "undefined") {
    // Console output for development analytics tracking
    if (process.env.NODE_ENV === "development") {
      console.log(`[Analytics Track]: ${eventName}`, payload);
    }
    
    // GTAG / Google Analytics 4 integration if available
    if (typeof (window as unknown as { gtag?: Function }).gtag === "function") {
      (window as unknown as { gtag: Function }).gtag("event", eventName, payload);
    }
  }
}
