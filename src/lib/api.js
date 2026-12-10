import { SHEET_ENDPOINT } from '../config.js';

export const LEAD_KEY = 'excellency_lead';
const MAX_LEN = 500;
const MAX_FILE_CHARS = 2_900_000; // base64 of a 2 MB résumé (career form only)
const MIN_GAP_MS = 4000; // client-side throttle between submissions

let lastSubmit = 0;

const hasStorage = () => {
  try {
    return typeof window !== 'undefined' && !!window.localStorage;
  } catch {
    return false;
  }
};

/** Trims strings, limits their length and drops empty / non-primitive values. */
export function sanitize(data) {
  const out = {};
  for (const [k, v] of Object.entries(data)) {
    if (v === undefined || v === null) continue;
    if (typeof v === 'number' || typeof v === 'boolean') out[k] = v;
    else if (typeof v === 'string') out[k] = k === 'resumeData' ? v.slice(0, MAX_FILE_CHARS) : v.trim().slice(0, k === 'answers' || k === 'message' ? 2000 : MAX_LEN);
  }
  return out;
}

/**
 * Sends a form submission to the Google Apps Script web app, which writes it
 * to the matching worksheet. type: 'lead' | 'enquiry' | 'test' | 'career'.
 *
 * Uses a "simple" text/plain POST (no CORS preflight). The script's JSON reply
 * is read: a rejection ({"ok":false,"error":…}), an HTTP error or a network
 * failure throws, so forms show an error instead of a false "Thank you".
 */
export async function submitToSheet(type, data, { endpoint = SHEET_ENDPOINT, now = Date.now() } = {}) {
  const payload = {
    type,
    ...sanitize(data),
    page: typeof window !== 'undefined' ? window.location.pathname : '/',
  };

  if (!endpoint) {
    if (import.meta.env?.DEV) console.warn('[Excellency] VITE_SHEET_ENDPOINT is not set — submission kept locally only.', payload);
    return { ok: true, local: true };
  }

  if (now - lastSubmit < MIN_GAP_MS) {
    await new Promise((r) => setTimeout(r, MIN_GAP_MS - (now - lastSubmit)));
  }
  lastSubmit = Date.now();

  // A normal (CORS) request so the script's reply can be read: Apps Script answers
  // {"ok":false,"error":"…"} when it rejects data, and the visitor must see that rather than "Thank you".
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
  });
  if (res.ok === false) throw new Error(`Server responded ${res.status}`);
  const reply = await (res.json ? res.json().catch(() => ({})) : {});
  if (reply && reply.ok === false) throw new Error(reply.error || 'Submission rejected');
  return { ok: true };
}

export function rememberVisitor(info) {
  if (!hasStorage()) return;
  try {
    const { name = '', phone = '', email = '', purpose = '' } = info;
    localStorage.setItem(LEAD_KEY, JSON.stringify({ name, phone, email, purpose, at: Date.now() }));
  } catch { /* storage full or disabled */ }
}

export function getVisitor() {
  if (!hasStorage()) return null;
  try {
    return JSON.parse(localStorage.getItem(LEAD_KEY)) || null;
  } catch {
    return null;
  }
}

/** Indian mobile number: 10 digits starting 6–9, optional +91 / 91 / 0 prefix. */
export const isValidPhone = (p = '') => /^(?:(?:\+|00)?91[\s-]?|0)?[6-9]\d{4}[\s-]?\d{5}$/.test(p.trim());
export const isValidEmail = (e = '') => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.trim());
export const isValidName = (n = '') => /^[\p{L}][\p{L} .'-]{1,79}$/u.test(n.trim());
/** Normalises a valid phone number to its last 10 digits. */
export const normalizePhone = (p = '') => p.replace(/\D/g, '').slice(-10);
