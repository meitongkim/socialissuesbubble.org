# Social Issues Bubble (SIB°) — website

The public website for **Social Issues Bubble**, at <https://socialissuesbubble.org>.

Built with **Next.js 16 (App Router)**, **React 19** and **TypeScript**, hosted on **Vercel**, with **Vercel Web Analytics**. The design is the SIB° design system from the Claude Design prototype: same fonts, colours, layouts, artwork and animations.

---

## Quick start

Requirements: Node.js 20.9 or newer (22 recommended, see `.nvmrc`) and npm.

```bash
npm install
cp .env.example .env.local   # optional; the defaults work
npm run dev                  # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | Local development server with hot reload |
| `npm run build` | Production build (what Vercel runs) |
| `npm start` | Serve the production build locally |
| `npm run typecheck` | TypeScript check without building |

---

## Deploying

### 1. Put the code on GitHub

```bash
git init
git add .
git commit -m "SIB° website: Next.js + Vercel"
git branch -M main
git remote add origin https://github.com/<your-account>/<repo>.git
git push -u origin main
```

`.gitignore` already leaves out `node_modules`, `.next`, `.vercel` and any `.env*` file except `.env.example`.

### 2. Import the repository into Vercel

1. In Vercel, choose **Add New → Project** and import the GitHub repository.
2. The framework is detected as **Next.js**. Keep the default build command (`npm run build`) and output settings.
3. Environment variables (optional, Settings → Environment Variables):
   - `NEXT_PUBLIC_SITE_URL` = `https://socialissuesbubble.org` (Production). This is already the default.
   - `NEXT_PUBLIC_SIB_PREVIEW` = `true` on **Preview** only, if you want preview deployments to show editor tools and held pages.
4. Deploy. Every push to `main` deploys to production; every other branch or pull request gets its own preview URL.

### 3. Turn on Web Analytics

The `<Analytics />` component from `@vercel/analytics/next` is already in the root layout (`src/app/layout.tsx`). In the Vercel project, open **Analytics** and click **Enable**. Page views start appearing after the next deployment. Content blockers stop some visits being counted.

Locally, the analytics script (`/_vercel/insights/script.js`) shows up as a 404 in the browser console. That is expected: Vercel only serves it on deployed sites.

### 4. Connect the Porkbun domain

1. In Vercel: **Settings → Domains → Add** `socialissuesbubble.org`, then add `www.socialissuesbubble.org` and set it to redirect to the apex domain.
2. Vercel then shows the DNS records it needs. In Porkbun, under **Domain Management → DNS**, add them exactly as shown. They are typically:
   - `A` record, host blank (`@`), pointing to the IP address Vercel gives you (often `76.76.21.21`).
   - `CNAME` record, host `www`, pointing to the target Vercel gives you (often `cname.vercel-dns.com`).
   Remove any Porkbun parking or URL-forwarding records for the same hosts first.
3. Wait for Vercel to show **Valid Configuration**. HTTPS certificates are issued automatically.

The canonical address in the code is `https://socialissuesbubble.org` (no www). In Vercel → Settings → Domains, make `socialissuesbubble.org` the primary domain and redirect `www` to it. If you would rather keep `www` as the main address, set `NEXT_PUBLIC_SITE_URL=https://www.socialissuesbubble.org` instead, so canonical links and the sitemap match.

### 5. Set up email for the new addresses

The site now lists these addresses. They only work once email is set up for the domain (for example Porkbun email forwarding, or a mail host such as Google Workspace or Zoho). Add the mail provider's `MX` and `TXT` (SPF/DKIM) records in Porkbun alongside the Vercel records.

| Purpose | Address |
|---|---|
| General | hello@socialissuesbubble.org |
| Editorial | editorial@socialissuesbubble.org |
| Submissions | submissions@socialissuesbubble.org |
| Partnerships | partnerships@socialissuesbubble.org |
| Newsletter | newsletter@socialissuesbubble.org |
| Competitions | competitions@socialissuesbubble.org |
| Recruitment | careers@socialissuesbubble.org |
| Privacy | privacy@socialissuesbubble.org |

The addresses live in one place, `src/lib/site.ts` (`CONTACT`).

---

## How the project is organised

```
src/
  app/                    Routes (App Router). One folder per URL.
    layout.tsx            Root layout: fonts, styles, theme script, site shell, <Analytics />
    page.tsx              Homepage
    <page>/page.tsx       Fixed pages (/about, /contact, …)
    articles/[slug]/      Essays and articles      → /articles/spirituality
    topics/[slug]/        Topic pages              → /topics/healthcare
    contributors/[slug]/  Contributor profiles     → /contributors/harman
    research/[slug]/      Research briefs (none published yet)
    podcast/[slug]/       Podcast episodes (none published yet)
    not-found.tsx         404 page
    error.tsx             Error page (inside the site's header and footer)
    global-error.tsx      Last-resort error page
    sitemap.ts            /sitemap.xml
    robots.ts             /robots.txt
    manifest.ts           /manifest.webmanifest
    icon.svg, favicon.ico, apple-icon.png
  components/
    SiteShell.tsx         Header, footer, search; in-site navigation and old-link redirects
    SitePage.tsx          Renders a page with the design system
    hero/                 Homepage hero: The Issue Universe 2.0 (see below)
  content/
    catalog.js            Topics, categories, contributors and publications
    library.js            Essay text and policy pages
    topic-descriptions.ts One-line topic descriptions for the Issue Universe
  legacy/
    sib-ds.js             The SIB° design system components (Button, IssueMap, Footer, …)
    site.js               The SIB° page components (Home, About, Article, Contact, …)
  lib/
    site.ts               Site URL, contact addresses, social links, preview flag
    routes.ts             URL table, page titles and descriptions, held pages
    seo.ts                Metadata, canonical URLs, Open Graph and Twitter cards
    links.ts              Turns the design system's `#about` links into real URLs
  styles/
    sib.css               The SIB° design system stylesheet (unchanged)
    hero.css              Styles for the new homepage hero
    base.css              Page resets and small additions
public/
  img/                    All artwork (WebP)
  og/                     Link-preview images (default + one per essay)
  icon-*.png              App icons
```

### About `src/legacy`

The page and design-system components were ported from the prototype as they were, so the visual identity, layouts and animations stay exactly the same. They are JavaScript modules written with `React.createElement` (`h(...)`), with TypeScript declarations next to them. Everything new is TypeScript: the routes, layout, metadata, routing helpers and the hero components. Converting the legacy modules to TSX can be done one component at a time later. It is not needed for deployment.

Links in the legacy code are still written as `#about` or `#topic-climate`. `src/lib/links.ts` rewrites them to `/about` and `/topics/climate` when the page renders, so nothing in those files needs editing. Old shared links such as `socialissuesbubble.org/#about` redirect to the new URL.

### Adding content

- **A new essay:** add its text to `REAL_ESSAYS` in `src/content/library.js`, add an entry to `PUBS` in `src/content/catalog.js`, and add artwork to `public/img/` (`cover-<id>-800.webp`, `-1536.webp`, `-card-560.webp`, `-card-1024.webp`). Optionally add a 1200×630 `public/og/<id>.jpg` for link previews. The essay then appears in the archive, on its topic pages, in the Issue Universe, in search and in the sitemap.
- **Topic descriptions:** edit `src/content/topic-descriptions.ts`. These lines are draft editorial copy; review them before launch.
- **Page titles and descriptions for search and sharing:** `STATIC_PAGES` in `src/lib/routes.ts`.

---

## Homepage hero: The Issue Universe 2.0

The components are in `src/components/hero/`:

| Component | Role |
|---|---|
| `HomeHero` | Composes the hero and holds the selection and filter state |
| `HeroHeadline` | Two-line headline that fills the width on desktop (fluid `clamp()` sizing in container units) and wraps naturally on phones |
| `IssueUniverse` | The interactive SVG map, the topic chips and keyboard control |
| `IssueBubble` | One topic bubble (an SVG button) |
| `IssueConnections` | The lines between topics |
| `IssueLegend` | Category filter, reset control and key |
| `TopicDiscoveryPanel` | The selected topic: description, connections, perspectives, research, podcast and a link to the topic page |
| `EditorialPreviewStrip` | Read / Explore / Listen / Participate entry points under the hero |

All data is real: a bubble's size is the number of pieces published on that topic, and two topics are joined only where a publication is tagged with both (`universe-data.ts`). Topics with nothing published yet are drawn with a dashed outline and say "0 pieces". Formats with no content show an honest empty state.

Accessibility: every bubble is a keyboard-focusable button (Tab, the arrow keys to move to the nearest bubble, Enter or Space to select, Escape to reset) with a descriptive label. Phones and tablets also get a plain list of topic buttons. Motion respects `prefers-reduced-motion`.

---

## Held pages and preview mode

`src/lib/routes.ts` lists pages that are not public yet (`HELD_PAGES`). They return a 404, are left out of the sitemap and are not linked from the site. Currently held:

- **`/essay-competition-2026`**: still has unresolved items, including the entry form URL, the rules and the confirmations flagged on the page. While it is held, the homepage's "Participate" entry links to Get involved. To publish it, resolve the items, remove it from `HELD_PAGES` and redeploy.

Set `NEXT_PUBLIC_SIB_PREVIEW=true` on a preview deployment to see held pages and the editor tools.

---

## What relies on outside services

Nothing in this project needs an API key, and there is no backend.

| Feature | How it works now | What it needs |
|---|---|---|
| Newsletter sign-up (footer) | Opens SIB°'s Substack subscribe page in a new tab | Substack (already in use) |
| Contact and volunteering forms | Open the visitor's email app with the message filled in, addressed to the right team. Nothing is stored on the site. | Working mailboxes for the new addresses |
| Ambassador and chapter applications | Link to the existing Google Forms | Google Forms. **Update the contact email shown inside those forms** to careers@ and partnerships@ |
| Essay competition entries | No form linked yet (page held) | A form URL once ready |
| Web Analytics | `@vercel/analytics` | Enable Analytics in the Vercel project |
| Search | Runs in the browser over the site's own content | Nothing |

---

## Content to check before launch

- The homepage ticker and "Join us" card still say the Founding Ambassador Programme closes on **20 November 2026**, which has passed. Update the text in `src/legacy/site.js` (search for "20 November").
- Topic descriptions in `src/content/topic-descriptions.ts` are draft copy.
- Research briefs, podcast episodes and The SIB Review are shown as "coming soon" with sample artwork, as in the prototype.

---

## Checks done for this release

- `npm run build` passes (55 routes pre-rendered).
- Every page loads in Chrome with no console errors (apart from the analytics script, which only exists on Vercel).
- Navigation, map selection, filtering, keyboard control, dark mode and old `/#name` links were tested in a browser.
- No horizontal scrolling at 390, 820, 1280 or 1440 px.
