import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Manrope } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SITE_URL } from "@/lib/site";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const siteUrl = SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MakhanaPhool — A Better Way to Snack | Premium Roasted Makhana",
    template: "%s · MakhanaPhool",
  },
  description:
    "Premium roasted makhana (fox nuts) in ten globally inspired flavours. Light, crunchy, plant-based snacking — shipped from small-batch roasteries to the US, UK, Canada, UAE, Australia and the EU.",
  keywords: [
    "makhana",
    "fox nuts",
    "flavoured makhana",
    "roasted lotus seeds",
    "healthy snacks",
    "premium snack brand",
    "plant based snacks",
  ],
  openGraph: {
    type: "website",
    siteName: "MakhanaPhool",
    title: "MakhanaPhool — A Better Way to Snack",
    description:
      "Premium roasted makhana, thoughtfully roasted and seasoned with globally inspired flavours.",
    images: [{ url: `${siteUrl}/images/hero-pouches.jpg`, width: 1392, height: 752, alt: "MakhanaPhool premium roasted makhana pouches" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MakhanaPhool — A Better Way to Snack",
    description: "Premium roasted makhana in ten globally inspired flavours.",
    images: [`${siteUrl}/images/hero-pouches.jpg`],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#14342a",
  width: "device-width",
  initialScale: 1,
};

const organisationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MakhanaPhool",
  url: siteUrl,
  logo: `${siteUrl}/images/hero-pouches.jpg`,
  description:
    "Premium roasted makhana (fox nuts) in globally inspired flavours, roasted in small batches.",
  sameAs: [],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "MakhanaPhool",
  url: siteUrl,
  potentialAction: {
    "@type": "SearchAction",
    target: `${siteUrl}/shop?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;

  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-xs focus:font-bold focus:tracking-widest focus:text-cream focus:uppercase"
        >
          Skip to content
        </a>
        <Providers>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </Providers>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([organisationSchema, websiteSchema]) }}
        />

        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`}
            </Script>
          </>
        )}

        {pixelId && (
          <Script id="meta-pixel" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${pixelId}');fbq('track', 'PageView');`}
          </Script>
        )}
      </body>
    </html>
  );
}
