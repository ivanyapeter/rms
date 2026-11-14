declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    dataLayer?: any[];
  }
}

/**
 * Dispatches a conversion event to Google Ads / Google Tag Manager.
 * Safely executes if window.gtag is available, or logs in development.
 */
export function trackGoogleAdsConversion(
  conversionSendTo?: string,
  value?: number,
  currency = 'IDR'
): void {
  const sendTo = conversionSendTo || 'AW-CONVERSION_EVENT/BOOKING';

  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', 'conversion', {
      send_to: sendTo,
      value: value || 1.0,
      currency: currency,
    });
    console.info(`[Google Ads] Conversion event sent to: ${sendTo}`);
  } else {
    console.info(`[Google Ads Sim] Conversion recorded: ${sendTo} (value: ${value || 1.0} ${currency})`);
  }
}
