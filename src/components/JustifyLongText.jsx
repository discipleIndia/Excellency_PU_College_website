import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Paragraphs with at least this many rendered lines are justified; shorter ones keep their alignment. */
export const MIN_LINES = 4;
const SELECTOR = 'main p, main blockquote, .footer p, .modal p';
const CLASS = 'text-justify';
const SKIP = 'address, .footer__contact, .contact-item, .form-note';

/** Number of rendered lines of an element (height ÷ line-height). */
export function lineCount(el) {
  const cs = getComputedStyle(el);
  let lh = parseFloat(cs.lineHeight);
  if (!lh) lh = (parseFloat(cs.fontSize) || 16) * 1.5; // "normal"
  const h = el.getBoundingClientRect().height - (parseFloat(cs.paddingTop) || 0) - (parseFloat(cs.paddingBottom) || 0);
  return Math.round(h / lh);
}

/** Adds or removes the justify class on every paragraph under `root`. */
export function applyJustify(root = document) {
  root.querySelectorAll(SELECTOR).forEach((el) => {
    // Only paragraphs that are naturally left-aligned (never centred / right-aligned ones).
    const had = el.classList.contains(CLASS);
    if (had) el.classList.remove(CLASS);
    if (el.closest(SKIP)) return; // addresses & contact details read better ragged
    const align = getComputedStyle(el).textAlign;
    const leftAligned = !['center', '-webkit-center', 'right', 'end'].includes(align);
    if (leftAligned && lineCount(el) >= MIN_LINES) el.classList.add(CLASS);
  });
}

/**
 * Justifies long paragraphs (4+ lines) site-wide, so short lines and headings keep a natural
 * ragged edge. Re-checks after navigation, window resizes and content changes (tabs, popup).
 */
export default function JustifyLongText() {
  const { pathname } = useLocation();
  useEffect(() => {
    let timer;
    const run = () => { clearTimeout(timer); timer = setTimeout(() => applyJustify(document), 120); };
    run();
    window.addEventListener('resize', run);
    // Watches content only (not attributes), so our own class toggles never re-trigger it.
    const mo = typeof MutationObserver !== 'undefined' ? new MutationObserver(run) : null;
    mo?.observe(document.body, { childList: true, subtree: true, characterData: true });
    document.fonts?.ready?.then(run);
    return () => { clearTimeout(timer); window.removeEventListener('resize', run); mo?.disconnect(); };
  }, [pathname]);
  return null;
}
