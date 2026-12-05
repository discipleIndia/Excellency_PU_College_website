// ─────────────────────────────────────────────────────────────
//  Google Apps Script Web App URL (see docs/09-Deployment.md →
//  "Connect Google Sheets"). It is read from the environment variable
//  VITE_SHEET_ENDPOINT, kept in a local `.env` file that is NOT
//  committed to Git (see .env.example):
//
//    VITE_SHEET_ENDPOINT=https://script.google.com/macros/s/AKfy.../exec
//
//  Note: like every browser-side setting, the URL is still visible in the
//  published site's JavaScript. The Apps Script only appends rows and
//  validates input — it can never read or return your sheet's data.
//  While empty, form data is only kept in the visitor's browser.
// ─────────────────────────────────────────────────────────────
export const SHEET_ENDPOINT = (import.meta.env?.VITE_SHEET_ENDPOINT || '').trim();
