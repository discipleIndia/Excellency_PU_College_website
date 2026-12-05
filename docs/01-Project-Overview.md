# 01 · Project Overview

## 1. Purpose
The official website of **Excellency PU College**, Kodegehalli Main Road, Bengaluru — an initiative of the
**Vishwa Manava Trust ®**, affiliated to the Department of Pre-University Education (DPUE), Karnataka
(College Code **AN-1079**), academically powered by Disciples India Educational Resources Pvt. Ltd.

The site must:
1. Present the college, trust, leadership, programmes and integrated courses professionally.
2. Generate admission leads (welcome popup, enquiry and application forms).
3. Run a free online **Scholarship Test** and store candidates and scores.
4. Rank well in search engines for PU admissions in Bengaluru.
5. Be hosted free of cost on **GitHub Pages** at **https://excellencypucollege.com**.

## 2. Scope
| In scope | Out of scope (future) |
|---|---|
| Public informational website (21 pages) | Student / parent login portal |
| Lead, enquiry, application and scholarship-test data capture to Google Sheets | Online fee payment |
| Scholarship test with instant result | Proctored / question-bank-randomised exams |
| SEO, responsive design, accessibility | CMS / admin panel (content is edited in `src/data/*.js`) |

## 3. Stakeholders
| Role | Interest |
|---|---|
| Director (K M Shivaprasad) | Owner; approves content; receives leads |
| Admission office | Works the Google Sheet (leads, enquiries, test results) |
| Students & parents | Information, enquiry, scholarship test |
| Vishwa Manava Trust / Advisory Board | Institutional presence |
| Developer / maintainer | Builds, tests and deploys |

## 4. Sitemap
```
/                                Home (hero, five E's motto, programmes, courses, scholarship, notices, map)
├── /about/trust                 About Trust (trustees table, objectives, registered office)
├── /about/college               About College (motto, vision, mission, objectives, values, promise)
├── /about/advisory-board        College Advisory Board (8 members)
├── /about/director              Director's Message (+ LinkedIn)
├── /about/principal             Principal's Message
├── /academics/science           Science: PCMB, PCMC + chapter-wise syllabus
├── /academics/commerce          Commerce: EBAC + chapter-wise syllabus
├── /academics/faculty/science   Science faculty (profiles to be added)
├── /academics/faculty/commerce  Commerce faculty (profiles to be added)
├── /courses                     Integrated courses index
│   └── /courses/{jee|neet|cet|ipmat|cuet|ca}
├── /admissions                  Apply Now: application form, process, eligibility, documents, dates
├── /campus                      Campus Life: facilities (+ gallery when photos are added)
├── /scholarship-test            Scholarship Test (details → 15-min test → result)
└── /contact                     Contact details, enquiry form, Google Map + directions
```
Old URLs (`/test`, `/about/chairman`, `/about/history`, `/about/management`, `/facilities`, `/gallery`, …) redirect
to their new pages.

## 5. Technology
| Layer | Choice | Why |
|---|---|---|
| UI | React 19 + React Router 7 | Component model, mature ecosystem |
| Build | Vite 8 | Fast builds, SSR build for pre-rendering |
| Rendering | Static pre-rendering (SSG) + hydration | Full HTML for search engines; SPA speed for users |
| Styling | Hand-written CSS with design tokens | No framework weight; consistent brand |
| Icons | lucide-react (tree-shaken) + inline brand SVGs | Lightweight, consistent |
| Data capture | Google Apps Script web app → one Google Sheet (3 tabs) | Free, familiar to staff |
| Tests | Vitest + Testing Library + jsdom | Fast unit/component tests |
| Hosting | GitHub Pages (branch `gh-pages`) + custom domain | Free, HTTPS, reliable |
