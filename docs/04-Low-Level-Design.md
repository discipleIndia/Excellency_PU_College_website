# 04 · Low-Level Design

## 1. Folder structure
```
├── index.html                  HTML template (SEO markers <!--seo-start-->…<!--seo-end-->, <!--app-html-->)
├── vite.config.js              Build (base "/") + Vitest config
├── scripts/prerender.mjs       Static generation, redirects, 404, sitemap, robots, CSP
├── google-apps-script/Code.gs  Google Sheets endpoint (doPost / doGet / setup / testSubmissions)
├── public/                     Copied as-is to the site root
│   ├── CNAME, .nojekyll        Custom domain, disable Jekyll
│   ├── data/schools.json       1,202 Bengaluru school names (© OpenStreetMap contributors, ODbL)
│   ├── Excellency_pu_college_logo.jpeg, icon-192/512.png, apple-touch-icon.png, favicon.png
│   ├── og-image.jpg            1200×630 social share image
│   └── site.webmanifest
├── src/
│   ├── main.jsx                Browser entry (hydrate or render)
│   ├── entry-server.jsx        Build-time SSR entry (render(url))
│   ├── App.jsx                 Routes + RouteEffects (SEO on navigation)
│   ├── config.js               SHEET_ENDPOINT from VITE_SHEET_ENDPOINT
│   ├── components/             Header, Footer, Logo, LeadPopup, FiveE, SchoolSelect, EnquiryForm, …
│   ├── pages/                  Home, About, Academics, Faculty, Courses, Admissions, Campus, ScholarshipTest, Contact, NotFound
│   ├── lib/api.js              Validation, sanitising, submission, visitor storage
│   ├── lib/quiz.js             Scoring helpers
│   ├── data/                   site.js, courses.js, syllabus.js, quiz.js, seo.js
│   ├── styles/global.css       Design tokens, components, responsive rules
│   ├── test/setup.js           Test environment
│   └── __tests__/              api, quiz, data, components, pages tests
└── docs/                       This documentation
```

## 2. Routing table (`App.jsx`)
| Path | Component | Notes |
|---|---|---|
| `/` | `Home` | |
| `/about/:section` | `About` | `trust · college · advisory-board · director · principal`; unknown → `/about/college` |
| `/academics/faculty/:stream` | `Faculty` | `science · commerce` |
| `/academics/:stream` | `Academics` | query `?combo=PCMB&subject=Physics` selects the syllabus |
| `/courses`, `/courses/:id` | `Courses`, `CourseDetail` | ids from `courses.js` |
| `/admissions` | `Admissions` | reached via **Apply Now** |
| `/campus` | `Campus` | gallery renders only when `gallery[]` has items |
| `/scholarship-test` | `ScholarshipTest` | |
| `/careers` | `Careers` | Teaching / Non-Teaching accordion, one shared application form |
| `/contact` | `Contact` | |
| keys of `redirects` | `<Navigate replace>` | e.g. `/test → /scholarship-test` |
| `*` | `NotFound` | |

## 3. Data models

### 3.1 Content (`src/data/site.js`)
```ts
site      { name, tagline, motto, trust, affiliation, collegeCode, logo, logoFull,
            poweredBy{name,url,address},
            contact{address, phone, phoneHref, email, emails[], website, hours, mapEmbed, directions, mapLink},
            social{instagram, facebook, youtube} }
trust     { name, established, about, deedNote, trustees[{name, role}], objectives[{icon, text}], commitment, office }
college   { vision, mission, objectives[{icon, title, text}], promise }
fiveE     [{ word, in, icon, color, value }]           // 5 items, joined = site.motto
advisoryBoard [{ name, detail, role }]                 // 8 items
people    { director{name, role, qualification, linkedin, photo, message}, principal{…} }
streams   [{ id, icon, name, summary, combinations[{code, subjects[]}], careers[], courses[] }]
faculty   { science: Faculty[], commerce: Faculty[] }  // Faculty = {name, subject, qualification, experience, photo}
navLinks  [{ to, label, children?[{to, label}] }]
```
### 3.2 Courses (`courses.js`)
`{ id, short, name, icon, color, tagline, for, about, subjects[], exams[], features[], careers[] }` — order = menu order.
### 3.3 Question bank (`quiz.js`)
`{ section, q, options[4], answer (0–3) }`, `QUIZ_MINUTES = 15`.
### 3.4 SEO (`seo.js`)
`routes[{ path, title, description, priority }]`, `redirects{ from: to }`, `getSeo(path)`, `canonicalUrl(path)`,
`organizationJsonLd`.

## 4. Google Sheet schema (one spreadsheet)

| Tab | Columns | Source |
|---|---|---|
| **Website Leads** | Timestamp · Name · Phone · Email · Purpose · Page | Welcome popup (`type: lead`) |
| **Contact Enquiries** | Timestamp · Name · Phone · Email · Purpose · Message · Page | Contact form & Admissions application (`type: enquiry`) |
| **Career Applications** | Timestamp · Name · Mobile · Email · Date of Birth · Applying For · Qualification · Experience · Current Location · Resume (Drive link) · Page | Careers page (`type: career`); the résumé (base64 `resumeData` + `resumeName`) is saved by `saveResume_` into the private Drive folder *Excellency PUC – Career Resumes* |
| **Scholarship Test** | Timestamp · Candidate Name · Mobile · Email · Father Name · Father Mobile · School · Score · Total · Percentage · Time Taken · Section-wise Score · Answers · Page | Scholarship test (`type: test`) |

Request body (POST, `Content-Type: text/plain`):
```json
{ "type": "test", "name": "Asha Kumar", "phone": "9876543210", "email": "", "fatherName": "Ravi Kumar",
  "fatherPhone": "9123456789", "school": "Kendriya Vidyalaya Hebbal", "score": 11, "total": 15,
  "percentage": "73%", "timeTaken": "09:12", "sections": "Quantitative: 3/3, …", "answers": "Q1:B✓ Q2:-✗ …",
  "page": "/scholarship-test" }
```
Free-text schools are stored as `"<name> (Other)"`.

## 5. Key components

### 5.1 `LeadPopup`
State: `show`, `done` (visitor stored), `values`, `errors`, `status (idle|sending|sent|error)`.
Timers: first open after **2.5 s**; after closing without submitting, re-open after **30 s**. Pages
`/scholarship-test`, `/contact`, `/admissions` postpone the popup. On success → `rememberVisitor()` → never shown again.

### 5.2 `SchoolSelect` (ARIA combobox)
* `loadSchools()` fetches `/data/schools.json` once (module cache; retried after failure).
* `filterSchools(list, query, limit=60)`: normalise (lower-case, strip punctuation); keep names containing **every**
  typed word; rank `startsWith(query)` → word-start match → others; alphabetical within rank.
* Keyboard: ↓/↑ move, Enter selects, Esc closes; mouse uses `onMouseDown` so focus is kept.
* The final option is always **Others – my school is not listed**; choosing it sets `value = "__other__"` and
  reveals a required free-text field.

### 5.3 `ScholarshipTest`
Stages: `intro → quiz → result`.
* `validateCandidate(values)` → errors map (email optional; phones must be valid Indian mobiles).
* `Quiz` keeps answers in state + ref; a 1 s interval decrements the timer; `left ≤ 0` auto-submits once (`finished` ref);
  `beforeunload` warns before leaving mid-test.
* On finish: `scoreAnswers`, `sectionBreakdown`, `answerKey` → `submitToSheet('test', …)` (phones normalised to 10 digits).

### 5.4 `FiveE`
`active` index; auto-advances every 4 s when motion is allowed and the pointer/focus is not inside; tabs pattern with
roving `tabIndex` and arrow keys. CSS grows the active tile (`flex-grow`) and reveals its value text.

### 5.5 `Careers`
* `validateCareer(values, file)` → errors (all fields required; age 18+ from `ageOn(dob)`; `resumeError(file)` allows
  PDF/DOC/DOCX up to 2 MB).
* Opening a category section ticks that category in the shared form state (state lives in the page, so switching
  sections keeps typed values). `fileToBase64` → `submitToSheet('career', …)`; `sanitize` passes `resumeData` untruncated.
* Apps Script limits: whole request ≤ 3 MB for `career` (20 KB for other types); decoded file ≤ 2 MB; extension whitelist.

### 5.6 `JustifyLongText`
After each navigation, resize, content change and font load, every `main p, main blockquote, .footer p, .modal p`
whose rendered height ÷ line-height ≥ 4 gets `.text-justify`; centred/right-aligned text and addresses are skipped.

### 5.7 `Reveal` (scroll animation, SSR-safe)
Renders visible by default (pre-rendered HTML is readable without JS). After mount, only elements still below the
fold switch to `reveal` (hidden) and animate in via `IntersectionObserver`.

## 6. Pre-render algorithm (`scripts/prerender.mjs`)
```
template ← dist/index.html
for seo in routes:
    html ← render(seo.path)                         # StaticRouter + renderToString
    assert len(html) ≥ 500
    page ← template
        .replace(<!--seo-start-->…<!--seo-end-->, title/description/canonical/robots/og/twitter)
        .replace(<!--head-extra-->, CSP meta + JSON-LD Organization + BreadcrumbList)
        .replace(<div id="root">, <div id="root" data-path=seo.path> + html)
    write dist/<path>/index.html
for (from, to) in redirects: write meta-refresh page (noindex, canonical → to)
write dist/404.html (noindex), dist/sitemap.xml, dist/robots.txt; delete dist-ssr/
```

## 7. Styling system
Design tokens in `:root` (navy/gold brand palette + teal/rose/violet/green accents, serif headings, Inter body,
radii, shadows). Components use BEM-like class names (`block__element--modifier`). Breakpoints:
`≥1600` wide · `≤1360` compact nav · `≤1240` drawer menu · `≤1180` tablet grids · `≤960` single-column layouts ·
`≤760` · `≤640` phones · `≤350` small phones · landscape-short screens · print.
