import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  isValidPhone, isValidEmail, isValidName, normalizePhone, sanitize,
  submitToSheet, rememberVisitor, getVisitor, LEAD_KEY,
} from '../lib/api.js';

describe('validators', () => {
  it.each(['9876543210', '+91 98765 43210', '+919876543210', '91-9876543210', '09876543210', '98765-43210'])(
    'accepts Indian mobile %s', (p) => expect(isValidPhone(p)).toBe(true)
  );
  it.each(['', '12345', '5876543210', '98765432101', 'abcdefghij', '+1 9876543210'])(
    'rejects %s', (p) => expect(isValidPhone(p)).toBe(false)
  );
  it('normalises phone numbers to 10 digits', () => {
    expect(normalizePhone('+91 98765 43210')).toBe('9876543210');
    expect(normalizePhone('09876543210')).toBe('9876543210');
  });
  it('validates emails', () => {
    expect(isValidEmail('student@example.com')).toBe(true);
    expect(isValidEmail(' a.b@school.edu.in ')).toBe(true);
    expect(isValidEmail('no-at-sign.com')).toBe(false);
    expect(isValidEmail('a@b.c')).toBe(false);
  });
  it('validates names', () => {
    expect(isValidName('K M Shivaprasad')).toBe(true);
    expect(isValidName("D'Souza Anil")).toBe(true);
    expect(isValidName('A')).toBe(false);
    expect(isValidName('=HYPERLINK(1)')).toBe(false);
    expect(isValidName('123')).toBe(false);
  });
});

describe('sanitize', () => {
  it('trims, limits length and drops unsupported values', () => {
    const out = sanitize({ a: '  hi ', b: 'x'.repeat(900), c: null, d: { nested: true }, e: 5, message: 'm'.repeat(2500) });
    expect(out).toEqual({ a: 'hi', b: 'x'.repeat(500), e: 5, message: 'm'.repeat(2000) });
  });
});

describe('submitToSheet', () => {
  beforeEach(() => { globalThis.fetch.mockClear(); });

  it('keeps data locally when no endpoint is configured', async () => {
    const res = await submitToSheet('lead', { name: 'Asha' }, { endpoint: '' });
    expect(res).toEqual({ ok: true, local: true });
    expect(globalThis.fetch).not.toHaveBeenCalled();
  });

  it('POSTs a text/plain JSON payload to the endpoint', async () => {
    const res = await submitToSheet('test', { name: ' Asha ', school: 'DPS' }, { endpoint: 'https://script.google.com/x/exec', now: 1e15 });
    expect(res).toEqual({ ok: true });
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
    const [url, opts] = globalThis.fetch.mock.calls[0];
    expect(url).toBe('https://script.google.com/x/exec');
    expect(opts.method).toBe('POST');
    expect(opts.mode).toBeUndefined();
    expect(opts.headers['Content-Type']).toMatch(/text\/plain/);
    expect(JSON.parse(opts.body)).toEqual({ type: 'test', name: 'Asha', school: 'DPS', page: '/' });
  });

  it('throws when the script rejects the data', async () => {
    globalThis.fetch.mockResolvedValueOnce({ ok: true, status: 200, json: async () => ({ ok: false, error: 'Missing field: email' }) });
    await expect(submitToSheet('lead', {}, { endpoint: 'https://e/exec', now: 3e15 })).rejects.toThrow('Missing field: email');
  });

  it('throws on an HTTP error status', async () => {
    globalThis.fetch.mockResolvedValueOnce({ ok: false, status: 500, json: async () => ({}) });
    await expect(submitToSheet('lead', {}, { endpoint: 'https://e/exec', now: 4e15 })).rejects.toThrow('500');
  });

  it('propagates network failures', async () => {
    globalThis.fetch.mockRejectedValueOnce(new TypeError('offline'));
    await expect(submitToSheet('lead', {}, { endpoint: 'https://e/exec', now: 2e15 })).rejects.toThrow('offline');
  });
});

describe('visitor storage', () => {
  it('remembers only the allowed fields', () => {
    rememberVisitor({ name: 'Asha', phone: '9876543210', email: 'a@b.co', purpose: 'Campus visit', secret: 'x' });
    const v = getVisitor();
    expect(v).toMatchObject({ name: 'Asha', phone: '9876543210', email: 'a@b.co', purpose: 'Campus visit' });
    expect(v.secret).toBeUndefined();
  });
  it('survives corrupt storage', () => {
    localStorage.setItem(LEAD_KEY, '{not json');
    expect(getVisitor()).toBeNull();
    vi.restoreAllMocks();
  });
});
