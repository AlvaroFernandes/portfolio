import Script from "next/script";

const websiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;

// Cookie-free Umami analytics. data-domains limits counting to the real site,
// so local previews and CI test runs never show up in the stats.
export default function Analytics() {
  if (!websiteId) return null;
  return (
    <Script
      src="https://cloud.umami.is/script.js"
      data-website-id={websiteId}
      data-domains="alvarofernandes.com"
      strategy="afterInteractive"
    />
  );
}
