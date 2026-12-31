import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import SectionHeading from "@/components/ui/SectionHeading";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo";
import { identity, site } from "@/lib/site";

const about = site.aboutPage;

export const metadata: Metadata = {
  title: {
    absolute:
      "About WebSetu | Web Development & Digital Growth Agency",
  },
  description:
    "WebSetu is a web development and digital growth agency serving startups, local businesses, e-commerce brands and established companies across India.",
  keywords:
    "about WebSetu, web development agency India, digital growth agency, Google My Business, web design, SEO",
  alternates: { canonical: "/about" },
  openGraph: {
    url: "/about",
    title:
      "About WebSetu | Web Development & Digital Growth Agency",
    description:
      "WebSetu is a web development and digital growth agency serving startups, local businesses, e-commerce brands and established companies across India.",
    images: ["/images/websetu/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "About WebSetu | Web Development & Digital Growth Agency",
    description:
      "WebSetu is a web development and digital growth agency serving startups, local businesses, e-commerce brands and established companies across India.",
    images: ["/images/websetu/og-image.png"],
  },
};

const aboutBreadcrumbs = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
];

const aboutSchema = webPageSchema({
  type: "AboutPage",
  path: "/about",
  name: "About WebSetu | Web Development & Digital Growth Agency",
  description:
    "WebSetu is a web development and digital growth agency serving startups, local businesses, e-commerce brands and established companies across India.",
  image: "/images/websetu/og-image.png",
  breadcrumbs: aboutBreadcrumbs,
});

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-cream border-b border-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 relative">
          <div className="mb-8">
            <Breadcrumbs
              items={[{ label: "Home", href: "/" }, { label: "About Us" }]}
            />
          </div>

          <div className="grid lg:grid-cols-[3fr_2fr] gap-10 items-center">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-orange-200 text-orange-700 text-xs font-semibold uppercase tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-amberbrand" />
                {about.hero.eyebrow}
              </span>
              <h1 className="mt-5 text-3xl sm:text-4xl lg:text-[2.9rem] font-bold leading-[1.15] text-navy tracking-tight">
                {about.hero.title}
              </h1>
              <p className="mt-5 text-[15px] sm:text-base leading-7 text-slate-600 max-w-2xl">
                {about.hero.intro}
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  href={about.hero.primaryCta.href}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-accent text-navy font-semibold hover:brightness-105 transition shadow-md btn-shine hover-lift"
                >
                  {about.hero.primaryCta.label}
                  <i className="fa-solid fa-arrow-right text-sm" />
                </Link>
                <Link
                  href={about.hero.secondaryCta.href}
                  data-open-lead-popup
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-white border-2 border-accent text-accent font-semibold hover:bg-orange-50 transition shadow-sm hover-lift"
                >
                  {about.hero.secondaryCta.label}
                  <i className="fa-solid fa-arrow-right text-sm" />
                </Link>
              </div>
            </div>

            <div className="relative hidden lg:block h-[430px]">
              <div className="absolute inset-6 rounded-full border-2 border-dashed border-orange-200 orbit-ring" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-52 h-52 rounded-full border-4 border-accent bg-white shadow-xl flex flex-col items-center justify-center text-center z-10 orbit-core px-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/logo-mark.png"
                  alt={`${identity.siteName} logo`}
                  loading="lazy"
                  className="w-20 h-20 object-contain mb-2"
                />
                <span className="text-[11px] font-bold text-navy leading-tight">
                  Your Business. Our Design.
                  <br />
                  Measurable Growth.
                </span>
              </div>

              {about.hero.badges.map((badge, index) => {
                const positions = [
                  "left-1/2 top-[3%] -translate-x-1/2",
                  "left-0 top-[30%] -translate-y-1/2",
                  "right-0 top-[30%] -translate-y-1/2",
                  "left-0 top-[75%] -translate-y-1/2",
                  "right-0 top-[75%] -translate-y-1/2",
                ];
                return (
                  <div
                    key={badge.title}
                    className={`absolute ${positions[index]} w-40 bg-white border border-orange-200 rounded-xl shadow-md p-3 text-center z-10 orbit-card`}
                  >
                    <i className={`fa-solid ${badge.icon} text-xl text-accent`} />
                    <div className="mt-1 text-[11px] font-bold text-navy leading-tight">
                      {badge.title}
                    </div>
                    <div className="text-[10px] text-slate-500">{badge.text}</div>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-3 lg:hidden">
              {about.hero.badges.map((badge) => (
                <div
                  key={badge.title}
                  className="bg-white border border-orange-200 rounded-xl shadow-sm p-3 text-center"
                >
                  <i className={`fa-solid ${badge.icon} text-xl text-accent`} />
                  <div className="mt-1 text-[11px] font-bold text-navy">
                    {badge.title}
                  </div>
                  <div className="text-[10px] text-slate-500">{badge.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-cream via-white to-white pb-16 pt-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 px-6 sm:px-10 py-8 grid grid-cols-2 lg:grid-cols-4 gap-8 reveal">
            {about.stats.map((stat) => (
              <div
                className="text-center hover-lift rounded-xl p-2"
                key={stat.label}
              >
                <div className="text-accent text-3xl mb-2">
                  <i className={stat.icon} />
                </div>
                <div
                  className="text-3xl sm:text-4xl font-bold text-navy count-up"
                  data-target={stat.target}
                  data-suffix={stat.suffix}
                >
                  {stat.value}
                </div>
                <div className="mt-2 text-xs sm:text-sm text-slate-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-md bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold">
                {about.story.eyebrow}
              </span>
              <h2 className="mt-5 text-3xl sm:text-4xl font-bold leading-tight text-navy">
                {about.story.title}
              </h2>
              {about.story.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={`text-[15px] leading-7 text-slate-600 ${
                    index === 0 ? "mt-7" : "mt-5"
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="rounded-3xl border border-orange-100 bg-gradient-to-br from-orange-50 via-white to-amber-50 p-7 sm:p-9 shadow-xl">
              <div className="flex items-center gap-3">
                <span className="w-12 h-12 rounded-2xl bg-white text-accent shadow flex items-center justify-center text-xl">
                  <i className="fa-solid fa-briefcase" />
                </span>
                <div>
                  <div className="text-base font-bold text-navy">
                    {about.story.whoTitle}
                  </div>
                  <div className="text-xs text-slate-500">
                    {about.story.whoIntro}
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2.5 text-xs font-semibold text-navy">
                {about.story.clientTypes.map((client) => (
                  <span
                    key={client}
                    className="inline-flex items-center gap-2 rounded-xl bg-white border border-orange-100 px-3 py-2 shadow-sm"
                  >
                    <i className="fa-solid fa-circle-check text-accentdark text-[11px]" />
                    {client}
                  </span>
                ))}
              </div>

              <p className="mt-6 text-xs leading-6 text-slate-600">
                {about.story.whoNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="relative overflow-hidden py-16 lg:py-20 bg-cream"
        id="team"
      >
        <div
          className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-orange-100/60 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-amber-100/60 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal">
            <SectionHeading
              eyebrow={about.team.eyebrow}
              title={about.team.title}
              intro={about.team.intro}
            />
          </div>

          <div className="mt-12 grid xl:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {about.team.members.map((member, index) => (
              <article
                key={member.name}
                className="group reveal bg-white rounded-3xl border border-orange-100 shadow-lg overflow-hidden hover-card flex flex-col sm:flex-row"
                data-delay={index + 1}
              >
                <div className="relative sm:w-52 lg:w-56 shrink-0 overflow-hidden bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={member.image}
                    alt={`${member.name} — ${member.role} at WebSetu`}
                    loading="lazy"
                    className="block w-full h-auto sm:absolute sm:inset-0 sm:h-full sm:w-full sm:object-cover sm:object-center"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="w-11 h-11 rounded-xl bg-orange-100 text-accent flex items-center justify-center text-lg icon-pop">
                    <i className={`fa-solid ${member.icon}`} aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg sm:text-xl font-bold text-navy leading-snug">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-accentdark">
                    {member.role}
                  </p>
                  <span className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-orange-50 border border-orange-200 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-orange-700">
                    <i className="fa-solid fa-briefcase" aria-hidden="true" />
                    {member.experience}
                  </span>
                  <p className="mt-3 text-sm leading-6 text-slate-600 flex-1">
                    {member.bio}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center rounded-full bg-orange-50 border border-orange-100 px-2.5 py-1 text-[11px] font-semibold text-navy"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto reveal">
            <SectionHeading
              eyebrow={about.whatWeDo.eyebrow}
              title={about.whatWeDo.title}
              intro={about.whatWeDo.intro}
            />
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {about.whatWeDo.groups.map((group, index) => (
              <article
                key={group.title}
                className="h-full flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 hover-card reveal"
                data-delay={(index % 3) + 1}
              >
                <div className="w-12 h-12 rounded-xl bg-orange-100 text-accent flex items-center justify-center text-xl icon-pop">
                  <i className={`fa-solid ${group.icon}`} />
                </div>
                <h3 className="mt-5 text-base font-bold text-navy leading-snug">
                  {group.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 flex-1">
                  {group.text}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-accent text-navy font-semibold hover:brightness-105 transition shadow-md btn-shine hover-lift"
            >
              {about.whatWeDo.cta}
              <i className="fa-solid fa-arrow-right" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white" id="why-choose-us">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center reveal max-w-3xl mx-auto">
            <SectionHeading
              eyebrow={site.home.why.eyebrow}
              title={site.home.why.title}
              intro={site.home.why.intro}
            />
          </div>

          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {site.home.why.cards.map((card, index) => (
              <article
                key={card.title}
                className="group h-full flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 hover-card reveal"
                data-delay={(index % 3) + 1}
              >
                <div className="w-12 h-12 rounded-xl bg-orange-100 text-accent flex items-center justify-center text-xl icon-pop">
                  <i className={`fa-solid ${card.icon}`} />
                </div>
                <h3 className="mt-5 text-base font-bold text-navy leading-snug">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 flex-1">
                  {card.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto reveal">
            <h2 className="text-3xl sm:text-4xl font-bold text-navy">
              {about.approach.title}
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] leading-7 text-slate-600">
              {about.approach.intro}
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left">
              <thead className="bg-cream border-b border-orange-100">
                <tr>
                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wide text-navy">
                    Service Area
                  </th>
                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wide text-navy">
                    What It Covers
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {about.approach.rows.map(([area, covers]) => (
                  <tr key={area} className="hover:bg-slate-50/60 transition">
                    <td className="px-5 py-4 text-sm font-semibold text-navy align-top">
                      {area}
                    </td>
                    <td className="px-5 py-4 text-sm leading-6 text-slate-600">
                      {covers}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto reveal">
            <SectionHeading
              eyebrow={about.industries.eyebrow}
              title={about.industries.title}
              intro={about.industries.intro}
            />
          </div>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {about.industries.items.map((industry, index) => (
              <div
                key={industry}
                className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 hover:border-accent hover:bg-orange-50/50 transition reveal"
                data-delay={(index % 4) + 1}
              >
                <i className="fa-solid fa-circle-check text-accentdark text-xs" />
                <span className="text-xs font-semibold text-navy leading-snug">
                  {industry}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/70 rounded-2xl px-6 sm:px-9 py-6 flex flex-col md:flex-row items-center justify-between gap-6 reveal">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 shrink-0 rounded-full bg-orange-100 flex items-center justify-center text-accent text-2xl">
                <i className="fa-solid fa-headset" />
              </div>
              <div>
                <h3 className="text-base font-bold text-navy">
                  {about.cta.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  {about.cta.text}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={about.cta.primary.href}
                data-open-lead-popup
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-navy text-sm font-semibold hover:brightness-105 transition shadow-sm"
              >
                <i className="fa-regular fa-calendar" />
                {about.cta.primary.label}
              </Link>
              <a
                href={`https://wa.me/${identity.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#25D366] text-white text-sm font-semibold hover:brightness-105 transition shadow-sm"
              >
                <i className="fa-brands fa-whatsapp" />
                {about.cta.whatsapp}
              </a>
            </div>
          </div>
        </div>
      </section>

      <JsonLd data={aboutSchema} />
      <JsonLd data={breadcrumbSchema(aboutBreadcrumbs)} />
    </>
  );
}
