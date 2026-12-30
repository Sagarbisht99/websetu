import siteData from "@/data/site.json";
import servicesData from "@/data/services.json";
import blogsData from "@/data/blogs.json";
import testimonialsData from "@/data/testimonials.json";
import homeDataRaw from "@/data/home.json";
import legalDataRaw from "@/data/legal.json";
import clientsDataRaw from "@/data/clients.json";

export type SocialLink = {
  label: string;
  url: string;
  icon: string;
  header?: boolean;
};

export type SiteData = Omit<typeof siteData, "socials"> & {
  socials: SocialLink[];
};

export type ServicePlan = {
  name: string;
  description: string;
  price: string;
  note: string;
  features: string[];
  popular: boolean;
};

export type ServiceFaq = {
  question: string;
  answer: string;
};

export type Service = {
  slug: string;
  title: string;
  description: string;
  heroIntro: string[];
  icon: string;
  priceLabel: string;
  image: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  ogImage: string;
  canonical: string;
  quickAnswer: string;
  detail: string[];
  highlights: string[];
  plans: ServicePlan[];
  faqs: ServiceFaq[];
  video?: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  author: string;
  dateText: string;
  date: string;
  datePretty: string;
  reading: string;
  picks: boolean;
  excerpt: string;
  image: string;
  content: string;
  tags: string[];
  video?: string;
  serviceLink?: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  ogImage: string;
  canonical: string;
};

export type Testimonial = {
  name: string;
  role: string;
  text: string;
  image: string;
};

export type HomeStat = {
  value: string;
  target: string;
  suffix: string;
  label: string;
};

export type ProcessStep = {
  image: string;
  title: string;
  text: string;
};

export type OfferTile = {
  title: string;
  link: string;
};

export type HomeData = {
  stats: HomeStat[];
  faqs: ServiceFaq[];
  process: ProcessStep[];
  offer: {
    headline: string;
    title: string;
    description: string;
    services: OfferTile[];
    image?: string;
  };
};

export type Client = {
  name: string;
  logo: string;
};

export type ClientsData = {
  eyebrow: string;
  title: string;
  intro: string;
  items: Client[];
};

export type LegalSection = {
  heading: string;
  body: string;
};

export type LegalPage = {
  title: string;
  intro: string;
  sections: LegalSection[];
  metaDescription: string;
  lastUpdated: string;
};

export const site: SiteData = siteData;
export const services = servicesData as Service[];
export const blogs = blogsData as BlogPost[];
export const testimonials = testimonialsData as Testimonial[];
export const homeData = homeDataRaw as HomeData;
export const legalPages = legalDataRaw as Record<string, LegalPage>;
export const clientsData = clientsDataRaw as ClientsData;
export const clients = clientsData.items;

export const identity = site.identity;
export const siteUrl = identity.siteUrl.replace(/\/$/, "");

/**
 * Resolve an image URL for SEO tags. Local "/images/..." paths are prefixed
 * with the site origin; already-absolute URLs (e.g. CDN / Pinterest) are
 * returned unchanged.
 */
export function absoluteUrl(path: string): string {
  if (!path) return siteUrl;
  if (/^https?:\/\//i.test(path)) return path;
  return `${siteUrl}/${path.replace(/^\/+/, "")}`;
}

export const navItems = site.nav;
export const tickerLinks = site.ticker;

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getBlog(slug: string): BlogPost | undefined {
  return blogs.find((post) => post.slug === slug);
}

export function getLegalPage(key: string): LegalPage | undefined {
  return legalPages[key];
}

export function serviceHref(service: Pick<Service, "slug">): string {
  return `/services/${service.slug}`;
}

export function blogHref(post: Pick<BlogPost, "slug">): string {
  return `/blog/${post.slug}`;
}

export function readingMinutes(post: BlogPost): number {
  const match = post.reading.match(/(\d+)/);
  return match ? Number(match[1]) : 3;
}

export function excerptText(text: string, limit = 180): string {
  const clean = text.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  return clean.length > limit ? `${clean.slice(0, limit).trimEnd()}…` : clean;
}

export function offerHref(link: string): string {
  if (!link) return "";
  if (/^https?:\/\//i.test(link)) return link;
  return `/${link.replace(/^\/+/, "")}`.replace(/\/+$/, "");
}

export const featuredServices = services;
export const latestBlogs = blogs.slice(0, 3);
export const picks = blogs.filter((post) => post.picks).slice(0, 3);
