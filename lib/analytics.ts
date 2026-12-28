// Umami (cookie-free analytics). The script loads only when
// NEXT_PUBLIC_UMAMI_WEBSITE_ID is set at build time; see components/Analytics.tsx.
// Links are tracked with data-umami-event attributes; this is for events in code.

type Umami = { track: (event: string, data?: Record<string, string>) => void };

export function trackEvent(event: string, data?: Record<string, string>) {
  (window as unknown as { umami?: Umami }).umami?.track(event, data);
}
