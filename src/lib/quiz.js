// Pure helpers for the scholarship test (unit-tested in src/__tests__/quiz.test.js).

export const fmtTime = (s) => {
  const v = Math.max(0, Math.floor(s));
  return `${String(Math.floor(v / 60)).padStart(2, '0')}:${String(v % 60).padStart(2, '0')}`;
};

export function scoreAnswers(questions, answers) {
  return questions.reduce((s, q, i) => s + (answers[i] === q.answer ? 1 : 0), 0);
}

export const percentage = (score, total) => (total ? Math.round((score / total) * 100) : 0);

/** [{ name, right, total }] in the order sections first appear. */
export function sectionBreakdown(questions, answers) {
  const m = new Map();
  questions.forEach((q, i) => {
    const s = m.get(q.section) || { name: q.section, right: 0, total: 0 };
    s.total += 1;
    if (answers[i] === q.answer) s.right += 1;
    m.set(q.section, s);
  });
  return [...m.values()];
}

export function gradeFor(pct) {
  if (pct >= 80) return { title: 'Excellent!', text: 'Outstanding aptitude — you are a strong scholarship candidate.' };
  if (pct >= 60) return { title: 'Very good!', text: 'Strong fundamentals. With focused coaching you can excel.' };
  if (pct >= 40) return { title: 'Good effort!', text: 'A solid base — targeted practice will lift your score quickly.' };
  return { title: 'Keep going!', text: 'Every expert was once a beginner. Our mentors can help you build strong foundations.' };
}

/** Compact answer string for the sheet, e.g. "Q1:A✓ Q2:-✗". */
export const answerKey = (questions, answers) =>
  answers
    .map((a, i) => `Q${i + 1}:${a === null || a === undefined ? '-' : String.fromCharCode(65 + a)}${a === questions[i].answer ? '✓' : '✗'}`)
    .join(' ');
