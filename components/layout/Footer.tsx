import Link from "next/link";
import { identity, services, site, tickerLinks } from "@/lib/site";

const footerServices = services.slice(0, 5);

const legalLinks = [
  { label: "FAQ", href: "/faq" },
  { label: "Sitemap", href: "/sitemap" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Cookies", href: "/cookies" },
  { label: "User Data Privacy", href: "/user-data-privacy" },
  { label: "Refund & Cancellation Policy", href: "/refund-cancellation" },
];

const companyLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact" },
];

function BottomTicker() {
  const group = (
    <div className="ticker-group">
      {[0, 1].map((pass) => (
        <span className="contents" key={pass}>
          {tickerLinks.map((link) => (
            <span className="bottom-ticker-item" key={`${pass}-${link.label}`}>
              <Link
                href={link.href}
                {...("lead" in link && link.lead
                  ? { "data-open-lead-popup": true }
                  : {})}
              >
                {link.label}
              </Link>
            </span>
          ))}
        </span>
      ))}
    </div>
  );

  return (
    <div className="bottom-ticker" aria-label="Quick links">
      <div className="bottom-ticker-track">
        <div aria-hidden="false" className="contents">
          {group}
        </div>
        <div aria-hidden="true" className="contents">
          {group}
        </div>
      </div>
    </div>
  );
}

export default function Footer() {
  const year = 2026;

  return (
    <>
      <BottomTicker />
      <footer className="bg-navy text-slate-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2.5 text-sm">
                {companyLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="hover:text-emeraldbrand transition"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Services</h4>
              <ul className="space-y-2.5 text-sm">
                {footerServices.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="hover:text-emeraldbrand transition"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/services"
                    className="text-emeraldbrand font-medium hover:underline"
                  >
                    View all services →
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Help &amp; Legal</h4>
              <ul className="space-y-2.5 text-sm">
                {legalLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="hover:text-emeraldbrand transition"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="inline-block rounded-xl bg-white px-3 py-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={identity.logo}
                  alt={`${identity.siteName} logo`}
                  loading="lazy"
                  className="h-10 w-auto object-contain"
                />
              </div>
              <p className="mt-4 text-sm font-semibold text-white">
                {identity.legalName}
              </p>
              <ul className="mt-3 space-y-3 text-sm">
                <li className="flex gap-2">
                  <i className="fa-solid fa-location-dot mt-1 text-emeraldbrand" />
                  <span>{identity.address}</span>
                </li>
                <li className="flex gap-2">
                  <i className="fa-solid fa-phone mt-1 text-emeraldbrand" />
                  <a href={identity.phoneLink} className="hover:text-emeraldbrand">
                    {identity.phone}
                  </a>
                </li>
                <li className="flex gap-2">
                  <i className="fa-regular fa-envelope mt-1 text-emeraldbrand" />
                  <a
                    href={`mailto:${identity.email}`}
                    className="hover:text-emeraldbrand break-all"
                  >
                    {identity.email}
                  </a>
                </li>
              </ul>
              {site.socials.length > 0 && (
                <div className="mt-5 flex gap-2">
                  {site.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="w-9 h-9 rounded-full border border-white/25 hover:bg-emeraldbrand hover:text-navy flex items-center justify-center transition"
                    >
                      <i className={social.icon} />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-11 pt-6 border-t border-white/10">
            <h4 className="text-white text-sm font-semibold">Disclaimer</h4>
            <p className="mt-2 text-xs leading-5 text-slate-400 max-w-4xl">
              The information on this website is provided for general guidance
              only and does not guarantee rankings, traffic, ad performance or
              results. While we strive for accuracy, third-party platforms and
              their policies may change; please confirm current requirements
              with our team before acting. Reading this site does not create a
              client relationship. For complete terms, please read our{" "}
              <Link
                href="/disclaimer"
                className="text-emeraldbrand hover:underline"
              >
                full disclaimer
              </Link>
              .
            </p>
          </div>

          <div className="mt-7 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-2 justify-between text-xs text-slate-400">
            <p>
              © {year} {identity.copyright}
            </p>
            <p>{identity.tagline}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
