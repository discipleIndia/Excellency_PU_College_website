# 02 · Requirements

Priority: **M** = must, **S** = should, **C** = could. Every requirement is traced to its implementation and test.

## 1. Functional requirements

| ID | Requirement | Pri | Implementation | Verified by |
|---|---|---|---|---|
| FR-01 | Show the college logo (enlarged) in header, footer, popup and browser tab | M | `Logo.jsx`, `index.html` | pages.test (render), manual |
| FR-02 | Home page shows a professional photo of Indian students | M | `Home.jsx` hero, `site.js → heroImage` | pages.test "home page" |
| FR-03 | Home page renders the motto *Excellence in Learning, Ethics in Action, Empathy in Relationships, Entrepreneurship in Thinking, Evolution in Growth* interactively | M | `FiveE.jsx` (auto-advancing, hover/click/keyboard) | components.test `<FiveE>`, data.test motto |
| FR-04 | About menu: About Trust, About College, Advisory Board, Director's Message, Principal's Message | M | `site.js → navLinks`, `About.jsx` | data.test, pages.test |
| FR-05 | About Trust: history, founding trustees table, 8 objectives, commitment, registered office | M | `site.js → trust`, `About.jsx → Trust` | pages.test "trust page" |
| FR-06 | About College: motto, vision, mission, 5 objectives, 5 core values, institutional promise | M | `site.js → college, fiveE` | pages.test "about college" |
| FR-07 | Advisory Board with 8 members and designations | M | `site.js → advisoryBoard` | data.test, pages.test |
| FR-08 | Director's message with LinkedIn profile | M | `people.director` | pages.test |
| FR-09 | Integrated Courses in order: IIT-JEE, NEET, CET, IPMAT, CUET, CA Foundation, each with its own page | M | `courses.js`, `Courses.jsx` | data.test order, pages.test |
| FR-10 | Academics menu with Science / Commerce syllabus and Faculty pages per stream | M | `Academics.jsx`, `Faculty.jsx` | pages.test |
| FR-11 | Selecting a combination/subject displays its chapter-wise I & II PUC syllabus | M | `Academics.jsx`, `syllabus.js` | pages.test "academics" |
| FR-12 | "Online Test" renamed **Scholarship Test** | M | nav, route `/scholarship-test` | data.test, pages.test |
| FR-13 | Scholarship test collects: full name*, mobile*, email (optional), father's name*, father's mobile*, school* | M | `ScholarshipTest.jsx → validateCandidate` | pages.test "scholarship test" |
| FR-14 | School field: search with dropdown suggestions from a Bengaluru school list; "Others" lets the candidate type a school | M | `SchoolSelect.jsx`, `public/data/schools.json` (1,202 schools) | components.test `<SchoolSelect>` |
| FR-15 | Timed test (15 Q / 15 min), auto-submit, palette, instant result, section scores, answer review | M | `ScholarshipTest.jsx`, `lib/quiz.js` | quiz.test, pages.test |
| FR-16 | Test result stored in Google Sheet ("Scholarship Test" tab) | M | `submitToSheet('test')`, `Code.gs` | api.test, manual end-to-end |
| FR-17 | Welcome popup (name, mobile, email (optional), purpose) re-appears every 30 s until submitted; stored in Google Sheet | M | `LeadPopup.jsx` | components.test `<LeadPopup>` |
| FR-18 | Popup links to the Scholarship Test page | M | `LeadPopup.jsx → .lead__scholar` | components.test |
| FR-19 | Admissions removed from the menu; reachable via **Apply Now**; includes an application form | M | `navLinks`, `Admissions.jsx` | data.test, pages.test |
| FR-20 | Campus Life without images until real photos are provided | M | `Campus.jsx`, `gallery = []` | pages.test "campus" |
| FR-21 | Footer shows both emails: director@excellencypucollege.com, excellencypucollege@gmail.com | M | `site.contact.emails`, `Footer.jsx` | pages.test footer |
| FR-22 | Google Map with "Get directions" (home, contact, footer) | M | `site.contact.mapEmbed / directions` | pages.test, data.test |
| FR-23 | Instagram removed from header; footer shows Instagram, Facebook, YouTube (links added later) | M | `Header.jsx`, `Social.jsx` | pages.test, components.test |
| FR-24 | Contact page with enquiry form saved to "Contact Enquiries" | M | `Contact.jsx`, `EnquiryForm.jsx` | components.test |
| FR-25 | All form data stored in ONE Google Sheet via ONE Apps Script | M | `google-apps-script/Code.gs` | manual (`testSubmissions`) |
| FR-26 | Old URLs keep working (redirect) | S | `seo.js → redirects`, pre-rendered redirect pages | pages.test redirects |
| FR-27 | Careers page: Teaching Staff / Non-Teaching Staff sections open the same application form with a category check box (one or both) | M | `Careers.jsx`, `site.js → careers` | careers.test |
| FR-28 | Career form: name, mobile, email, date of birth, qualification, experience, current location, résumé upload (PDF/DOC/DOCX ≤ 2 MB) | M | `Careers.jsx → validateCareer, resumeError` | careers.test |
| FR-29 | Career applications stored in the "Career Applications" tab; résumés saved to a private Google Drive folder, linked in the sheet | M | `Code.gs → saveResume_` | manual (`testSubmissions`) |
| FR-30 | Paragraphs of 4+ lines are justified; shorter text, addresses and centred text are not | S | `JustifyLongText.jsx` | justify.test |
| FR-31 | Advisory Board members can show a photo and LinkedIn profile (K. M. Shivaprasad added) | M | `site.js → advisoryBoard`, `About.jsx` | pages.test |
| FR-32 | Welcome popup shows a large, high-contrast Scholarship Test card | M | `LeadPopup.jsx`, `.lead__scholar` | components.test |

## 2. Non-functional requirements

| ID | Category | Requirement | How it is met |
|---|---|---|---|
| NFR-01 | Responsiveness | Works on phones (≥ 320 px), tablets, laptops and large desktops, portrait & landscape | Fluid grid, `clamp()` type, breakpoints at 350 / 640 / 760 / 960 / 1180 / 1240 / 1360 / 1600 px; mobile drawer menu; touch targets ≥ 44 px |
| NFR-02 | Performance | First content visible without JavaScript; small payload | Pre-rendered HTML, ~120 KB gzipped JS, lazy-loaded map & images, school list fetched only on the test page, `fetchpriority=high` hero |
| NFR-03 | SEO | Each page indexable with unique title/description, canonical URL, sitemap, structured data | `seo.js`, `scripts/prerender.mjs` (per-page HTML, JSON-LD `EducationalOrganization` + `BreadcrumbList`, `sitemap.xml`, `robots.txt`, Open Graph/Twitter image) |
| NFR-04 | Accessibility | WCAG 2.1 AA intent | Semantic landmarks, skip link, labelled fields, ARIA combobox/tabs/dialog, focus styles, keyboard support, reduced-motion support, colour contrast |
| NFR-05 | Security | No secrets in the repository; abuse-resistant data endpoint | See [05-Security](05-Security.md): `.env` + `.gitignore`, CSP, honeypot, client & server validation, rate limit, formula-injection guard |
| NFR-06 | Privacy | Collect only what is needed; no tracking cookies | No analytics/cookies; `localStorage` holds only the visitor's own popup answers |
| NFR-07 | Reliability | Build fails rather than publishing a broken site | `npm run deploy` runs all tests and the build first; pre-render throws on empty pages |
| NFR-08 | Maintainability | Non-developers can change text | All content in `src/data/*.js` with comments and `TODO` markers |
| NFR-09 | Compatibility | Latest 2 versions of Chrome, Edge, Safari, Firefox; Android & iOS browsers | ES2020 target, standard CSS |
| NFR-10 | Cost | ₹0 hosting | GitHub Pages + Google Sheets |
