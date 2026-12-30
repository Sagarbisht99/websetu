import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import TestimonialsSlider from "@/components/ui/TestimonialsSlider";
import Contact from "@/components/home/Contact";
import BlogCard from "@/components/blogs/BlogCard";
import { priceUnitFromNote } from "@/lib/seo";
import {
  blogs,
  getService,
  identity,
  services,
  siteUrl,
  testimonials, absoluteUrl } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    return { title: "Service Not Found | WebSetu" };
  }

  return {
    title: { absolute: service.metaTitle },
    description: service.metaDescription,
    keywords: service.metaKeywords,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      url: `/services/${service.slug}`,
      title: service.metaTitle,
      description: service.metaDescription,
      images: [service.ogImage || service.image],
    },
    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
      images: [service.ogImage || service.image],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) notFound();

  const otherServices = services
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3);

  const latestBlogs = blogs.slice(0, 3);

  const serviceUrl = `${siteUrl}/services/${service.slug}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${serviceUrl}#service`,
    name: service.title,
    description: service.metaDescription,
    serviceType: service.title,
    provider: { "@id": `${siteUrl}/#organization` },
    areaServed: { "@type": "Country", name: "India" },
    url: serviceUrl,
    image: absoluteUrl(service.image),
    inLanguage: "en-IN",
    ...(service.plans.length
      ? {
          offers: service.plans.map((plan) => ({
            "@type": "Offer",
            name: plan.name,
            description: plan.description,
            priceCurrency: "INR",
            price: plan.price.replace(/[^\d]/g, ""),
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: plan.price.replace(/[^\d]/g, ""),
              priceCurrency: "INR",
              unitText: priceUnitFromNote(plan.note),
            },
            url: `${serviceUrl}#pricing`,
            availability: "https://schema.org/InStock",
          })),
        }
      : {}),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${serviceUrl}#faq`,
    url: serviceUrl,
    mainEntity: service.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: `${siteUrl}/services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        item: `${siteUrl}/services/${service.slug}`,
      },
    ],
  };

  return (
    <>
      <section className="bg-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
          <div className="mb-6">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: service.title },
              ]}
            />
          </div>

          <div className="grid lg:grid-cols-[3fr_2fr] gap-10 items-start">
            <div>
              <div className="w-16 h-16 rounded-2xl bg-orange-100 text-accent flex items-center justify-center text-2xl shadow-sm">
                <i className={service.icon} />
              </div>
              <span className="inline-block mt-5 text-emeraldbrand font-semibold tracking-wide uppercase text-xs">
                Professional Service
              </span>
              <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold text-navy leading-tight tracking-tight">
                {service.title}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
                {service.description}
              </p>
              {service.heroIntro.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-3 text-sm leading-7 text-slate-600 max-w-2xl"
                >
                  {paragraph}
                </p>
              ))}
              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  href="#contact"
                  data-open-lead-popup
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-amberbrand text-navy font-semibold hover:brightness-105 transition shadow-md btn-shine hover-lift"
                >
                  Book a Free Consultation
                  <i className="fa-solid fa-arrow-right text-sm" />
                </Link>
                <a
                  href={identity.phoneLink}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white border border-slate-200 text-navy font-semibold hover:border-accent transition shadow-sm hover-lift"
                >
                  <i className="fa-solid fa-phone text-accent" />
                  {identity.phone}
                </a>
              </div>
            </div>

            <aside>
              <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-100 bg-white mb-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={service.image}
                  alt={`${service.title} services by WebSetu`}
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-56 sm:h-64 object-cover object-center"
                />
              </div>
              <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-7">
                <div className="text-xs uppercase tracking-wide text-slatebrand">
                  Starting price
                </div>
                <div className="mt-1 text-3xl font-bold text-navy">
                  {service.priceLabel}
                </div>
                <p className="mt-3 text-sm text-slate-600">
                  Transparent pricing. Exact scope and quote shared before the
                  engagement begins.
                </p>
                <div className="mt-6 pt-5 border-t border-slate-100 space-y-3">
                  {[
                    "Experienced web & digital team",
                    "On-time delivery & support",
                    "Complete data confidentiality",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex gap-3 text-sm text-slate-600"
                    >
                      <i className="fa-solid fa-check text-emeraldbrand mt-0.5" />
                      {item}
                    </div>
                  ))}
                </div>
                {service.plans.length > 0 && (
                  <a
                    href="#pricing"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
                  >
                    View pricing plans
                    <i className="fa-solid fa-arrow-down text-xs" />
                  </a>
                )}
              </div>
            </aside>
          </div>

          <div className="mt-8">
            <div
              className={`grid gap-6 items-stretch ${
                service.video ? "lg:grid-cols-[3fr_2fr]" : ""
              }`}
            >
              <div className="rounded-2xl border border-orange-200 bg-orange-50/60 p-6 sm:p-7 h-full">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-accent">
                  <i className="fa-solid fa-circle-check" />
                  In short
                </span>
                <p className="mt-3 text-base sm:text-lg leading-8 text-navy font-medium">
                  {service.quickAnswer}
                </p>
              </div>
              {service.video ? (
                <div className="video-wrap self-center">
                  <iframe
                    src={service.video}
                    title={`Video: ${service.title}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 lg:py-12 bg-white" id="overview">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[3fr_2fr] gap-10">
            <div>
              <span className="text-emeraldbrand font-semibold tracking-wide uppercase text-xs">
                About this service
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-navy">
                What you get with {service.title}
              </h2>
              <div className="mt-5 space-y-4 text-[15px] leading-7 text-slate-600">
                {service.detail.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <h3 className="mt-9 text-xl font-bold text-navy">
                What&apos;s included
              </h3>
              <ul className="mt-4 grid sm:grid-cols-2 gap-3">
                {service.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 hover-card"
                  >
                    <i className="fa-solid fa-circle-check text-emeraldbrand mt-0.5 shrink-0" />
                    <span className="text-sm font-medium text-navy leading-snug">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <aside>
              <figure className="rounded-3xl overflow-hidden shadow-lg border border-slate-100 bg-white mb-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={service.ogImage || service.image}
                  alt={`About ${service.title} with WebSetu`}
                  loading="lazy"
                  className="w-full h-56 sm:h-64 object-cover object-center"
                />
                <figcaption className="px-5 py-3 text-xs font-semibold text-navy">
                  <i className="fa-solid fa-circle-check text-accent mr-1.5" />
                  How {service.title} works with WebSetu
                </figcaption>
              </figure>
              <div className="bg-navy text-white rounded-3xl p-6 shadow-xl">
                <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center text-lg text-amberbrand">
                  <i className="fa-solid fa-headset" />
                </div>
                <h3 className="mt-4 text-xl font-bold">Need help choosing?</h3>
                <p className="mt-2 text-sm text-slate-300 leading-6">
                  Talk to our team for a free 15-minute consultation. We will
                  understand your requirement and recommend the right plan for
                  your business.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href="#contact"
                    data-open-lead-popup
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-amberbrand text-navy text-sm font-semibold hover:brightness-105 transition shadow btn-shine whitespace-nowrap"
                  >
                    Get in touch
                    <i className="fa-solid fa-arrow-right text-xs" />
                  </Link>
                  <a
                    href={`https://wa.me/${identity.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#25D366] text-white text-sm font-semibold hover:brightness-105 transition shadow whitespace-nowrap"
                  >
                    <i className="fa-brands fa-whatsapp" />
                    WhatsApp us
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-slate-50" id="all-services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold uppercase tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-amberbrand" />
              Our Services
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-navy">
              More services you may like
            </h2>
            <p className="mt-3 text-sm text-slate-500">
              A few more ways WebSetu can help your business grow
              online.
            </p>
          </div>

          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="group bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 hover-card"
              >
                <div className="h-40 bg-gradient-to-br from-orange-100 to-orange-200 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-orange-100 text-accent flex items-center justify-center text-lg group-hover:bg-emeraldbrand group-hover:text-white transition">
                    <i className={item.icon} />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>
                  <div className="mt-5 flex items-center justify-between text-xs">
                    <span className="px-3 py-1 rounded-full bg-orange-50 text-accent font-semibold">
                      {item.priceLabel}
                    </span>
                    <span className="font-semibold text-navy group-hover:text-accent">
                      View details
                      <i className="fa-solid fa-arrow-right ml-1" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-navy text-white font-semibold hover:bg-slate-800 transition shadow-md btn-shine hover-lift"
            >
              View all services
              <i className="fa-solid fa-arrow-right text-sm" />
            </Link>
          </div>
        </div>
      </section>

      {service.plans.length > 0 && (
      <section className="py-12 lg:py-16 bg-white" id="pricing">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-emeraldbrand font-semibold tracking-wide uppercase text-xs">
              Pricing
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-navy">
              Simple, Transparent Pricing
            </h2>
            <p className="mt-3 text-sm text-slate-500">
              Choose the plan that fits your business. Every quote is confirmed
              with you before work begins.
            </p>
          </div>

          <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {service.plans.map((plan) => (
              <article
                key={plan.name}
                className={`relative rounded-2xl border bg-white p-7 shadow-sm hover:shadow-lg transition ${
                  plan.popular
                    ? "border-accent ring-2 ring-orange-100"
                    : "border-slate-200"
                }`}
              >
                {plan.popular ? (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-amberbrand text-navy text-[11px] font-bold uppercase tracking-wide shadow">
                    Most Popular
                  </span>
                ) : null}
                <h3 className="text-lg font-bold text-navy">{plan.name}</h3>
                <p className="mt-1 text-xs text-slate-500 leading-5">
                  {plan.description}
                </p>
                <div className="mt-5">
                  <span className="text-3xl font-bold text-navy">
                    {plan.price}
                  </span>
                  <span className="block text-xs text-slate-400 mt-1">
                    {plan.note}
                  </span>
                </div>
                <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-2 text-sm text-slate-600"
                    >
                      <i className="fa-solid fa-circle-check text-emeraldbrand mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="#contact"
                  data-open-lead-popup
                  className={`mt-6 inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-full text-sm font-semibold transition shadow ${
                    plan.popular
                      ? "bg-amberbrand text-navy"
                      : "bg-navy text-white hover:bg-slate-800"
                  }`}
                >
                  Choose Plan
                  <i className="fa-solid fa-arrow-right text-xs" />
                </Link>
              </article>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-slate-400">
            All plans include review by our service team. Applicable GST/taxes, if any, are
            charged as applicable.
          </p>
        </div>
      </section>
      )}

      {service.faqs.length > 0 && (
      <section className="py-12 lg:py-16 bg-white" id="faq">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold uppercase tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-amberbrand" />
              FAQ
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-navy">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-sm text-slate-500">
              Answers to the questions we hear most often about {service.title}.
            </p>
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-4 max-w-5xl mx-auto">
            {service.faqs.map((faq) => (
              <details
                key={faq.question}
                className="group bg-orange-50/50 border border-orange-200 rounded-xl px-5 py-4 hover-card"
                name="faq"
              >
                <summary className="flex items-start gap-3 cursor-pointer list-none text-sm font-semibold text-navy">
                  <i className="fa-solid fa-plus text-navy text-xs mt-1 group-open:rotate-45 transition shrink-0" />
                  <span>{faq.question}</span>
                </summary>
                <p className="mt-3 pl-7 text-sm leading-6 text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>

          <p className="mt-6 text-center text-sm text-slate-500">
            Still have a question?{" "}
            <Link
              href="#contact"
              className="text-accent font-semibold hover:underline"
            >
              Contact us
            </Link>{" "}
            for a personalised answer.
          </p>
        </div>
      </section>
      )}

      <section className="py-12 lg:py-16 bg-white" id="testimonials">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold uppercase tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-amberbrand" />
              Testimonials
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-navy">
              What Our Clients Say About Us
            </h2>
            <p className="mt-3 text-sm text-slate-500 max-w-2xl mx-auto">
              Real stories from businesses that built a stronger website and
              online presence with WebSetu.
            </p>
          </div>
          <TestimonialsSlider items={testimonials} />
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-slate-50" id="blogs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold uppercase tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-amberbrand" />
              News &amp; Blogs
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-navy">
              Insights About {service.title}
            </h2>
            <p className="mt-3 text-sm text-slate-500">
              Practical reads from the WebSetu team on web development,
              Google My Business, SEO and online growth.
            </p>
          </div>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {latestBlogs.map((post, index) => (
              <BlogCard key={post.slug} post={post} delay={index + 1} />
            ))}
          </div>
        </div>
      </section>

      <Contact />

      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />
    </>
  );
}
