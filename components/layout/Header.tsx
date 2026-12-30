"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { identity, services } from "@/lib/site";

const NAV_ITEMS = [
  { label: "Home", href: "/", match: (path: string) => path === "/" },
  {
    label: "About Us",
    href: "/about",
    match: (path: string) => path.startsWith("/about"),
  },
  {
    label: "Services",
    href: "/services",
    match: (path: string) => path.startsWith("/services"),
  },
  {
    label: "Pricing",
    href: "/pricing",
    match: (path: string) => path.startsWith("/pricing"),
  },
  {
    label: "Blogs",
    href: "/blogs",
    match: (path: string) => path.startsWith("/blog"),
  },
  {
    label: "Contact",
    href: "/contact",
    match: (path: string) => path.startsWith("/contact"),
  },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);

  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setMobileOpen(false);
    setMobileServicesOpen(false);
    setServicesOpen(false);
  }

  useEffect(() => {
    if (!mobileOpen) return;

    const scrollY = window.scrollY;
    document.body.style.top = `-${scrollY}px`;
    document.body.classList.add("mobile-menu-open");

    return () => {
      document.body.classList.remove("mobile-menu-open");
      document.body.style.top = "";
      window.scrollTo(0, scrollY);
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMobileOpen(false);
      setServicesOpen(false);
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };

    const handleClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      if (!target?.closest(".nav-dropdown")) setServicesOpen(false);
    };

    document.addEventListener("keydown", handleKey);
    document.addEventListener("click", handleClick);
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("click", handleClick);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      <div className="fixed top-0 inset-x-0 z-50">
        <div className="bg-navy text-slate-300 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="h-9 flex items-center justify-between gap-3 sm:gap-4 text-[10px] sm:text-[11px] overflow-hidden">
              <div className="flex flex-1 lg:flex-none items-center justify-between sm:justify-start gap-3 sm:gap-6 min-w-0">
                <a
                  href={identity.phoneLink}
                  className="flex items-center gap-1.5 hover:text-emeraldbrand transition whitespace-nowrap shrink-0"
                >
                  <i className="fa-solid fa-phone text-[10px] text-emeraldbrand" />
                  <span>{identity.phone}</span>
                </a>
                <a
                  href={`mailto:${identity.email}`}
                  className="flex items-center gap-1.5 hover:text-emeraldbrand transition min-w-0"
                >
                  <i className="fa-regular fa-envelope text-[10px] text-emeraldbrand shrink-0" />
                  <span className="truncate">{identity.email}</span>
                </a>
              </div>
              <div className="hidden lg:flex items-center gap-1.5 min-w-0">
                <i className="fa-solid fa-location-dot text-[10px] text-emeraldbrand shrink-0" />
                <span className="truncate">{identity.address}</span>
              </div>
            </div>
          </div>
        </div>

        <nav className="glass border-b border-slate-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-[1fr_auto] lg:grid-cols-[1fr_auto_1fr] items-center gap-4 h-20 py-4">
              <Link href="/" className="flex items-center justify-self-start">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={identity.logo}
                  alt={`${identity.siteName} logo`}
                  className="h-11 w-auto object-contain"
                  width={225}
                  height={81}
                />
              </Link>

              <div className="hidden lg:flex items-center gap-1 xl:gap-2 text-[15px] font-semibold justify-self-center">
                {NAV_ITEMS.map((item) => {
                  const active = item.match(pathname);

                  if (item.href === "/services") {
                    return (
                      <div
                        key={item.label}
                        className={`nav-dropdown relative${servicesOpen ? " open" : ""}`}
                      >
                        <button
                          type="button"
                          className={`nav-link dropdown-toggle flex items-center gap-1.5 px-3 py-2 rounded-lg transition ${
                            active
                              ? "is-active font-bold"
                              : "text-slate-700 hover:text-accent hover:bg-orange-50"
                          }`}
                          aria-expanded={servicesOpen}
                          aria-haspopup="true"
                          onClick={() => setServicesOpen((value) => !value)}
                        >
                          {item.label}
                          <i className="fa-solid fa-chevron-down text-[10px] dropdown-chevron transition-transform duration-200" />
                        </button>

                        <div className="nav-dropdown-menu">
                          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl p-3">
                            <div className="scroll-area grid grid-cols-2 gap-1 max-h-[65vh] pr-1">
                              {services.map((service) => (
                                <Link
                                  key={service.slug}
                                  href={`/services/${service.slug}`}
                                  onClick={() => setServicesOpen(false)}
                                  className="group flex items-start gap-3 px-3 py-2.5 rounded-xl hover:bg-orange-50 transition"
                                >
                                  <span className="w-8 h-8 shrink-0 rounded-lg bg-orange-100 text-accent flex items-center justify-center text-xs group-hover:bg-accent group-hover:text-white transition">
                                    <i className={service.icon} />
                                  </span>
                                  <span className="min-w-0">
                                    <span className="block text-[13px] font-bold text-navy leading-snug truncate">
                                      {service.title}
                                    </span>
                                    <span className="block text-[11px] text-slate-500 leading-snug mt-0.5 line-clamp-1">
                                      {service.description}
                                    </span>
                                  </span>
                                </Link>
                              ))}
                            </div>
                            <Link
                              href="/services"
                              onClick={() => setServicesOpen(false)}
                              className="mt-2 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-navy text-white text-xs font-bold hover:bg-slate-800 transition"
                            >
                              View all services <i className="fa-solid fa-arrow-right" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className={`nav-link whitespace-nowrap px-3 py-2 rounded-lg transition ${
                        active
                          ? "is-active font-bold bg-orange-50"
                          : "text-slate-700 hover:text-accent hover:bg-orange-50"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              <div className="flex items-center justify-self-end gap-3">
                <div className="relative hidden lg:block">
                  <Link
                    href="/contact"
                    data-open-lead-popup
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-navy text-sm font-semibold shadow-md btn-shine hover-lift whitespace-nowrap"
                  >
                    Get a Quote{" "}
                    <i className="fa-solid fa-arrow-up-right-from-square text-xs" />
                  </Link>

                  <div className="absolute top-full left-1/2 -translate-x-1/2 z-50 pointer-events-none">
                    <div className="hang-swing">
                      <div className="flex flex-col items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent/70" />
                        <span className="w-px h-2 border-l border-dashed border-accent/60" />
                        <span className="w-1.5 h-1.5 rounded-full bg-accent/70" />
                        <span className="w-px h-2 border-l border-dashed border-accent/60" />
                        <span className="w-1.5 h-1.5 rounded-full bg-accent/70" />
                        <span className="w-px h-2 border-l border-dashed border-accent/60" />
                        <Link
                          href="/contact"
                          data-open-lead-popup
                          className="hang-badge pointer-events-auto mt-0.5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-navy text-[11px] font-bold uppercase tracking-wide whitespace-nowrap hover:brightness-105 transition"
                        >
                          <i className="fa-solid fa-star text-[9px]" />
                          Get Guidance
                          <i className="fa-solid fa-star text-[9px]" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  id="mobile-menu-btn"
                  type="button"
                  className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-navy"
                  aria-label="Open menu"
                  aria-expanded={mobileOpen}
                  aria-controls="mobile-menu"
                  onClick={() => setMobileOpen((value) => !value)}
                >
                  <i className="fa-solid fa-bars" />
                </button>
              </div>
            </div>

            <div
              id="mobile-menu"
              className={`scroll-area lg:hidden ${mobileOpen ? "" : "hidden"} pb-4`}
            >
              <div className="flex flex-col gap-1 text-sm font-medium bg-white rounded-xl border border-slate-200 p-3 shadow-sm">
                {NAV_ITEMS.map((item) => {
                  const active = item.match(pathname);

                  if (item.href === "/services") {
                    return (
                      <div key={item.label}>
                        <button
                          type="button"
                          data-mobile-services
                          aria-expanded={mobileServicesOpen}
                          aria-controls="mobile-services"
                          className={`mobile-nav-link w-full flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-slate-50 ${
                            active ? "is-active font-bold" : ""
                          }`}
                          onClick={() => setMobileServicesOpen((value) => !value)}
                        >
                          <span>{item.label}</span>
                          <i
                            className={`fa-solid fa-chevron-down text-[10px] transition-transform duration-200 ${
                              mobileServicesOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        <div
                          id="mobile-services"
                          className={`scroll-area pl-3 pt-1 border-l-2 border-orange-100 ml-4 space-y-0.5 ${
                            mobileServicesOpen ? "" : "hidden"
                          }`}
                        >
                          {services.map((service) => (
                            <Link
                              key={service.slug}
                              href={`/services/${service.slug}`}
                              onClick={() => setMobileOpen(false)}
                              className="block px-3 py-2 rounded-lg text-[13px] text-slate-600 hover:bg-orange-50 hover:text-accent"
                            >
                              {service.title}
                            </Link>
                          ))}
                          <Link
                            href="/services"
                            onClick={() => setMobileOpen(false)}
                            className="block px-3 py-2 rounded-lg text-[13px] font-semibold text-accent hover:bg-orange-50"
                          >
                            View all services →
                          </Link>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`mobile-nav-link px-3 py-2.5 rounded-lg hover:bg-slate-50 ${
                        active ? "is-active font-bold" : ""
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <Link
                  href="/contact"
                  data-open-lead-popup
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 text-center px-4 py-2.5 rounded-full bg-accent text-navy font-semibold hover:brightness-105 transition"
                >
                  Get a Quote
                </Link>
              </div>
            </div>
          </div>
        </nav>
      </div>
      <div className="header-spacer" aria-hidden="true" />
    </>
  );
}
