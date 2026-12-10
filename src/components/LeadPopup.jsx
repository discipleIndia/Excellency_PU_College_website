import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X, Send, CheckCircle2, Loader2, Award, ArrowRight } from 'lucide-react';
import { site, enquiryPurposes } from '../data/site.js';
import { submitToSheet, rememberVisitor, getVisitor, isValidEmail, isValidPhone } from '../lib/api.js';

const FIRST_DELAY = 2500; // ms after the site opens
const REPEAT_DELAY = 30000; // ms after closing without submitting
const SKIP_ROUTES = ['/scholarship-test', '/contact', '/admissions', '/careers']; // pages that already have their own form

const empty = { name: '', phone: '', email: '', purpose: '', website: '' }; // website = spam honeypot

export default function LeadPopup() {
  const [show, setShow] = useState(false);
  const [done, setDone] = useState(() => !!getVisitor());
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const { pathname } = useLocation();
  const pathRef = useRef(pathname);
  const timer = useRef(null);
  const firstInput = useRef(null);

  pathRef.current = pathname;

  const schedule = (delay) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(function tryOpen() {
      if (getVisitor()) return setDone(true);
      if (SKIP_ROUTES.some((r) => pathRef.current.startsWith(r))) {
        timer.current = setTimeout(tryOpen, REPEAT_DELAY);
        return;
      }
      setShow(true);
    }, delay);
  };

  useEffect(() => {
    if (!done) schedule(FIRST_DELAY);
    return () => clearTimeout(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  useEffect(() => {
    if (!show) return;
    document.body.classList.add('modal-open');
    const t = setTimeout(() => firstInput.current?.focus(), 50);
    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => { clearTimeout(t); document.body.classList.remove('modal-open'); window.removeEventListener('keydown', onKey); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show]);

  const close = () => {
    setShow(false);
    if (status === 'sent') setDone(true);
    else schedule(REPEAT_DELAY);
  };

  const set = (k) => (e) => setValues({ ...values, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (values.name.trim().length < 2) err.name = 'Please enter your name';
    if (!isValidPhone(values.phone)) err.phone = 'Enter a valid 10-digit mobile number';
    if (values.email.trim() && !isValidEmail(values.email)) err.email = 'Enter a valid email address';
    if (!values.purpose) err.purpose = 'Please select a purpose';
    setErrors(err);
    if (Object.keys(err).length) return;
    if (values.website) { setStatus('sent'); return; } // bot filled the hidden field

    setStatus('sending');
    try {
      const { website, ...data } = values;
      await submitToSheet('lead', data);
      rememberVisitor(data);
      setStatus('sent');
      setTimeout(() => { setShow(false); setDone(true); }, 2200);
    } catch {
      setStatus('error');
    }
  };

  if (!show || done && status !== 'sent') return null;

  const field = (k, label, props, required = true) => (
    <div className={`field ${errors[k] ? 'field--error' : ''}`}>
      <label htmlFor={`lead-${k}`}>{label} {required ? <span className="req">*</span> : <span className="opt">(optional)</span>}</label>
      <input id={`lead-${k}`} value={values[k]} onChange={set(k)} aria-invalid={!!errors[k]} {...props} />
      {errors[k] && <div className="field__error">{errors[k]}</div>}
    </div>
  );

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="lead-title" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div className="modal__card lead">
        <button className="modal__close" onClick={close} aria-label="Close"><X size={20} /></button>
        <div className="lead__side">
          <img src={site.logo} alt="" className="lead__logo" />
          <h3>Welcome to {site.name}</h3>
          <p>{site.tagline}</p>
          <ul>
            <li>Science: PCMB · PCMC</li>
            <li>Commerce: EBAC</li>
            <li>IIT-JEE · NEET · CET · IPMAT · CUET · CA</li>
          </ul>
        </div>
        <div className="lead__body">
          {status === 'sent' ? (
            <div className="lead__thanks">
              <CheckCircle2 size={56} aria-hidden="true" />
              <h3>Thank you, {values.name.split(' ')[0]}!</h3>
              <p>Our admission team will contact you shortly.</p>
            </div>
          ) : (
            <>
              <Link to="/scholarship-test" className="lead__scholar" onClick={close}>
                <span className="lead__scholar-icon"><Award size={30} aria-hidden="true" /></span>
                <span className="lead__scholar-text">
                  <span className="lead__scholar-tag">Free · Online · 15 minutes</span>
                  <b>Excellency Scholarship Test</b>
                  <small>Write the free online test and avail a fee scholarship for <span className="nowrap">2027–28</span>.</small>
                  <span className="lead__scholar-cta">Take the test <ArrowRight size={16} aria-hidden="true" className="lead__scholar-arrow" /></span>
                </span>
              </Link>
              <h2 id="lead-title">Get admission information</h2>
              <p className="lead__lead">Share your details and our counsellor will reach out to you.</p>
              <form className="form" onSubmit={submit} noValidate>
                <div className="form__row">
                  {field('name', 'Full name', { ref: firstInput, autoComplete: 'name' })}
                  {field('phone', 'Mobile number', { type: 'tel', inputMode: 'tel', autoComplete: 'tel', placeholder: '10-digit mobile' })}
                </div>
                <div className="form__row">
                {field('email', 'Email', { type: 'email', autoComplete: 'email' }, false)}
                <div className={`field ${errors.purpose ? 'field--error' : ''}`}>
                  <label htmlFor="lead-purpose">Purpose <span className="req">*</span></label>
                  <select id="lead-purpose" value={values.purpose} onChange={set('purpose')} aria-invalid={!!errors.purpose}>
                    <option value="">Select purpose</option>
                    {enquiryPurposes.map((p) => <option key={p}>{p}</option>)}
                  </select>
                  {errors.purpose && <div className="field__error">{errors.purpose}</div>}
                </div>
                </div>
                <div className="hp" aria-hidden="true">
                  <label htmlFor="lead-website">Website</label>
                  <input id="lead-website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
                </div>
                {status === 'error' && <div className="field__error">Could not send right now. Please check your connection and try again.</div>}
                <button type="submit" className="btn btn--primary btn--block" disabled={status === 'sending'}>
                  {status === 'sending' ? <><Loader2 size={18} className="spin" aria-hidden="true" /> Sending…</> : <><Send size={18} aria-hidden="true" /> Submit</>}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
