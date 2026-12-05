/**
 * Excellency PU College — website data collector (Google Apps Script)
 * Version 2.0
 *
 * ONE Google Sheet stores everything, in separate worksheets (tabs):
 *   • "Website Leads"        – welcome popup (name, phone, email (optional), purpose)
 *   • "Contact Enquiries"    – contact page + admissions application form
 *   • "Scholarship Test"     – scholarship test candidates and scores
 * Tabs and header rows are created automatically on the first submission
 * (or run `setup` once from the editor).
 *
 * Security:
 *   • Only the three known submission types are accepted.
 *   • Required fields and phone / email formats are validated server-side.
 *   • Values are length-limited and protected against formula injection.
 *   • A per-phone rate limit blocks repeated automated submissions.
 *   • The script can only APPEND rows — it never returns sheet data.
 *
 * Setup: see docs/09-Deployment.md → "Connect Google Sheets".
 */

const SHEETS = {
  lead: {
    name: 'Website Leads',
    fields: ['name', 'phone', 'email', 'purpose', 'page'],
    headers: ['Timestamp', 'Name', 'Phone', 'Email', 'Purpose', 'Page'],
    required: ['name', 'phone', 'purpose'],
  },
  enquiry: {
    name: 'Contact Enquiries',
    fields: ['name', 'phone', 'email', 'interest', 'message', 'page'],
    headers: ['Timestamp', 'Name', 'Phone', 'Email', 'Purpose', 'Message', 'Page'],
    required: ['name', 'phone'],
  },
  test: {
    name: 'Scholarship Test',
    fields: ['name', 'phone', 'email', 'fatherName', 'fatherPhone', 'school', 'score', 'total', 'percentage',
             'timeTaken', 'sections', 'answers', 'page'],
    headers: ['Timestamp', 'Candidate Name', 'Mobile', 'Email', 'Father Name', 'Father Mobile', 'School',
              'Score', 'Total', 'Percentage', 'Time Taken', 'Section-wise Score', 'Answers', 'Page'],
    required: ['name', 'phone', 'fatherName', 'fatherPhone', 'school', 'score', 'total'],
  },
};

const PHONE_RE = /^(?:(?:\+|00)?91[\s-]?|0)?[6-9]\d{4}[\s-]?\d{5}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_BODY = 20000;          // bytes
const RATE_LIMIT_SECONDS = 20;   // min gap between submissions from the same phone + type

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    if (!e || !e.postData || !e.postData.contents) throw new Error('Empty request');
    if (e.postData.contents.length > MAX_BODY) throw new Error('Request too large');

    const data = JSON.parse(e.postData.contents);
    const cfg = SHEETS[data.type];
    if (!cfg) throw new Error('Unknown submission type');
    if (data.website) return json_({ ok: true }); // honeypot filled → silently ignore bots

    validate_(cfg, data);
    if (isRateLimited_(data.type, data.phone)) return json_({ ok: false, error: 'Too many submissions, please wait.' });

    lock.waitLock(15000);
    const sheet = getSheet_(cfg);
    sheet.appendRow([new Date()].concat(cfg.fields.map(function (f) { return clean_(data[f]); })));
    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: String(err && err.message || err) });
  } finally {
    try { lock.releaseLock(); } catch (ignored) { /* not held */ }
  }
}

// Visiting the web-app URL in a browser shows this — handy to check the deployment.
function doGet() {
  return json_({ ok: true, message: 'Excellency PU College data endpoint is running.' });
}

function validate_(cfg, data) {
  cfg.required.forEach(function (f) {
    if (data[f] === undefined || data[f] === null || String(data[f]).trim() === '') throw new Error('Missing field: ' + f);
  });
  if (data.phone && !PHONE_RE.test(String(data.phone).trim())) throw new Error('Invalid phone');
  if (data.fatherPhone && !PHONE_RE.test(String(data.fatherPhone).trim())) throw new Error('Invalid father phone');
  if (data.email && String(data.email).trim() && !EMAIL_RE.test(String(data.email).trim())) throw new Error('Invalid email');
  if (data.type === 'test') {
    const score = Number(data.score), total = Number(data.total);
    if (!isFinite(score) || !isFinite(total) || score < 0 || total <= 0 || score > total || total > 200) throw new Error('Invalid score');
  }
}

function isRateLimited_(type, phone) {
  const key = 'rl_' + type + '_' + String(phone || '').replace(/\D/g, '').slice(-10);
  const cache = CacheService.getScriptCache();
  if (cache.get(key)) return true;
  cache.put(key, '1', RATE_LIMIT_SECONDS);
  return false;
}

function getSheet_(cfg) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(cfg.name);
  if (!sheet) {
    sheet = ss.insertSheet(cfg.name);
    sheet.appendRow(cfg.headers);
    sheet.getRange(1, 1, 1, cfg.headers.length)
      .setFontWeight('bold').setBackground('#0c2a62').setFontColor('#ffffff');
    sheet.setFrozenRows(1);
    sheet.autoResizeColumns(1, cfg.headers.length);
  }
  return sheet;
}

// Stops spreadsheet formula injection (values starting with = + - @) and limits length.
function clean_(value) {
  if (value === undefined || value === null) return '';
  let s = typeof value === 'object' ? JSON.stringify(value) : String(value);
  s = s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').slice(0, 2000);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Run once from the editor (▶ Run → setup) to create all three tabs up front.
function setup() {
  Object.keys(SHEETS).forEach(function (k) { getSheet_(SHEETS[k]); });
}

// Optional self-test: run from the editor to append one sample row per tab.
function testSubmissions() {
  const samples = [
    { type: 'lead', name: 'Test Lead', phone: '9876543210', email: 'lead@example.com', purpose: 'Campus visit', page: '/' },
    { type: 'enquiry', name: 'Test Enquiry', phone: '9876543211', email: '', interest: 'General information', message: 'Hello', page: '/contact' },
    { type: 'test', name: 'Test Candidate', phone: '9876543212', email: '', fatherName: 'Test Father', fatherPhone: '9876543213',
      school: 'Test School (Other)', score: 10, total: 15, percentage: '67%', timeTaken: '08:30', sections: 'Quantitative: 2/3', answers: 'Q1:A✓', page: '/scholarship-test' },
  ];
  samples.forEach(function (s) { console.log(doPost({ postData: { contents: JSON.stringify(s) } }).getContent()); });
}
