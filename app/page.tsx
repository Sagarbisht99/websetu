import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import Hero from "@/components/home/Hero";
import Clients from "@/components/home/Clients";
import About from "@/components/home/About";
import WhyChoose from "@/components/home/WhyChoose";
import Services from "@/components/home/Services";
import Industries from "@/components/home/Industries";
import PanIndia from "@/components/home/PanIndia";
import Process from "@/components/home/Process";
import Testimonials from "@/components/home/Testimonials";
import Blogs from "@/components/home/Blogs";
import Faq from "@/components/home/Faq";
import Contact from "@/components/home/Contact";
import { homeData, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute:
      "Web Development & Digital Growth Agency in India | WebSetu",
  },
  description:
    "WebSetu builds fast, mobile-friendly websites, e-commerce stores and apps for businesses across India, plus Google Business Profile and Google Ads.",
  keywords:
    "web development services India, app development, CRM, Google My Business, Google Business Profile, Google Ads management, GST number registration, web agency India",
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    title:
      "Web Development & Digital Growth Agency in India | WebSetu",
    description:
      "WebSetu builds fast, mobile-friendly websites, e-commerce stores and apps for businesses across India, plus Google Business Profile and Google Ads.",
    images: ["/images/websetu/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Web Development & Digital Growth Agency in India | WebSetu",
    description:
      "WebSetu builds fast, mobile-friendly websites, e-commerce stores and apps for businesses across India, plus Google Business Profile and Google Ads.",
    images: ["/images/websetu/og-image.png"],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeData.faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
  url: siteUrl,
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Clients />
      <About />
      <WhyChoose />
      <Services />
      <Industries />
      <PanIndia />
      <Process />
      <Testimonials />
      <Blogs />
      <Faq />
      <Contact />
      <JsonLd data={faqSchema} />
    </>
  );
}
