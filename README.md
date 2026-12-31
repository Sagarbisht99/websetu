# WebSetu — websetu.live

Production website for **WebSetu Digital Solutions**, a web development and
digital growth agency serving businesses across India.

Canonical origin: **https://websetu.live** (non-www).

## Stack

- Next.js 16 (App Router, Turbopack, Cache Components)
- React 19 + TypeScript
- Tailwind CSS 4
- Resend for enquiry emails
- Data-driven pages from `data/*.json`

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run preview` | Build with OpenNext and run the Worker locally |
| `npm run deploy` | Build and deploy to Cloudflare Workers |
| `npm run upload` | Build and upload a Worker version without promoting it |
| `npm run cf-typegen` | Generate Cloudflare binding types |
| `npm run lint` | Run ESLint |
| `npm run seo:audit` | Crawl every sitemap URL and check titles, descriptions, canonicals, H1s, OG/Twitter tags, JSON-LD and image alt text |

Run the SEO audit against a deployed site:

```bash
SEO_BASE_URL=https://websetu.live npm run seo:audit
```

## Enquiry email setup

The contact form posts to `app/api/inquiry/route.ts`, which sends the enquiry
by email through the [Resend](https://resend.com/) transactional email HTTP
API (`https://api.resend.com/emails`). SMTP/Nodemailer is not used because
Cloudflare Workers do not support outbound SMTP sockets.

1. Add and verify your sending domain in Resend (**Domains → Add Domain** and
   add the DNS records it gives you).
2. Create an API key under **API Keys → Create API Key** (starts with `re_`).
3. Fill in the values in `.env.local` (or `.env`) and restart the server.

```bash
RESEND_API_KEY=re_your-api-key
MAIL_FROM="WebSetu Website <hello@websetu.live>"
MAIL_TO=websetu492@gmail.com
```

`MAIL_FROM` must use a domain verified in Resend. It defaults to
`WebSetu Website <hello@websetu.live>`. `MAIL_TO` defaults to the email in
`data/site.json`. The form collects only name, email, phone number, state and
service. Validation runs on both the client and the server, and a missing mail
configuration returns a clear error instead of silently dropping the enquiry.

## SEO and crawl files

All canonical URLs, schemas, `robots.txt`, `sitemap.xml`, `feed.xml` and the
web app manifest derive from `siteUrl` in `data/site.json`.

| URL | Purpose |
| --- | --- |
| `/sitemap.xml` | 26 indexable URLs with service/blog image entries |
| `/robots.txt` | Crawl rules, host and sitemap declaration |
| `/feed.xml` | RSS feed for blog posts |
| `/manifest.webmanifest` | Web app manifest and icons |
| `/pricing` | Plan-level pricing with `OfferCatalog` schema |

Structured data includes `ProfessionalService`, `WebSite`, `Service`,
`OfferCatalog`, `BlogPosting`, `FAQPage`, `BreadcrumbList`, `ItemList`,
`CollectionPage`, `AboutPage` and `ContactPage`.

`proxy.ts` permanently redirects:

- `https://www.websetu.live/*` → `https://websetu.live/*`
- `https://websetu.in/*` and `https://www.websetu.in/*` → `https://websetu.live/*`
- Legacy `/services/crm` → `/services/custom-crm`

## Cloudflare Workers deployment

The app runs on Cloudflare Workers with `@opennextjs/cloudflare`.
`wrangler.jsonc` holds the Worker config and `open-next.config.ts` the adapter
config. Cache Components / Partial Prefetching are disabled in `next.config.ts`
because the Cloudflare adapter does not support them yet; the app does not use
`use cache` or `cacheLife`, so nothing is lost.

Current deployment: **https://websetu.sagarbishtz589.workers.dev**

### Deploy

```bash
npm run deploy
```

### Workers Builds (GitHub CI)

The default Workers Builds pipeline (`npm run build` followed by
`npx wrangler deploy`) is enough, because `build` runs
`opennextjs-cloudflare build` and produces the `.open-next/` output that
deployment needs.

`open-next.config.ts` sets `buildCommand: "npm run build:next"` so the adapter
runs the plain `next build` instead of calling `npm run build` again (which
would recurse forever). Keep both scripts in `package.json`; removing
`build:next` breaks the build.

Dashboard settings under
**Workers & Pages → websetu → Settings → Build → Build configuration**:

- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`

Wrangler detects the OpenNext project and runs `opennextjs-cloudflare deploy`
automatically. If the build command is changed to `next build` directly, it
only creates `.next/` and the deploy fails with
`Could not find compiled Open Next config, did you run the build command?`.

Pull request Preview deployments run with `npx wrangler preview` and do not
inherit top-level `vars`, so `wrangler.jsonc` defines `previews.vars` with
Preview-safe mail addresses (`delivered@resend.dev`). Previews also need their
own secrets when testing the contact form: `npx wrangler preview secret put
RESEND_API_KEY --name <branch-name>`.

Set or refresh the enquiry email secrets once:

```bash
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put MAIL_FROM
npx wrangler secret put MAIL_TO
```

Wrangler stores `RESEND_API_KEY`, `MAIL_TO` and `MAIL_FROM` as encrypted Worker
secrets. Alternatively, `npx wrangler secret bulk .env` uploads the whole `.env`
file. `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` can be added
the same way if HTML-tag verification is preferred over DNS TXT records.

### Attach websetu.live

`websetu.live` is still at GoDaddy (`ns25/ns26.domaincontrol.com`) and is not a
zone in the Cloudflare account yet. To move it:

1. Cloudflare dashboard → **Add a site** → `websetu.live` → Free plan.
   Cloudflare assigns two nameservers.
2. At GoDaddy, replace the nameservers with the Cloudflare pair. Wait for the
   zone to become **Active** (usually minutes, up to 24 hours).
3. Attach both hostnames. Either use the dashboard (**Workers & Pages →
   websetu → Settings → Domains & Routes → Add custom domain**) or uncomment
   the `routes` block in `wrangler.jsonc` and run `npm run deploy`.
4. Add `www.websetu.live` as a second custom domain so the existing `proxy.ts`
   redirect can serve `www → apex`.
5. If the legacy `websetu.in` domain is retained, point it at the same Worker;
   `proxy.ts` 308-redirects it to `websetu.live`.

### Cloudflare settings for SEO

On the `websetu.live` zone:

- **SSL/TLS → Overview**: mode **Full (strict)**.
- **SSL/TLS → Edge Certificates**: enable **Always Use HTTPS**.
- **Speed → Optimization**: enable **Brotli**; keep **Rocket Loader off** so
  client scripts hydrate normally.
- **Caching → Cache Rules** (optional): cache HTML at the edge, respecting the
  origin `Cache-Control` headers. Static pages already send
  `s-maxage=31536000`.
- **Caching → Crawler Hints** (optional): lets Cloudflare notify search engines
  when content changes.
- **DNS**: add Google Search Console's TXT verification record, then submit
  `https://websetu.live/sitemap.xml` in Google Search Console and Bing
  Webmaster Tools.

R2 incremental caching is not enabled because R2 has to be switched on for the
account first. It is not required for this static marketing site; see
`open-next.config.ts`.

### Verify

```bash
SEO_BASE_URL=https://websetu.live npm run seo:audit
SEO_BASE_URL=https://websetu.sagarbishtz589.workers.dev npm run seo:audit
```

Then send one real enquiry and confirm delivery, subject line and `Reply-To`.

## Content data

- `data/site.json` — identity, contact details, navigation, page copy
- `data/services.json` — 12 services, plans, FAQs and metadata
- `data/blogs.json` — 6 articles, metadata and local images
- `data/legal.json` — legal page copy
- `data/home.json` — home page sections
- `data/testimonials.json` — testimonials

Changing `identity.siteUrl` in `data/site.json` updates canonicals, Open Graph
URLs, schemas, `robots.txt`, `sitemap.xml` and the RSS feed.
# websetu
