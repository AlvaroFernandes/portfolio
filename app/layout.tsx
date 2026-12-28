import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import { ActiveSectionContextProvider } from "@/context/ActiveSectionContext";
import { Toaster } from "react-hot-toast";
import Footer from "@/components/Footer";
import ThemeSwitch from "@/components/ThemeSwitch";
import ThemeContexProvider from "@/context/ThemeContext";
import MotionProvider from "@/components/MotionProvider";
import Analytics from "@/components/Analytics";

const inter = Inter({
  subsets: ["latin"],
});

const siteUrl = "https://alvarofernandes.com";
const title = "Alvaro Augusto Fernandes | Full Stack Developer";
const description =
  "Full stack developer in Sydney building and running production software with React, TypeScript and Node.js. Projects, experience and contact.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Alvaro Augusto Fernandes",
    title,
    description,
    locale: "en_AU",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
};

// Structured data so search engines know who the site is about.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Alvaro Augusto Fernandes",
  jobTitle: "Full Stack Developer",
  url: siteUrl,
  image: `${siteUrl}/alvaro.webp`,
  address: { "@type": "PostalAddress", addressLocality: "Sydney", addressCountry: "AU" },
  sameAs: [
    "https://www.linkedin.com/in/alvaroafernandes/",
    "https://github.com/AlvaroFernandes",
  ],
  knowsAbout: ["React", "TypeScript", "Node.js", "Next.js", "PostgreSQL", "Supabase"],
};

// Runs before the page paints, so dark-mode visitors never see a light flash.
const themeScript = `(function(){try{var t=localStorage.getItem("Theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="motion-safe:!scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body
        className={`${inter.className} dark:bg-gray-950 bg-white text-gray-950 dark:text-gray-50/90 relative pt-28 sm:pt-36`}
      >
        {/* The blur spreads far past the circle; clip it so phones can't scroll sideways. */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="bg-gray-900 dark:bg-gray-100 absolute top-[-6rem] right-[11rem] h-[11.25rem] w-[11.25rem] rounded-full blur-[10rem] sm:w-[68.75rem]" />
        </div>
        {/* <div className="bg-gray-950  dark:bg-gray-300 absolute -z-10 top-[-1rem] left-[25rem] sm:-left-[15rem]  h-[11.25rem] w-[11.25rem] rounded-full blur-[10rem] sm:w-[68.75rem] md:left-[-33rem] lg:left-[-28rem] xl:left-[-15rem] 2xl:left-[-5rem]" /> */}
        <MotionProvider>
        <ThemeContexProvider>
          <ActiveSectionContextProvider>
            <Header />
            {children}
            <Toaster position="bottom-left" />
            <Footer />
          </ActiveSectionContextProvider>
          <ThemeSwitch />
        </ThemeContexProvider>
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
