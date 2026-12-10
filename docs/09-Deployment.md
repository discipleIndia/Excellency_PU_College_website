# 09 · Deployment & Operations

Overview: **source** on branch `main`, **website** on branch `gh-pages`, served at **https://excellencypucollege.com**.

## 1. Prerequisites
* Node.js 20 or newer (`node -v`), Git, a GitHub account, a Google account.

## 2. Connect Google Sheets (one sheet, three tabs)
1. Open https://sheets.google.com → **Blank spreadsheet** → name it **Excellency PUC – Website Data**.
2. **Extensions → Apps Script**. Delete the sample code, paste all of `google-apps-script/Code.gs`, click **Save**.
3. In the toolbar choose the function **setup** → **Run** → approve the permissions. Three tabs are created:
   *Website Leads*, *Contact Enquiries*, *Scholarship Test*.
   (Optional: run **testSubmissions** to add one sample row to each tab, then delete those rows.)
4. **Deploy → New deployment** → gear icon → **Web app**:
   * Description: `Website v2`
   * Execute as: **Me**
   * Who has access: **Anyone**
   * **Deploy** → copy the **Web app URL** (ends with `/exec`).
5. Check: open the URL in a browser — it should show `{"ok":true,…}`.
6. In the project folder create a file named **`.env`** (copy `.env.example`) containing:
   ```
   VITE_SHEET_ENDPOINT=https://script.google.com/macros/s/XXXXXXXX/exec
   ```
   `.env` is git-ignored, so the URL is not pushed to GitHub.

> **Upgrading to v2.1 (Careers):** paste the new `Code.gs` → **Save** → choose **setup** → **Run** → approve the new
> **Google Drive** permission (needed to store résumés). This creates the *Career Applications* tab and the private Drive
> folder *Excellency PUC – Career Resumes*. Then **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy**
> (same URL). Résumés stay private to the Google account that owns the script.

> **Upgrading from v1:** paste the new `Code.gs`, then **Deploy → Manage deployments → ✏️ Edit → Version: New version →
> Deploy**. The URL stays the same. The old *Test Results* tab is left untouched; new results go to *Scholarship Test*.

## 3. Run locally
```powershell
npm install
```
```powershell
npm run dev
```
Open http://localhost:5173. To see the popup again: browser console → `localStorage.removeItem('excellency_lead')`.

Production preview (exactly what will be published):
```powershell
npm run build
```
```powershell
npm run preview
```
Open http://localhost:4173 (use trailing slashes for inner pages, e.g. `/about/trust/`, as GitHub Pages does).

## 4. Push the source to GitHub (first time)
Create an empty repository on GitHub (no README), e.g. `excellency-pu-college`, then:
```powershell
git init
```
```powershell
git add .
```
```powershell
git status
```
Confirm that no `.env`, `.docx`, `dist` or `node_modules` appears, then:
```powershell
git commit -m "Excellency PU College website v2.0"
```
```powershell
git branch -M main
```
```powershell
git remote add origin https://github.com/YOUR-USERNAME/excellency-pu-college.git
```
```powershell
git push -u origin main
```

## 5. Publish to GitHub Pages (deploy from a branch)
```powershell
npm run deploy
```
This runs all tests, builds and pre-renders the site, and pushes `dist/` (with `CNAME` and `.nojekyll`) to the
**`gh-pages`** branch.

One-time GitHub setting: **Repository → Settings → Pages**
1. **Build and deployment → Source:** *Deploy from a branch*.
2. **Branch:** `gh-pages` · folder `/ (root)` → **Save**.
3. **Custom domain:** `excellencypucollege.com` → **Save** → wait for the DNS check ✓ → tick **Enforce HTTPS**
   (the certificate can take up to an hour the first time).

## 6. DNS for excellencypucollege.com (at your domain registrar)
| Type | Host | Value |
|---|---|---|
| A | `@` | 185.199.108.153 |
| A | `@` | 185.199.109.153 |
| A | `@` | 185.199.110.153 |
| A | `@` | 185.199.111.153 |
| AAAA (optional) | `@` | 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153 |
| CNAME | `www` | `YOUR-USERNAME.github.io` |

Remove any other A/CNAME records for `@`/`www` (e.g. registrar "parking"). GitHub then redirects
`www.excellencypucollege.com` → `excellencypucollege.com`. Recommended: verify the domain under
**GitHub → Settings (your profile) → Pages → Add a domain** to prevent takeover.

## 7. Updating the site later
```powershell
git add .
```
```powershell
git commit -m "Update content"
```
```powershell
git push
```
```powershell
npm run deploy
```
`git push` saves the source on `main`; `npm run deploy` updates the live site on `gh-pages`.

## 8. Search engine setup (once, after going live)
1. https://search.google.com/search-console → **Add property → Domain** → `excellencypucollege.com` → verify with the TXT
   record it gives you (add at the registrar).
2. **Sitemaps** → submit `https://excellencypucollege.com/sitemap.xml`.
3. Create / claim a **Google Business Profile** for the college with the same name, address and phone (the biggest
   local-SEO factor; it also gives Google Maps an exact pin).
4. Optional: Bing Webmaster Tools → import from Google Search Console.

## 9. Troubleshooting
| Problem | Fix |
|---|---|
| `npm run deploy` stops with failing tests | Run `npm test`, fix the reported item, deploy again |
| `npm run deploy` 403 / login prompt | Sign in when Git asks (browser), or use a Personal Access Token as the password |
| `gh-pages` not in the branch list | Run `npm run deploy` once, refresh Settings → Pages |
| Custom domain shows 404 / DNS check fails | Check the A records above; wait for DNS (up to 24 h); `CNAME` file is added automatically by `npm run deploy` |
| "Enforce HTTPS" greyed out | Wait for the certificate; remove/re-add the custom domain if it persists |
| No rows in the sheet | `.env` has the `/exec` URL; access is **Anyone**; you re-ran `npm run deploy` after creating `.env`; the URL opens with `"ok": true` |
| Old content after deploy | Hard refresh (Ctrl + F5); GitHub Pages cache can take ~10 minutes |
