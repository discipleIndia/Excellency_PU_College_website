import { useId, useRef, useState } from 'react';
import { ChevronDown, CheckCircle2, Loader2, Send, Upload, FileText, X } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import { careers, site } from '../data/site.js';
import { submitToSheet, isValidEmail, isValidPhone, isValidName, normalizePhone } from '../lib/api.js';

const CATEGORY_LABELS = careers.categories.map((c) => c.label);
const MAX_BYTES = careers.resume.maxMB * 1024 * 1024;

export const emptyCareer = {
  categories: [], name: '', phone: '', email: '', dob: '', qualification: '', experience: '', location: '', website: '',
};

/** Age in whole years on `today` for an ISO date string (YYYY-MM-DD); NaN when invalid. */
export function ageOn(dob, today = new Date()) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dob || '');
  if (!m) return NaN;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const birth = new Date(y, mo - 1, d);
  if (birth.getFullYear() !== y || birth.getMonth() !== mo - 1 || birth.getDate() !== d) return NaN;
  let age = today.getFullYear() - y;
  if (today.getMonth() < mo - 1 || (today.getMonth() === mo - 1 && today.getDate() < d)) age -= 1;
  return age;
}

/** Checks the résumé file: type (PDF / DOC / DOCX) and size. Returns an error message or ''. */
export function resumeError(file) {
  if (!file) return 'Please upload your résumé.';
  const ext = (file.name.split('.').pop() || '').toLowerCase();
  if (!careers.resume.types.includes(ext) || file.name.indexOf('.') === -1) return 'Upload a PDF, DOC or DOCX file.';
  if (!file.size) return 'This file is empty.';
  if (file.size > MAX_BYTES) return `The file must be smaller than ${careers.resume.maxMB} MB.`;
  return '';
}

export function validateCareer(v, file, today = new Date()) {
  const e = {};
  if (!v.categories.length) e.categories = 'Select Teaching Staff, Non-Teaching Staff or both.';
  if (!isValidName(v.name)) e.name = 'Please enter your full name.';
  if (!isValidPhone(v.phone)) e.phone = 'Please enter a valid 10-digit mobile number.';
  if (!isValidEmail(v.email)) e.email = 'Please enter a valid email address.';
  const age = ageOn(v.dob, today);
  if (!v.dob) e.dob = 'Please enter your date of birth.';
  else if (!(age >= 18 && age <= 75)) e.dob = 'Please enter a valid date of birth (age 18 or above).';
  if (v.qualification.trim().length < 2) e.qualification = 'Please enter your qualification.';
  if (!v.experience) e.experience = 'Please select your experience.';
  if (v.location.trim().length < 2) e.location = 'Please enter your current location.';
  const fe = resumeError(file);
  if (fe) e.resume = fe;
  return e;
}

/** Reads a File as base64 (without the data-URL prefix). */
export function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(',')[1] || '');
    r.onerror = () => reject(r.error || new Error('Could not read the file'));
    r.readAsDataURL(file);
  });
}

const maxDob = (() => { const d = new Date(); d.setFullYear(d.getFullYear() - 18); return d.toISOString().slice(0, 10); })();
const kb = (n) => (n >= 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

function CareerForm({ values, setValues, file, setFile }) {
  const uid = useId();
  const fileInput = useRef(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const fid = (k) => `${uid}-${k}`;
  const set = (k) => (ev) => setValues((v) => ({ ...v, [k]: ev.target.value }));

  const toggleCategory = (label) => setValues((v) => ({
    ...v,
    categories: v.categories.includes(label) ? v.categories.filter((c) => c !== label) : CATEGORY_LABELS.filter((c) => c === label || v.categories.includes(c)),
  }));

  const pickFile = (ev) => {
    const f = ev.target.files?.[0] || null;
    setFile(f);
    setErrors((er) => ({ ...er, resume: f ? resumeError(f) : undefined }));
  };
  const clearFile = () => { setFile(null); if (fileInput.current) fileInput.current.value = ''; };

  const submit = async (ev) => {
    ev.preventDefault();
    const e = validateCareer(values, file);
    setErrors(e);
    if (Object.keys(e).length) {
      const first = ev.currentTarget.querySelector('[aria-invalid="true"]');
      first?.focus?.();
      return;
    }
    if (values.website) { setStatus('sent'); return; } // spam honeypot
    setStatus('sending');
    try {
      const resumeData = await fileToBase64(file);
      await submitToSheet('career', {
        name: values.name,
        phone: normalizePhone(values.phone),
        email: values.email,
        dob: values.dob,
        category: values.categories.join(', '),
        qualification: values.qualification,
        experience: values.experience,
        location: values.location,
        resumeName: file.name,
        resumeData,
      });
      setStatus('sent');
      setValues({ ...emptyCareer, categories: values.categories });
      clearFile();
    } catch {
      setStatus('error');
    }
  };

  const field = (k, label, props = {}) => (
    <div className={`field ${errors[k] ? 'field--error' : ''}`}>
      <label htmlFor={fid(k)}>{label} <span className="req">*</span></label>
      <input id={fid(k)} value={values[k]} onChange={set(k)} aria-invalid={!!errors[k]} maxLength={120} {...props} />
      {errors[k] && <div className="field__error">{errors[k]}</div>}
    </div>
  );

  return (
    <>
      {status === 'sent' && (
        <div className="alert-success" role="status" style={{ marginBottom: '1rem' }}>
          <CheckCircle2 size={20} aria-hidden="true" />
          <span>Thank you! Your application and résumé have been received. Our team will contact shortlisted candidates.</span>
        </div>
      )}
      <form className="form career-form" onSubmit={submit} noValidate>
        <fieldset className={`field check-cards ${errors.categories ? 'field--error' : ''}`} aria-invalid={!!errors.categories}>
          <legend>Applying for <span className="req">*</span></legend>
          <div className="check-cards__grid">
            {careers.categories.map((c) => (
              <label key={c.id} className={`check-card ${values.categories.includes(c.label) ? 'is-checked' : ''}`}>
                <input type="checkbox" checked={values.categories.includes(c.label)} onChange={() => toggleCategory(c.label)} />
                <span className="check-card__box" aria-hidden="true"><CheckCircle2 size={18} /></span>
                <span className="check-card__label">{c.label}</span>
              </label>
            ))}
          </div>
          {errors.categories && <div className="field__error">{errors.categories}</div>}
        </fieldset>

        <div className="form__row">
          {field('name', 'Full name', { autoComplete: 'name' })}
          {field('phone', 'Mobile number', { type: 'tel', autoComplete: 'tel', inputMode: 'tel', placeholder: '10-digit mobile' })}
        </div>
        <div className="form__row">
          {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
          {field('dob', 'Date of birth', { type: 'date', max: maxDob, min: '1940-01-01', autoComplete: 'bday' })}
        </div>
        <div className="form__row">
          {field('qualification', 'Highest qualification', { placeholder: 'e.g. M.Sc (Physics), B.Ed' })}
          <div className={`field ${errors.experience ? 'field--error' : ''}`}>
            <label htmlFor={fid('experience')}>Experience <span className="req">*</span></label>
            <select id={fid('experience')} value={values.experience} onChange={set('experience')} aria-invalid={!!errors.experience}>
              <option value="">Select experience</option>
              {careers.experience.map((x) => <option key={x}>{x}</option>)}
            </select>
            {errors.experience && <div className="field__error">{errors.experience}</div>}
          </div>
        </div>
        {field('location', 'Current location', { placeholder: 'City / area, e.g. Yelahanka, Bengaluru', autoComplete: 'address-level2' })}

        <div className={`field ${errors.resume ? 'field--error' : ''}`}>
          <label htmlFor={fid('resume')}>Upload résumé <span className="req">*</span></label>
          <div className={`file-drop ${file && !errors.resume ? 'has-file' : ''}`}>
            <input
              ref={fileInput} id={fid('resume')} type="file" accept={careers.resume.accept} onChange={pickFile}
              aria-invalid={!!errors.resume} aria-describedby={fid('resume-hint')}
            />
            {file ? (
              <span className="file-drop__name"><FileText size={20} aria-hidden="true" /> {file.name} <small>({kb(file.size)})</small></span>
            ) : (
              <span className="file-drop__hint"><Upload size={20} aria-hidden="true" /> Choose a file</span>
            )}
            {file && (
              <button type="button" className="file-drop__clear" onClick={clearFile} aria-label="Remove selected file"><X size={16} /></button>
            )}
          </div>
          <small id={fid('resume-hint')} className="form-note">PDF, DOC or DOCX · maximum {careers.resume.maxMB} MB</small>
          {errors.resume && <div className="field__error">{errors.resume}</div>}
        </div>

        <div className="hp" aria-hidden="true">
          <label htmlFor={fid('website')}>Website</label>
          <input id={fid('website')} tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
        </div>
        {status === 'error' && (
          <div className="field__error" role="alert">
            Could not send right now. Please try again, or email your résumé to {site.contact.emails[0]}.
          </div>
        )}
        <div>
          <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
            {status === 'sending'
              ? <><Loader2 size={18} className="spin" aria-hidden="true" /> Uploading…</>
              : <><Send size={18} aria-hidden="true" /> Submit application</>}
          </button>
        </div>
        <p className="form-note">All fields are required. Your résumé is stored privately and seen only by the college management.</p>
      </form>
    </>
  );
}

export default function Careers() {
  const [open, setOpen] = useState(null);
  const [values, setValues] = useState(emptyCareer);
  const [file, setFile] = useState(null);

  const toggle = (c) => {
    const next = open === c.id ? null : c.id;
    setOpen(next);
    // Opening a category ticks its checkbox in the (shared) form.
    if (next) setValues((v) => (v.categories.includes(c.label) ? v : { ...v, categories: CATEGORY_LABELS.filter((l) => l === c.label || v.categories.includes(l)) }));
  };

  return (
    <>
      <PageHero title="Careers" subtitle="Join our team of educators and staff — teaching and non-teaching opportunities at Excellency PU College." />
      <section className="section">
        <div className="container careers">
          <Reveal>
            <p className="careers__intro">{careers.intro}</p>
          </Reveal>
          <div className="career-acc">
            {careers.categories.map((c) => {
              const isOpen = open === c.id;
              return (
                <div key={c.id} className={`career-acc__item ${isOpen ? 'is-open' : ''}`}>
                  <h2 className="career-acc__heading">
                    <button
                      type="button" className="career-acc__head" aria-expanded={isOpen} aria-controls={`career-${c.id}`}
                      id={`career-${c.id}-head`} onClick={() => toggle(c)}
                    >
                      <span className="icon-badge icon-badge--gold"><Icon name={c.icon} aria-hidden="true" /></span>
                      <span className="career-acc__title">
                        {c.label}
                        <small>{c.summary}</small>
                      </span>
                      <span className="career-acc__action">{isOpen ? 'Close' : 'Apply'} <ChevronDown size={18} aria-hidden="true" /></span>
                    </button>
                  </h2>
                  {isOpen && (
                    <div className="career-acc__panel" id={`career-${c.id}`} role="region" aria-labelledby={`career-${c.id}-head`}>
                      <div className="career-acc__roles">
                        <h3>Open roles</h3>
                        <ul className="check-list">{c.roles.map((r) => <li key={r}><CheckCircle2 size={18} aria-hidden="true" /> {r}</li>)}</ul>
                      </div>
                      <div className="career-acc__form">
                        <h3>Application form</h3>
                        <CareerForm values={values} setValues={setValues} file={file} setFile={setFile} />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
