import { describe, it, expect } from 'vitest';
import { applyJustify, lineCount, MIN_LINES } from '../components/JustifyLongText.jsx';

// jsdom has no layout engine, so heights are faked per paragraph.
function para(lines, { align = '' } = {}) {
  const p = document.createElement('p');
  p.style.lineHeight = '20px';
  if (align) p.style.textAlign = align;
  p.getBoundingClientRect = () => ({ height: lines * 20 });
  return p;
}

describe('justify long paragraphs only', () => {
  it('counts rendered lines', () => {
    expect(lineCount(para(3))).toBe(3);
    expect(lineCount(para(6))).toBe(6);
  });

  it(`justifies paragraphs with ${MIN_LINES}+ lines, never short or centred ones`, () => {
    const main = document.createElement('main');
    const short = para(2), three = para(3), long = para(5), centred = para(6, { align: 'center' });
    main.append(short, three, long, centred);
    document.body.append(main);
    applyJustify(document);
    expect(short).not.toHaveClass('text-justify');
    expect(three).not.toHaveClass('text-justify');
    expect(long).toHaveClass('text-justify');
    expect(centred).not.toHaveClass('text-justify');
    // Re-check after the text gets shorter (e.g. a wider window).
    long.getBoundingClientRect = () => ({ height: 40 });
    applyJustify(document);
    expect(long).not.toHaveClass('text-justify');
    main.remove();
  });
});
