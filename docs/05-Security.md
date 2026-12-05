# 05 · Security & Privacy

## 1. What is public by design
| Item | Public? | Note |
|---|---|---|
| Website HTML/CSS/JS (`gh-pages` branch) | **Yes** | Every website is downloadable by visitors |
| Source code (`main` branch) | Yes if the repository is public | GitHub Pages on a **private** repository needs a paid GitHub plan (Pro/Team). Even then the *published site* is public. |
| Apps Script web-app URL | Visible inside the site's JavaScript | Unavoidable for browser forms. The script is **write-only**: it validates and appends rows, and never returns sheet data. |
| Google Sheet | **No** | Only accounts you share it with can open it |

## 2. Keeping data out of Git
* `.gitignore` excludes `.env*`, credentials/keys, `node_modules`, build output, logs, editor/OS files and all office
  documents (`*.docx, *.xlsx, *.csv, *.pdf …`) including the `document for donwload/` folder.
* The Apps Script URL is read from `VITE_SHEET_ENDPOINT` in a local `.env` (template: `.env.example`).
* Before every commit run `git status` and confirm no private file is listed. To check ignored files:
  `git status --ignored`.
* Never paste student data, sheet exports or trust documents into the repository.

## 3. Threats & controls

| Threat | Control |
|---|---|
| Spam / bot submissions | Hidden honeypot field (client + server ignore); client throttle (4 s); server rate limit per phone & form type (20 s via `CacheService`); server rejects unknown types and oversized bodies (> 20 KB) |
| Malformed or malicious input | Client validation (name, Indian mobile, email); server re-validates required fields, phone, email, score range |
| Spreadsheet formula injection (`=HYPERLINK(...)`) | `clean_()` prefixes values starting with `= + - @ Tab CR` with `'`; strips control characters; 2,000-char limit |
| Cross-site scripting | React escapes all output; no `dangerouslySetInnerHTML`; JSON-LD is serialised with `<` escaped; strict **Content-Security-Policy** (`script-src 'self'`, limited `img/frame/connect` origins, `object-src 'none'`, `base-uri 'self'`) |
| Clickjacking / reverse-tabnabbing | External links use `rel="noopener noreferrer"`; (frame-ancestors cannot be set on GitHub Pages) |
| Data leakage via referrer | `<meta name="referrer" content="strict-origin-when-cross-origin">` |
| Mixed content / downgrade | HTTPS enforced by GitHub Pages; CSP `upgrade-insecure-requests` |
| Source exposure | No source maps in production (`build.sourcemap = false`) |
| Concurrent writes | `LockService` around `appendRow` |
| Dependency vulnerabilities | Minimal dependencies; run `npm audit` before releases |

## 4. Privacy
* Collected: name, mobile, optional email, purpose/message; for the scholarship test also father's name/mobile, school,
  score. Used only by the admission office.
* No cookies, analytics or third-party trackers. `localStorage` keeps only the visitor's own popup answers (to stop the
  popup) on their device.
* Google Maps (iframe) and Google Fonts are loaded from Google; Unsplash serves the hero photos.
* Recommended: restrict the Google Sheet to admission staff, enable 2-step verification on the Google account,
  and delete old leads periodically per the college's data-retention policy.

## 5. Operational checklist
- [ ] Google account owning the script has 2-step verification.
- [ ] Sheet shared only with named staff (no "anyone with the link").
- [ ] `.env` exists locally and is **not** committed.
- [ ] After editing `Code.gs`: *Manage deployments → Edit → New version* (URL stays the same).
- [ ] `npm audit` shows no high/critical issues before deploying.
