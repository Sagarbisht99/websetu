import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingActions from "@/components/layout/FloatingActions";
import Chatbot from "@/components/layout/Chatbot";
import LeadPopup from "@/components/layout/LeadPopup";
import OfferPopup from "@/components/layout/OfferPopup";
import CookieConsent from "@/components/layout/CookieConsent";
import PageEffects from "@/components/layout/PageEffects";
import JsonLd from "@/components/seo/JsonLd";
import { identity, services, site, siteUrl } from "@/lib/site";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const defaultTitle =
  "Web Development & Digital Growth Agency in India | WebSetu";
const defaultDescription =
  "WebSetu provides web development, app development, custom CRM, UI/UX design, Google Ads and GST number registration for businesses across India.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: "%s | WebSetu",
  },
  description: defaultDescription,
  applicationName: identity.siteName,
  authors: [{ name: identity.legalName, url: siteUrl }],
  creator: identity.legalName,
  publisher: identity.legalName,
  category: "Web Development",
  classification: "Web Development & Digital Marketing",
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: identity.siteName,
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: "/images/websetu/og-image.png",
        width: 1200,
        height: 630,
        alt: identity.siteName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/images/websetu/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFF9F3",
};

const organizationId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;

const serviceCatalog = {
  "@type": "OfferCatalog",
  name: "WebSetu Services",
  itemListElement: services.map((service, index) => ({
    "@type": "Offer",
    position: index + 1,
    itemOffered: {
      "@type": "Service",
      name: service.title,
      description: service.description,
      url: `${siteUrl}/services/${service.slug}`,
      provider: { "@id": organizationId },
    },
  })),
};

const globalSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": organizationId,
      name: identity.siteName,
      legalName: identity.legalName,
      url: siteUrl,
      description: defaultDescription,
      slogan: identity.tagline,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo.png`,
        width: 1024,
        height: 1024,
      },
      image: {
        "@type": "ImageObject",
        url: `${siteUrl}/images/websetu/og-image.png`,
        width: 1200,
        height: 630,
      },
      telephone: identity.phone,
      email: identity.email,
      priceRange: "₹₹",
      currenciesAccepted: "INR",
      areaServed: { "@type": "Country", name: "India" },
      address: {
        "@type": "PostalAddress",
        streetAddress: "A-142, New Ashok Nagar, Vasundhara Enclave, PO: Vasundhara",
        addressLocality: "Delhi",
        addressRegion: "Delhi",
        postalCode: "110096",
        addressCountry: "IN",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: identity.phone,
        email: identity.email,
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["en", "hi"],
        url: `${siteUrl}/contact`,
      },
      knowsAbout: services.map((service) => service.title),
      hasOfferCatalog: serviceCatalog,
      ...(site.socials.length
        ? { sameAs: site.socials.map((social) => social.url) }
        : {}),
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: siteUrl,
      name: identity.siteName,
      description: defaultDescription,
      inLanguage: "en-IN",
      publisher: { "@id": organizationId },
      potentialAction: {
        "@type": "SearchAction",
        target: `${siteUrl}/search?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${plusJakarta.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://cdnjs.cloudflare.com" />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
        />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="WebSetu Blog RSS Feed"
          href="/feed.xml"
        />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');" +
              "setTimeout(function(){if(!window.__websetuEffects){document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('is-visible')});}},2500);",
          }}
        />
      </head>
      <body className="min-h-full bg-cream text-slate-700 antialiased">
        <div id="scroll-progress" aria-hidden="true" />
        <Header />
        {children}
        <Footer />
        <FloatingActions />
        <Chatbot />
        <LeadPopup />
        <OfferPopup />
        <CookieConsent />
        <PageEffects />
        <JsonLd data={globalSchema} />
      </body>
    </html>
  );
}
