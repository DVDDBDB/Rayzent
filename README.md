# RayzentLabs — rayzentlabs.com

The RayzentLabs company website: an AI-native digital product studio presenting its
services, AI capabilities and a fully documented project portfolio.

Built with **Next.js 15 (App Router)**, **React 19** and **TypeScript**, with no UI
framework — the whole design system lives in one stylesheet.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build && npm start   # production
```

## Pages

| Route | What it covers |
| --- | --- |
| `/` | Intro, AI tagline, services overview, featured projects, process, CTA |
| `/about` | Company introduction, vision, mission, focus areas, values, process |
| `/ai-solutions` | AI websites, AI apps, automation, integrations, AI-assisted UI/UX, custom AI |
| `/web-development` | Responsive sites, business sites, SaaS platforms, AI sites, web apps |
| `/app-development` | Android & iOS, AI mobile apps, custom apps, interfaces, API integrations |
| `/portfolio` | All case studies |
| `/portfolio/[slug]` | Full case study: features, AI features, AI tools, tech, UI/UX, process, screenshots, results |
| `/ai-tools` | The AI stack, grouped by models, development, design, automation, delivery |
| `/services` | All eight services with deliverables, plus the engagement process |
| `/contact` | Project enquiry form, email, details, social links |

`/sitemap.xml` and `/robots.txt` are generated from the same data.

## Project structure

```
app/
  layout.tsx              root layout, fonts, metadata, Organization schema
  page.tsx                homepage
  globals.css             the entire design system
  icon.svg                favicon
  api/contact/route.ts    enquiry endpoint (see "Contact form" below)
  <section>/page.tsx      one folder per page
  portfolio/[slug]/       generated case-study pages
components/               Navbar, Footer, Logo, CTA, ProjectRow, ContactForm, Reveal, …
data/
  company.ts              name, contact details, navigation, social links, stats
  services.ts             the eight services
  capabilities.ts         AI / web / app capability lists, FAQs, process, values
  projects.ts             the portfolio — the file you will edit most
  ai-tools.ts             AI tools & technologies, grouped by stage
public/
  logo.svg                full logo (mark + wordmark)
  logo-mark.svg           mark only
  projects/*.svg          project preview mockups
```

**All copy lives in `data/`.** Pages render it — you rarely need to touch a `.tsx` file
to change content.

## Before you launch — checklist

1. **Contact details** — `data/company.ts`: replace `[ADD PHONE NUMBER]` and every
   `[ADD ... URL]` social link. Confirm `hello@rayzentlabs.com` is a mailbox you read.
2. **Project links and metrics** — `data/projects.ts`: replace the `[ADD LIVE URL]`,
   `[ADD DEMO URL]` and `[ADD YOUR METRIC …]` placeholders. The metric lines are
   deliberately blank rather than invented — fill them with numbers you can stand behind.
3. **Screenshots** — drop real captures into `public/projects/` and point the
   `cover` / `screenshots` paths at them. The bundled SVGs are representative mockups,
   not screenshots of the live products.
4. **Verify the case-study copy.** Each project's features, AI tools and technology lists
   were written from the project brief. Read them through and correct anything that does
   not match what you actually built and shipped.
5. **Contact form delivery** — see below.
6. **Social preview image** — add `public/og-image.png` (1200×630) and reference it in
   `app/layout.tsx` under `openGraph.images`.

## Contact form

`POST /api/contact` sends enquiries by email once these environment variables are set
(`.env.local` locally, project settings on your host):

```
RESEND_API_KEY=re_xxxxxxxx
CONTACT_TO=hello@rayzentlabs.com
CONTACT_FROM=website@rayzentlabs.com   # must be on a verified sender domain
```

Until then the endpoint returns `501` and the form falls back to opening the visitor's
mail client with the enquiry pre-filled, so **no enquiry is silently lost**. Any other
email provider works — swap the `fetch` call in `app/api/contact/route.ts`.

## Adding a project

Append an object to `projects` in `data/projects.ts`. Every field is typed, so your editor
will tell you what is missing. The portfolio index, the case-study page, the sitemap and
the homepage stats all update automatically.

## Brand

| Token | Value | Use |
| --- | --- | --- |
| Violet | `#7C5CFF` | Primary brand, gradients |
| Blue | `#5B8BFF` | Gradient midpoint |
| Cyan | `#22D3EE` | Accents, links, eyebrows |
| Background | `#06070C` | Page background |
| Surface | `#0C0E16` | Cards and panels |

Type: **Space Grotesk** (display), **Plus Jakarta Sans** (body), **JetBrains Mono**
(labels). Loaded from Google Fonts in `app/layout.tsx`.

The logo is an `R` monogram whose leg emits a ray toward a node — the "rayz" in
RayzentLabs, and a nod to signal and intelligence. `public/logo.svg` sets the wordmark in
live text; outline it if you need pixel-identical rendering in tools without the font.

## Deploy

Deploys to Vercel with no configuration. For a VPS or Hostinger-style host, run
`npm run build && npm start` behind a reverse proxy, with the environment variables above set.
