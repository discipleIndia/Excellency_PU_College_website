import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Timer, ChevronLeft, ChevronRight, CheckCircle2, XCircle, RotateCcw, ClipboardCheck, Loader2, Trophy, Award, ShieldCheck } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import SchoolSelect, { OTHER_SCHOOL } from '../components/SchoolSelect.jsx';
import { questions, QUIZ_MINUTES } from '../data/quiz.js';
import { submitToSheet, getVisitor, rememberVisitor, isValidEmail, isValidPhone, isValidName, normalizePhone } from '../lib/api.js';
import { fmtTime, scoreAnswers, percentage, sectionBreakdown, gradeFor, answerKey } from '../lib/quiz.js';

const emptyForm = { name: '', phone: '', email: '', fatherName: '', fatherPhone: '', school: '', schoolOther: '', website: '' };

export function validateCandidate(v) {
  const err = {};
  if (!isValidName(v.name)) err.name = 'Please enter the candidate’s full name';
  if (!isValidPhone(v.phone)) err.phone = 'Enter a valid 10-digit mobile number';
  if (v.email.trim() && !isValidEmail(v.email)) err.email = 'Enter a valid email address (or leave it empty)';
  if (!isValidName(v.fatherName)) err.fatherName = 'Please enter the father’s name';
  if (!isValidPhone(v.fatherPhone)) err.fatherPhone = 'Enter a valid 10-digit mobile number';
  if (!v.school) err.school = 'Search and select your school, or choose “Others”';
  else if (v.school === OTHER_SCHOOL && v.schoolOther.trim().length < 3) err.schoolOther = 'Please enter your school name';
  return err;
}

export const schoolName = (v) => (v.school === OTHER_SCHOOL ? `${v.schoolOther.trim()} (Other)` : v.school);

function Intro({ onStart }) {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }));

  // Prefill from the welcome popup, after hydration (keeps SSR markup identical).
  useEffect(() => {
    const v = getVisitor();
    if (v) setValues((cur) => ({ ...cur, name: cur.name || v.name || '', phone: cur.phone || v.phone || '', email: cur.email || v.email || '' }));
  }, []);

  const start = (e) => {
    e.preventDefault();
    const err = validateCandidate(values);
    setErrors(err);
    if (Object.keys(err).length) {
      const first = document.querySelector('.scholar-form [aria-invalid="true"]');
      first?.focus();
      return;
    }
    if (values.website) return; // spam honeypot
    onStart(values);
  };

  const field = (k, label, props = {}, required = true) => (
    <div className={`field ${errors[k] ? 'field--error' : ''}`}>
      <label htmlFor={`t-${k}`}>{label} {required ? <span className="req">*</span> : <span className="opt">(optional)</span>}</label>
      <input id={`t-${k}`} value={values[k]} onChange={set(k)} aria-invalid={!!errors[k]} maxLength={80} {...props} />
      {errors[k] && <div className="field__error">{errors[k]}</div>}
    </div>
  );

  const sections = [...new Set(questions.map((q) => q.section))];

  return (
    <div className="quiz-intro">
      <div className="panel scholar-info">
        <span className="eyebrow">Excellency Scholarship Test</span>
        <h2>Earn a scholarship on your PU fees</h2>
        <p>A free general aptitude test for SSLC / CBSE / ICSE 10th students. Your score is shared with our admission team, who will contact you about the scholarship you are eligible for.</p>
        <ul className="quiz-facts">
          <li><b>{questions.length}</b><span>Questions</span></li>
          <li><b>{QUIZ_MINUTES}</b><span>Minutes</span></li>
          <li><b>{sections.length}</b><span>Sections</span></li>
        </ul>
        <div className="tags">{sections.map((s) => <span className="tag" key={s}>{s}</span>)}</div>
        <ul className="check-list" style={{ marginTop: '1.5rem' }}>
          <li><CheckCircle2 size={18} aria-hidden="true" /> One mark per correct answer, no negative marking.</li>
          <li><CheckCircle2 size={18} aria-hidden="true" /> You can move between questions before submitting.</li>
          <li><CheckCircle2 size={18} aria-hidden="true" /> The test submits automatically when time runs out.</li>
          <li><CheckCircle2 size={18} aria-hidden="true" /> Your result and answer review appear instantly.</li>
        </ul>
      </div>
      <form className="panel form scholar-form" onSubmit={start} noValidate>
        <h3>Candidate details</h3>
        {field('name', 'Candidate full name', { autoComplete: 'name' })}
        <div className="form__row">
          {field('phone', 'Mobile number', { type: 'tel', inputMode: 'tel', autoComplete: 'tel', placeholder: '10-digit mobile', maxLength: 16 })}
          {field('email', 'Email', { type: 'email', autoComplete: 'email', maxLength: 120 }, false)}
        </div>
        <div className="form__row">
          {field('fatherName', 'Father’s name', { autoComplete: 'off' })}
          {field('fatherPhone', 'Father’s mobile number', { type: 'tel', inputMode: 'tel', autoComplete: 'off', placeholder: '10-digit mobile', maxLength: 16 })}
        </div>
        <SchoolSelect
          id="t-school"
          value={values.school}
          other={values.schoolOther}
          onChange={(school) => setValues((v) => ({ ...v, school }))}
          onOtherChange={(schoolOther) => setValues((v) => ({ ...v, schoolOther }))}
          error={errors.school}
          otherError={errors.schoolOther}
        />
        <div className="hp" aria-hidden="true">
          <label htmlFor="t-website">Website</label>
          <input id="t-website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
        </div>
        <button type="submit" className="btn btn--gold btn--block"><Timer size={18} aria-hidden="true" /> Start Scholarship Test</button>
        <p className="form-note"><ShieldCheck size={14} aria-hidden="true" /> Your details are used only by Excellency PU College admissions.</p>
      </form>
    </div>
  );
}

function Quiz({ onFinish }) {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState(() => Array(questions.length).fill(null));
  const [left, setLeft] = useState(QUIZ_MINUTES * 60);
  const answersRef = useRef(answers);
  answersRef.current = answers;
  const started = useRef(Date.now());
  const finished = useRef(false);

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    onFinish(answersRef.current, Math.round((Date.now() - started.current) / 1000));
  };

  useEffect(() => {
    const id = setInterval(() => setLeft((l) => l - 1), 1000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    if (left <= 0) finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left]);

  // Warn before leaving the page mid-test.
  useEffect(() => {
    const onUnload = (e) => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', onUnload);
    return () => window.removeEventListener('beforeunload', onUnload);
  }, []);

  const q = questions[current];
  const answered = answers.filter((a) => a !== null).length;
  const choose = (i) => setAnswers((a) => a.map((v, idx) => (idx === current ? i : v)));

  const submit = () => {
    const unanswered = questions.length - answered;
    if (unanswered && !window.confirm(`You have ${unanswered} unanswered question(s). Submit anyway?`)) return;
    finish();
  };

  return (
    <div className="quiz">
      <div className="quiz__bar">
        <div>
          <b>Question {current + 1}</b> of {questions.length}
          <span className="tag" style={{ marginLeft: '.75rem' }}>{q.section}</span>
        </div>
        <div className={`quiz__timer ${left < 60 ? 'quiz__timer--low' : ''}`} role="timer" aria-label="Time left">
          <Timer size={18} aria-hidden="true" /> {fmtTime(left)}
        </div>
      </div>
      <div className="progress" aria-hidden="true"><span style={{ width: `${(answered / questions.length) * 100}%` }} /></div>

      <div className="quiz__layout">
        <div className="panel quiz__card" key={current}>
          <h2 className="quiz__q">{q.q}</h2>
          <div className="options" role="radiogroup" aria-label="Options">
            {q.options.map((o, i) => (
              <button type="button" key={o} role="radio" aria-checked={answers[current] === i}
                className="option" onClick={() => choose(i)}>
                <span className="option__key">{String.fromCharCode(65 + i)}</span> {o}
              </button>
            ))}
          </div>
          <div className="quiz__nav">
            <button type="button" className="btn btn--outline" disabled={current === 0} onClick={() => setCurrent((c) => c - 1)}>
              <ChevronLeft size={18} aria-hidden="true" /> Previous
            </button>
            {current < questions.length - 1 ? (
              <button type="button" className="btn btn--primary" onClick={() => setCurrent((c) => c + 1)}>Next <ChevronRight size={18} aria-hidden="true" /></button>
            ) : (
              <button type="button" className="btn btn--gold" onClick={submit}><ClipboardCheck size={18} aria-hidden="true" /> Submit Test</button>
            )}
          </div>
        </div>

        <aside className="panel palette">
          <h3>Question palette</h3>
          <div className="palette__grid">
            {questions.map((_, i) => (
              <button type="button" key={i} className={`palette__btn ${answers[i] !== null ? 'is-done' : ''} ${i === current ? 'is-current' : ''}`}
                onClick={() => setCurrent(i)} aria-label={`Go to question ${i + 1}`} aria-current={i === current ? 'step' : undefined}>{i + 1}</button>
            ))}
          </div>
          <p className="form-note">{answered} of {questions.length} answered</p>
          <button type="button" className="btn btn--gold btn--block" onClick={submit}>Submit Test</button>
        </aside>
      </div>
    </div>
  );
}

function Result({ user, answers, seconds, saveState, onRetry }) {
  const score = scoreAnswers(questions, answers);
  const pct = percentage(score, questions.length);
  const sections = sectionBreakdown(questions, answers);
  const grade = gradeFor(pct);

  return (
    <div className="result">
      <div className="panel result__summary">
        <div className="score-ring" style={{ '--p': pct }}>
          <div><b>{pct}%</b><span>{score} / {questions.length}</span></div>
        </div>
        <div>
          <span className="eyebrow"><Trophy size={14} aria-hidden="true" /> Your result</span>
          <h2>{grade.title} {user.name.trim().split(' ')[0]}</h2>
          <p>{grade.text}</p>
          <div className="scholar-note"><Award size={20} aria-hidden="true" /> Our admission team will contact you on {user.phone} with your scholarship details.</div>
          <p className="form-note" aria-live="polite">Time taken: {fmtTime(seconds)}
            {saveState === 'saving' && <> · <Loader2 size={13} className="spin" aria-hidden="true" /> Saving result…</>}
            {saveState === 'saved' && ' · Result submitted successfully.'}
            {saveState === 'error' && ' · Result could not be submitted (network issue). Please call us.'}
          </p>
          <div className="hero__actions" style={{ marginTop: '1rem' }}>
            <Link to="/admissions" className="btn btn--primary">Apply for Admission</Link>
            <button type="button" className="btn btn--outline" onClick={onRetry}><RotateCcw size={18} aria-hidden="true" /> Retake Test</button>
          </div>
        </div>
      </div>

      <div className="panel">
        <h3>Section-wise performance</h3>
        <div className="section-bars">
          {sections.map((s) => (
            <div key={s.name} className="section-bar">
              <div className="section-bar__label"><span>{s.name}</span><b>{s.right}/{s.total}</b></div>
              <div className="progress"><span style={{ width: `${(s.right / s.total) * 100}%` }} /></div>
            </div>
          ))}
        </div>
      </div>

      <div className="panel">
        <h3>Answer review</h3>
        <ol className="review">
          {questions.map((q, i) => {
            const ok = answers[i] === q.answer;
            return (
              <li key={i} className={ok ? 'is-right' : 'is-wrong'}>
                {ok ? <CheckCircle2 size={20} aria-label="Correct" /> : <XCircle size={20} aria-label="Wrong" />}
                <div>
                  <p className="review__q">{i + 1}. {q.q}</p>
                  <p className="review__a">
                    Your answer: <b>{answers[i] === null ? 'Not answered' : q.options[answers[i]]}</b>
                    {!ok && <> · Correct: <b className="review__correct">{q.options[q.answer]}</b></>}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

export default function ScholarshipTest() {
  const [stage, setStage] = useState('intro');
  const [user, setUser] = useState(null);
  const [result, setResult] = useState(null);
  const [saveState, setSaveState] = useState('idle');
  const first = useRef(true);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [stage]);

  const start = (u) => { setUser(u); setStage('quiz'); };

  const finish = async (answers, seconds) => {
    setResult({ answers, seconds });
    setStage('result');
    const score = scoreAnswers(questions, answers);
    setSaveState('saving');
    try {
      const res = await submitToSheet('test', {
        name: user.name,
        phone: normalizePhone(user.phone),
        email: user.email,
        fatherName: user.fatherName,
        fatherPhone: normalizePhone(user.fatherPhone),
        school: schoolName(user),
        score,
        total: questions.length,
        percentage: `${percentage(score, questions.length)}%`,
        timeTaken: fmtTime(seconds),
        sections: sectionBreakdown(questions, answers).map((s) => `${s.name}: ${s.right}/${s.total}`).join(', '),
        answers: answerKey(questions, answers),
      });
      rememberVisitor({ name: user.name, phone: user.phone, email: user.email, purpose: 'Scholarship test' });
      setSaveState(res.local ? 'idle' : 'saved');
    } catch {
      setSaveState('error');
    }
  };

  return (
    <>
      <PageHero title="Scholarship Test" subtitle="A free online aptitude test for SSLC / 10th students. Get your score instantly and become eligible for a fee scholarship." crumb="Scholarship Test" />
      <section className="section">
        <div className="container">
          {stage === 'intro' && <Intro onStart={start} />}
          {stage === 'quiz' && <Quiz onFinish={finish} />}
          {stage === 'result' && result && (
            <Result user={user} {...result} saveState={saveState} onRetry={() => { setResult(null); setSaveState('idle'); setStage('intro'); }} />
          )}
        </div>
      </section>
    </>
  );
}
