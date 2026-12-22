export function trackEvent(name, params = {}) {
  if (typeof window === "undefined") return;
  const analyticsWindow = /** @type {Window & { gtag?: (command: string, eventName: string, eventParams?: Record<string, unknown>) => void }} */ (window);
  if (typeof analyticsWindow.gtag === "function") {
    analyticsWindow.gtag("event", name, params);
  }
}
