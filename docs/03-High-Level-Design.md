# 03 · High-Level Design

## 1. Architecture

```mermaid
flowchart LR
  subgraph Browser["Visitor's browser"]
    HTML["Pre-rendered page HTML<br/>(dist/&lt;page&gt;/index.html)"] --> JS["React app (hydrated)"]
    JS -->|"school list (on demand)"| SJ["/data/schools.json"]
    JS -->|"localStorage: popup answered?"| LS[(localStorage)]
  end
  subgraph GH["GitHub Pages (gh-pages branch)<br/>excellencypucollege.com"]
    HTML
    SJ
  end
  JS -- "POST text/plain JSON<br/>(reply {ok, error} read)" --> GAS["Google Apps Script<br/>Web App (doPost)"]
  GAS --> SHEET[("Google Sheet<br/>• Website Leads<br/>• Contact Enquiries<br/>• Scholarship Test")]
  JS -. "iframe / link" .-> MAPS["Google Maps"]
  JS -. "images" .-> UNS["images.unsplash.com"]
```

* **Static site, no server.** Every page is generated at build time and served by GitHub Pages over HTTPS.
* **Write-only data channel.** The browser can only *append* rows through the Apps Script; nothing can be read back.
* **Single source of truth for content** in `src/data/`; for SEO in `src/data/seo.js`.

## 2. Build & release pipeline

```mermaid
flowchart LR
  A["npm run deploy"] --> B["npm test<br/>(135 tests)"]
  B --> C["vite build<br/>(client bundle)"]
  C --> D["vite build --ssr<br/>(entry-server)"]
  D --> E["scripts/prerender.mjs<br/>21 pages + redirects + 404<br/>+ sitemap + robots"]
  E --> F["gh-pages → push dist/<br/>to branch gh-pages<br/>(+ CNAME, .nojekyll)"]
  F --> G["GitHub Pages serves<br/>excellencypucollege.com"]
```
Any failing test or empty page stops the release.

## 3. Runtime request flow (first visit)

1. Browser requests `https://excellencypucollege.com/courses/neet/` → GitHub Pages returns pre-rendered HTML
   (content, title, meta, JSON-LD visible immediately — also to search engines).
2. The JS bundle loads; `main.jsx` checks `#root[data-path]` matches the URL and **hydrates** (otherwise renders fresh).
3. Further navigation is client-side (React Router) — no page reloads; `RouteEffects` updates title/meta/canonical.
4. After 2.5 s the welcome popup appears (unless already answered or on a form page).

## 4. Major components

| Layer | Component | Responsibility |
|---|---|---|
| Shell | `App.jsx` | Routes, redirects, per-route SEO updates, skip link |
| | `Header.jsx` | Top bar, enlarged logo, desktop dropdowns / mobile drawer, Apply Now |
| | `Footer.jsx` | Links, contact (2 emails), social icons, directions |
| | `LeadPopup.jsx` | Lead capture modal, 30 s re-prompt, scholarship link |
| Pages | `Home`, `About`, `Academics`, `Faculty`, `Courses`, `Admissions`, `Campus`, `ScholarshipTest`, `Contact`, `NotFound` | Page content |
| Shared UI | `FiveE`, `SchoolSelect`, `EnquiryForm`, `PageHero`, `SectionHeading`, `Reveal`, `Media`, `Icon`, `Social`, `CtaBand` | Reusable building blocks |
| Logic | `lib/api.js`, `lib/quiz.js` | Validation, submission, scoring (pure & tested) |
| Data | `data/site.js`, `courses.js`, `syllabus.js`, `quiz.js`, `seo.js` | Content & SEO configuration |
| Build | `entry-server.jsx`, `scripts/prerender.mjs` | Static generation |
| Backend | `google-apps-script/Code.gs` | Validate & append to the sheet |

## 5. Deployment view
| Item | Value |
|---|---|
| Source branch | `main` (source code) |
| Publish branch | `gh-pages` (generated `dist/`) |
| Pages setting | *Deploy from a branch* → `gh-pages` / `(root)` |
| Domain | `excellencypucollege.com` (apex A/AAAA records → GitHub Pages), `www` CNAME → `<user>.github.io` |
| HTTPS | GitHub-managed certificate, "Enforce HTTPS" on |

## 6. Key design decisions (ADR summary)
| # | Decision | Alternatives | Reason |
|---|---|---|---|
| 1 | Pre-render every route (SSG) and hydrate | HashRouter SPA (v1), SPA + 404 trick | Hash URLs and 404-status pages are poorly indexed; SSG gives real 200 pages with unique meta |
| 2 | Folder-per-page (`/about/trust/index.html`) with trailing-slash canonicals | `about/trust.html` | Predictable on GitHub Pages; no duplicate-content issues |
| 3 | Google Sheets via Apps Script | Firebase, form services | Free, staff already use Google; one sheet with tabs |
| 4 | OpenStreetMap-derived school list as static JSON | Live API | Offline-safe, fast, no keys; "Others" covers gaps |
| 5 | No CSS framework | Tailwind/Bootstrap | Smaller CSS, bespoke institutional look |
