import { describe, it, expect } from 'vitest';
import { questions, QUIZ_MINUTES } from '../data/quiz.js';
import { fmtTime, scoreAnswers, percentage, sectionBreakdown, gradeFor, answerKey } from '../lib/quiz.js';

const qs = [
  { section: 'A', q: '1', options: ['a', 'b', 'c', 'd'], answer: 0 },
  { section: 'A', q: '2', options: ['a', 'b', 'c', 'd'], answer: 1 },
  { section: 'B', q: '3', options: ['a', 'b', 'c', 'd'], answer: 3 },
];

describe('quiz helpers', () => {
  it('formats time', () => {
    expect(fmtTime(0)).toBe('00:00');
    expect(fmtTime(65)).toBe('01:05');
    expect(fmtTime(-3)).toBe('00:00');
    expect(fmtTime(900)).toBe('15:00');
  });
  it('scores answers (unanswered = wrong)', () => {
    expect(scoreAnswers(qs, [0, 1, 3])).toBe(3);
    expect(scoreAnswers(qs, [0, null, 2])).toBe(1);
    expect(scoreAnswers(qs, [null, null, null])).toBe(0);
  });
  it('computes percentage safely', () => {
    expect(percentage(2, 3)).toBe(67);
    expect(percentage(0, 0)).toBe(0);
  });
  it('breaks the score down by section in order', () => {
    expect(sectionBreakdown(qs, [0, 2, 3])).toEqual([
      { name: 'A', right: 1, total: 2 },
      { name: 'B', right: 1, total: 1 },
    ]);
  });
  it('grades by percentage band', () => {
    expect(gradeFor(80).title).toBe('Excellent!');
    expect(gradeFor(60).title).toBe('Very good!');
    expect(gradeFor(40).title).toBe('Good effort!');
    expect(gradeFor(39).title).toBe('Keep going!');
  });
  it('builds a compact answer key', () => {
    expect(answerKey(qs, [0, null, 2])).toBe('Q1:A✓ Q2:-✗ Q3:C✗');
  });
});

describe('scholarship test question bank', () => {
  it('has 15 questions and a 15-minute limit', () => {
    expect(questions).toHaveLength(15);
    expect(QUIZ_MINUTES).toBe(15);
  });
  it('every question has 4 unique options and a valid answer index', () => {
    for (const q of questions) {
      expect(q.q.length).toBeGreaterThan(5);
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(Number.isInteger(q.answer)).toBe(true);
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(4);
      expect(q.section).toBeTruthy();
    }
  });
  it('a perfect paper scores 100%', () => {
    const perfect = questions.map((q) => q.answer);
    expect(percentage(scoreAnswers(questions, perfect), questions.length)).toBe(100);
  });
});
