
# Gani — Portfolio Website Plan

A premium, dark-mode-default, SaaS-inspired portfolio for Gani (Performance Marketing Specialist & MarTech Enthusiast) serving both recruiters and freelance clients.

## Scope & assumptions
- Single-page-first with additional routes (multi-page React Router).
- All copy is placeholder-realistic (rooted in the numbers you gave: ₹10Cr+, 20+ brands, 100+ campaigns, 93 leads/26 days). You'll swap real bios/case-study details later.
- Blog is a stub list (3–4 placeholder posts, no CMS). Resume is a downloadable placeholder PDF link.
- Calendly/WhatsApp/LinkedIn/email = placeholder URLs you fill in.
- No backend for the contact form in v1: it validates client-side (zod) and opens a mailto or logs. If you want submissions stored, we enable Lovable Cloud in a follow-up.
- Pricing tiers Starter / Growth / Scale / Enterprise with indicative price ranges (marked "starting from").

## Design language
- Dark mode default (light not toggled — keeps it focused).
- Palette: near-black background (#0A0A0F), elevated glass surfaces, single vibrant accent (electric violet → cyan gradient), muted foreground.
- Typography: display font Space Grotesk (headings), body Inter (kept for readability, paired distinctively).
- Glassmorphism cards, soft gradient blobs, hairline borders, generous spacing, rounded-2xl.
- Sticky glass nav, animated timeline, brand marquee, subtle fade-in/scale-in on scroll, prefers-reduced-motion respected.
- All colors as HSL tokens in `index.css`; button/card variants extended in shadcn.

## Routes (`src/App.tsx`)
- `/` Home
- `/about`
- `/experience`
- `/case-studies` + `/case-studies/:slug`
- `/services`
- `/blog` + `/blog/:slug`
- `/contact`
- `/resume` (embedded viewer + download)
- `*` NotFound

## Home sections
1. Sticky glass nav (logo · About · Experience · Case Studies · Services · Blog · Contact · [Hire Me] [Work With Me])
2. Hero — headline "Scaling Businesses Through Data-Driven Performance Marketing", sub-headline, dual CTA (Hire Me / Work With Me), availability badge, ambient gradient
3. Stat strip (₹10Cr+ · 20+ · 100+ · 93 leads/26d) with count-up
4. Journey selector — two large cards: "I'm a Recruiter" → /resume · /experience · /about ; "I'm a Business" → /services · /case-studies · /contact
5. Brand marquee (logo placeholders, infinite scroll)
6. Featured case studies (3 cards)
7. Services overview (4 pillars)
8. Testimonials (glass carousel)
9. Skills matrix (tabs: Ads · Analytics · CRO · Marketing · Tools)
10. Certifications strip
11. Featured blog posts (3)
12. FAQ accordion
13. Final CTA band
14. Footer (privacy · accessibility · socials)

## Sub-page highlights
- **About**: story, philosophy, industries served, values.
- **Experience**: animated vertical timeline (roles, achievements, recommendations pull-quotes).
- **Case Studies**: grid → detail template with Challenge / Strategy / Tracking / Optimization / Platforms / KPIs / Screenshot placeholders / Learnings / CTA.
- **Services**: 4 pricing tiers (Starter / Growth / Scale / Enterprise), process (Discover → Build → Launch → Optimize → Scale), FAQ, book-a-call CTA.
- **Blog**: card list + article template.
- **Contact**: validated form (zod), LinkedIn / Email / WhatsApp / Calendly buttons, availability badge, response-time note.
- **Resume**: hero, highlights, timeline mini, download button.

## Technical checklist
- Design tokens + gradients + shadows in `index.css`; extended in `tailwind.config.ts`.
- shadcn Button variants: `hero`, `glass`, `outline-glow`.
- Reusable `SectionHeading`, `GlassCard`, `StatCounter`, `Marquee`, `Timeline`, `PricingCard`, `TestimonialCarousel`.
- SEO: `react-helmet-async` for per-route title/description/canonical/og:*, JSON-LD Person schema on Home, Article schema on blog posts.
- `index.html` sitewide meta (title, description, OG, Twitter, Organization JSON-LD).
- `public/robots.txt` (allow all).
- `scripts/generate-sitemap.ts` + predev/prebuild hooks (empty BASE_URL until domain is set).
- Semantic HTML (`<main>`, `<nav>`, `<section>`, `<article>`, single H1/page), alt text, aria-labels on icon buttons, focus-visible rings, `h-dvh` for hero.
- Reduced motion via `motion-reduce:` variants; images `loading="lazy"` + `decoding="async"`.
- Lighthouse-friendly: no heavy libs beyond framer-motion (already useful), SVG logos, minimal images.

## Out of scope for v1 (ask before adding)
- Real CMS for blog / case studies
- Backend contact form persistence (needs Lovable Cloud)
- Analytics / cookie banner
- i18n
- Light-mode toggle

Shall I proceed to build?
