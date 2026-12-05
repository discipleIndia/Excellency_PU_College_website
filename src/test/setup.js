// Test environment setup (Vitest + jsdom + Testing Library).
import '@testing-library/jest-dom/vitest';
import { afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

export const SAMPLE_SCHOOLS = [
  'Bishop Cotton Boys School',
  'Delhi Public School Bangalore North',
  'Delhi Public School Bangalore South',
  'Kendriya Vidyalaya Hebbal',
  'National Public School Indiranagar',
  'Sri Kumaran Children’s Home',
];

// Browser APIs jsdom does not implement
if (!window.matchMedia) {
  window.matchMedia = (query) => ({
    matches: false, media: query, onchange: null,
    addListener: () => {}, removeListener: () => {}, addEventListener: () => {}, removeEventListener: () => {}, dispatchEvent: () => false,
  });
}
class IO { observe() {} unobserve() {} disconnect() {} takeRecords() { return []; } }
window.IntersectionObserver = window.IntersectionObserver || IO;
window.scrollTo = () => {};
Element.prototype.scrollIntoView = Element.prototype.scrollIntoView || function scrollIntoView() {};

// /data/schools.json and any other fetch
globalThis.fetch = vi.fn(async (url) => {
  if (String(url).includes('/data/schools.json')) {
    return { ok: true, json: async () => SAMPLE_SCHOOLS };
  }
  return { ok: true, status: 200, json: async () => ({ ok: true }) };
});

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.useRealTimers();
});
