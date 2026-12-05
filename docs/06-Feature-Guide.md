# 06 · Feature Guide — how features were added and how to change them

Every feature follows the same path: **data → component/page → route & SEO → test → docs**.

## 1. How the v2.0 features were built
| Feature | Data | UI | Route / SEO | Tests |
|---|---|---|---|---|
| Bigger logo | — | `Logo.jsx` (`size="lg"`), `.logo--lg` CSS | — | pages.test |
| Indian students photo | `heroImage`, `aboutImage`, `studyImage` in `site.js` | `Home.jsx` hero | `fetchPriority="high"` | pages.test |
| Five E's motto | `fiveE`, `site.motto` | `FiveE.jsx` | — | components.test, data.test |
| About Trust / College / Advisory | `trust`, `college`, `advisoryBoard` | `About.jsx` sections | `/about/*` in `seo.js` | pages.test, data.test |
| Course sequence + CET, CUET | `courses.js` (order = menu) | `Courses.jsx` grid-3 | `/courses/<id>` generated in `seo.js` | data.test order |
| Scholarship Test + school search | `public/data/schools.json` | `ScholarshipTest.jsx`, `SchoolSelect.jsx` | `/scholarship-test`, redirect `/test` | components & pages tests |
| Popup → scholarship link | — | `LeadPopup.jsx` | — | components.test |
| Admissions via Apply Now | `navLinks` | `Admissions.jsx` + `EnquiryForm` | page kept, tab removed | data.test |
| Faculty per stream | `faculty` | `Faculty.jsx` | `/academics/faculty/*` | pages.test |
| Campus without images | `gallery = []`, facilities w/o `img` | `Campus.jsx` empty state | — | pages.test |
| Second email, socials, directions | `site.contact.emails`, `site.social`, `directions` | `Footer.jsx`, `Social.jsx`, `Contact.jsx`, Home "Visit us" | — | pages.test |
| SEO | `seo.js` | `RouteEffects` | `prerender.mjs`, sitemap, robots, JSON-LD | data.test, SSR test |

## 2. Common changes (no React knowledge needed)

| Task | Where |
|---|---|
| Change phone, emails, address, hours | `src/data/site.js → site.contact` |
| Exact map pin | `src/data/site.js → const coordinates = '12.93, 77.47'` (copy from Google Maps right-click) |
| Facebook / YouTube links | `site.social.facebook / youtube` — icons become clickable automatically |
| Director / principal message, photo | `people.director / principal` (`photo: '/images/director.jpg'` after copying the file to `public/images/`) |
| Add faculty | `faculty.science` / `faculty.commerce` — e.g. `{ name: 'Dr. A Kumar', subject: 'Physics', qualification: 'M.Sc, Ph.D', experience: '12 years', photo: '/images/faculty/a-kumar.jpg' }` |
| Add gallery photos | copy files to `public/images/gallery/`, add `{ src: '/images/gallery/x.jpg', caption: '…', category: 'Events' }` to `gallery` |
| Notices, dates, announcements | `notices`, `importantDates`, `announcements` |
| Test questions / time limit | `src/data/quiz.js` (keep 4 options and `answer` 0–3) |
| School list | `public/data/schools.json` (JSON array of names; keep sorted, no duplicates) |
| Page titles / Google descriptions | `src/data/seo.js` |
| Colours & fonts | `:root` in `src/styles/global.css` |

After any change: `npm test` → `npm run build` → `npm run deploy`.

## 3. Adding a new page (developer)
1. Create `src/pages/NewPage.jsx` (use `PageHero` + sections; exactly one `<h1>`).
2. Add `<Route path="/new-page" element={<NewPage />} />` in `App.jsx`.
3. Add `{ path: '/new-page', title, description, priority }` to `routes` in `seo.js` (it is then pre-rendered and in the sitemap).
4. Add a menu entry in `navLinks` if needed.
5. Add a test in `src/__tests__/pages.test.jsx` (the "every page renders" test picks it up automatically).

## 4. Adding a new integrated course
Add an object to `courses.js` at the desired position (`id`, `short`, `name`, `icon` from `Icon.jsx`, `color` one of
`blue teal gold rose violet green`, …), add a menu child in `navLinks`, and an `enquiryPurposes` entry.
The page, SEO entry and sitemap URL are generated automatically.

## 5. Adding a form field that is saved to the sheet
1. Add the input and validation in the component.
2. Include the value in the `submitToSheet(type, {...})` payload.
3. In `Code.gs` add the key to `SHEETS[type].fields` **and** a header to `headers` (same position); for an existing tab
   also add the header cell manually in the sheet.
4. Redeploy the Apps Script as a **new version**.
