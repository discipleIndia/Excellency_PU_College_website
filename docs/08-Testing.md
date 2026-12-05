# 08 · Testing

## 1. Strategy
| Level | Tool | Scope |
|---|---|---|
| Unit | Vitest | Validators, sanitising, submission payload, scoring, school search ranking |
| Data integrity | Vitest | Menu ↔ routes, redirects, course order, trust/advisory content, syllabus coverage, icons, SEO uniqueness, static files |
| Component | Testing Library + jsdom | Popup timing (fake timers), school combobox (mouse + keyboard + Others), five E's tabs, social icons, enquiry form + honeypot |
| Page / integration | Testing Library + MemoryRouter | Every route renders one `<h1>`; redirects; header/footer rules; scholarship form validation → test start |
| SSR | `renderToString` | Every route pre-renders to non-empty HTML |
| Build gate | `prerender.mjs` | Fails if any page renders < 500 chars |
| Manual / device | Browser + DevTools device mode | Visual, responsive, end-to-end Google Sheet writes |

## 2. Running tests
```powershell
npm test
```
```powershell
npm run test:watch
```
`npm run deploy` runs `npm test` and `npm run build` first and aborts on any failure.

Current suite: **5 files, 135 tests, all passing** (`api`, `quiz`, `data`, `components`, `pages`).

## 3. Manual test checklist (before each release)

### Devices / widths
| Device class | Width × height | Check |
|---|---|---|
| Small phone (iPhone SE) | 320–375 × 667 | Logo fits, drawer menu, forms single-column, popup scrolls |
| Phone (Android / iPhone 14) | 390–430 × 844 | Five E's stack, test palette, map button full-width |
| Phone landscape | 844 × 390 | Popup and drawer scroll |
| Tablet portrait (iPad) | 768 × 1024 | 2-column grids, drawer menu |
| Tablet landscape / small laptop | 1024–1280 × 768–800 | Drawer ≤ 1240 px, desktop nav above |
| Laptop | 1366–1440 × 768–900 | Full nav with dropdowns |
| Desktop / large | 1920+ × 1080 | Wider container, no stretched lines |

### Functional
- [ ] Popup appears after ~2.5 s; closing brings it back after 30 s; submitting stops it; the scholarship link opens the test.
- [ ] Scholarship test: email optional; invalid phones rejected; school search suggests; **Others** shows a text field; timer, palette, auto-submit, result.
- [ ] Row appears in the correct sheet tab for popup, contact, admissions form and scholarship test.
- [ ] All menu links, dropdowns (hover on desktop, tap on mobile), Esc closes menus.
- [ ] Old URLs `/test`, `/about/chairman` redirect.
- [ ] "Get directions" opens Google Maps directions.

### SEO
- [ ] View source of any page shows its own `<title>`, description, canonical and content.
- [ ] `https://excellencypucollege.com/sitemap.xml` and `/robots.txt` load.
- [ ] Google Rich Results Test recognises the `EducationalOrganization`.
- [ ] Lighthouse (mobile): SEO ≥ 95, Accessibility ≥ 90, Best Practices ≥ 90.

## 4. Verification log (v2.0)
* Automated: 135/135 passing.
* Production build pre-rendered 21 pages + 10 redirects + 404, sitemap, robots.
* Browser checks on the production build at 1440 px, 768 px and 375 px: home, about pages, academics, courses,
  campus, admissions, contact, scholarship test end-to-end (validation → Others school → quiz → result), popup →
  scholarship link; no console errors; hydration verified.
