# Excellency PU College — Website

Official website of **Excellency PU College**, Kodegehalli Main Road, Bengaluru
(Vishwa Manava Trust ® · DPUE College Code AN-1079) — **https://excellencypucollege.com**

React 19 + Vite 8, statically pre-rendered for SEO, hosted on GitHub Pages (deploy from the `gh-pages` branch).
Form data (welcome popup, enquiries/applications, scholarship test) is stored in **one Google Sheet** with three tabs
through **one Google Apps Script**.

## Quick start
```powershell
npm install
```
```powershell
npm run dev
```
Open http://localhost:5173.

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm test` | Runs the automated test suite (138 tests) |
| `npm run build` | Production build + pre-render 21 pages, redirects, 404, sitemap, robots |
| `npm run preview` | Serves the production build at http://localhost:4173 |
| `npm run deploy` | Tests → build → publish `dist/` to the `gh-pages` branch (custom domain included) |

## Configure
1. Copy `.env.example` to `.env` and paste your Google Apps Script URL into `VITE_SHEET_ENDPOINT`
   (see [docs/09-Deployment.md](docs/09-Deployment.md#2-connect-google-sheets-one-sheet-three-tabs)).
2. Edit content in `src/data/site.js` — lines marked `TODO` still need real details
   (principal's name/message, director's own message & photo, exact map coordinates, Facebook/YouTube links,
   notices/dates, faculty, campus photos).

## Where things are
| What | File |
|---|---|
| Text, contact details, trust, advisory board, menu, notices | `src/data/site.js` |
| Integrated courses (order = menu order) | `src/data/courses.js` |
| Chapter-wise syllabus | `src/data/syllabus.js` |
| Scholarship test questions & time | `src/data/quiz.js` |
| School list for the test | `public/data/schools.json` |
| Page titles & Google descriptions | `src/data/seo.js` |
| Colours & fonts | top of `src/styles/global.css` |
| Google Sheets script | `google-apps-script/Code.gs` |

## Documentation
Full project documentation is in [`docs/`](docs/README.md): overview, requirements (functional & non-functional),
high-level and low-level design, security, feature guide, agile process, testing, and deployment/operations.
Release notes: [CHANGELOG.md](CHANGELOG.md).

## Deploy (summary)
```powershell
npm run deploy
```
GitHub → Settings → Pages → *Deploy from a branch* → `gh-pages` / `(root)`; Custom domain `excellencypucollege.com`;
Enforce HTTPS. Details and DNS records: [docs/09-Deployment.md](docs/09-Deployment.md).

---
School names © OpenStreetMap contributors (ODbL). Stock photography: Unsplash.
