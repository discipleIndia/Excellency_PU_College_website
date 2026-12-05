# Changelog

## 2.0.0 — 2026-12-05
### Added
- About Trust (Vishwa Manava Trust: history, founding trustees, objectives, registered office).
- About College rewritten from the Vision / Mission / Values document; College Advisory Board (8 members).
- Interactive **Five E's** institution motto on the home page and About College.
- Integrated courses **CET (KCET)** and **CUET**; menu order IIT-JEE, NEET, CET, IPMAT, CUET, CA Foundation.
- **Scholarship Test** (renamed from Online Test): father's name & mobile, optional email, searchable school list
  (1,202 Bengaluru schools) with "Others".
- Scholarship link in the welcome popup; application form on the Admissions page (Apply Now).
- Academics menu with Science / Commerce pages and Faculty pages per stream.
- Home "Visit us" map; Google Maps directions in home, contact and footer; second email in footer/contact;
  Facebook & YouTube footer icons (links to be added).
- SEO: per-page pre-rendered HTML, canonical URLs, Open Graph/Twitter image, JSON-LD, sitemap.xml, robots.txt, web manifest.
- Security: CSP, honeypots, rate limits, server-side validation, `.env` for the endpoint, hardened `.gitignore`.
- 135 automated tests; full documentation in `docs/`; custom domain `excellencypucollege.com`.

### Changed
- Larger logo; Indian students photography; HashRouter → clean URLs (`/about/trust/`); responsive overhaul
  (320 px → 1920 px+); Director's Message title; Apps Script v2 (new *Scholarship Test* tab).

### Removed
- Admissions tab from the menu (still reachable via Apply Now); Instagram icon from the header; stock photos from
  Campus Life; History and Management pages (redirected).

## 1.x — 2026-12
- Initial website, integrated courses, syllabus viewer, welcome popup and aptitude test with Google Sheets,
  About Director with LinkedIn, Instagram.
