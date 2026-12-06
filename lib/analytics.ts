export const ANALYTICS_CONSENT_KEY = "sillage-consent";

export function gtag(...args: unknown[]) {
  const browser = window as Window & {
    dataLayer?: unknown[];
    gtag?: (...command: unknown[]) => void;
  };

  if (typeof browser.gtag === "function") {
    browser.gtag(...args);
    return;
  }

  // The Google tag reads queued commands as arguments objects.
  // eslint-disable-next-line prefer-rest-params
  (browser.dataLayer ??= []).push(arguments);
}

export function trackEnquiryLead() {
  try {
    if (window.localStorage.getItem(ANALYTICS_CONSENT_KEY) === "granted") {
      gtag("event", "generate_lead");
    }
  } catch {
    // Analytics must not affect the result shown to the visitor.
  }
}
