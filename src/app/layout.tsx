import type { Metadata } from "next";
import localFont from "next/font/local";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import JsonLd from "@/components/JsonLd";
import PageLoader from "@/components/PageLoader";
import NavLoader from "@/components/NavLoader";
import { site, locationsContact } from "@/data/site";

const batangas = localFont({
  src: "../fonts/batangas-bold.otf",
  variable: "--font-script",
  weight: "700",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Symphony Bali Spa | Balinese Spa & Massage",
    template: "%s | Symphony Bali Spa",
  },
  description: site.description,
  openGraph: {
    title: "Symphony Bali Spa | Balinese Spa & Massage",
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Symphony Bali Spa | Balinese Spa & Massage",
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const organizationLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    sameAs: [site.social.instagram, site.social.facebook],
    department: Object.values(locationsContact).map((loc) => ({
      "@type": "DaySpa",
      name: `${site.name} — ${loc.name}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: loc.addressLines.join(", "),
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
      telephone: loc.phoneDisplay,
      email: loc.email,
    })),
  };

  return (
    <html
      lang="en"
      className={`${batangas.variable} ${cormorant.variable} ${jost.variable}`}
      suppressHydrationWarning
    >
      <head>
        <noscript>
          <style>{`#page-loader{display:none}`}</style>
        </noscript>
        {/* Google Tag Manager */}
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-5D7ZX27B"
        />
        {/* Google tag (gtag.js) */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-MPPR4KVC9E"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
window.dataLayer.push({"gtm.start": new Date().getTime(), event: "gtm.js"});
function gtag(){dataLayer.push(arguments);}
gtag("js", new Date());
gtag("config", "G-MPPR4KVC9E");`,
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-ivory text-ink antialiased">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5D7ZX27B"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <PageLoader />
        <NavLoader />
        <JsonLd data={organizationLd} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
