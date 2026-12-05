import { useId, useState } from 'react';
import { Send, CheckCircle2, Loader2 } from 'lucide-react';
import { enquiryPurposes } from '../data/site.js';
import { submitToSheet, rememberVisitor, isValidEmail, isValidPhone, isValidName, normalizePhone } from '../lib/api.js';

const empty = { name: '', phone: '', email: '', interest: '', message: '', website: '' };

export function validateEnquiry(v, { requireMessage = true } = {}) {
  const e = {};
  if (!isValidName(v.name)) e.name = 'Please enter your full name.';
  if (!isValidPhone(v.phone)) e.phone = 'Please enter a valid 10-digit mobile number.';
  if (v.email.trim() && !isValidEmail(v.email)) e.email = 'Please enter a valid email address.';
  if (requireMessage && v.message.trim().length < 5) e.message = 'Please write a short message.';
  return e;
}

/** Enquiry / application form saved to the "Contact Enquiries" worksheet. */
export default function EnquiryForm({ defaultInterest = '', submitLabel = 'Send enquiry', requireMessage = true, messageLabel = 'Message' }) {
  const uid = useId();
  const [values, setValues] = useState({ ...empty, interest: defaultInterest });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const set = (k) => (ev) => setValues((v) => ({ ...v, [k]: ev.target.value }));
  const fid = (k) => `${uid}-${k}`;

  const submit = async (ev) => {
    ev.preventDefault();
    const e = validateEnquiry(values, { requireMessage });
    setErrors(e);
    if (Object.keys(e).length) return;
    if (values.website) { setStatus('sent'); return; } // spam honeypot
    setStatus('sending');
    try {
      const { website, ...data } = values;
      await submitToSheet('enquiry', { ...data, phone: normalizePhone(data.phone) });
      rememberVisitor({ name: data.name, phone: data.phone, email: data.email, purpose: data.interest });
      setStatus('sent');
      setValues({ ...empty, interest: defaultInterest });
    } catch {
      setStatus('error');
    }
  };

  const field = (k, label, props = {}, required = false) => (
    <div className={`field ${errors[k] ? 'field--error' : ''}`}>
      <label htmlFor={fid(k)}>{label} {required ? <span className="req">*</span> : <span className="opt">(optional)</span>}</label>
      {props.as === 'textarea' ? (
        <textarea id={fid(k)} value={values[k]} onChange={set(k)} aria-invalid={!!errors[k]} maxLength={1500} />
      ) : (
        <input id={fid(k)} value={values[k]} onChange={set(k)} aria-invalid={!!errors[k]} maxLength={120} {...props} />
      )}
      {errors[k] && <div className="field__error">{errors[k]}</div>}
    </div>
  );

  return (
    <>
      {status === 'sent' && (
        <div className="alert-success" role="status" style={{ marginBottom: '1rem' }}>
          <CheckCircle2 size={20} aria-hidden="true" />
          <span>Thank you! We have received your details. Our team will contact you within one working day.</span>
        </div>
      )}
      <form className="form" onSubmit={submit} noValidate>
        <div className="form__row">
          {field('name', 'Full name', { autoComplete: 'name' }, true)}
          {field('phone', 'Mobile number', { type: 'tel', autoComplete: 'tel', inputMode: 'tel', placeholder: '10-digit mobile' }, true)}
        </div>
        <div className="form__row">
          {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
          <div className="field">
            <label htmlFor={fid('interest')}>Purpose</label>
            <select id={fid('interest')} value={values.interest} onChange={set('interest')}>
              <option value="">Select purpose</option>
              {enquiryPurposes.map((p) => <option key={p}>{p}</option>)}
            </select>
          </div>
        </div>
        {field('message', messageLabel, { as: 'textarea' }, requireMessage)}
        <div className="hp" aria-hidden="true">
          <label htmlFor={fid('website')}>Website</label>
          <input id={fid('website')} tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
        </div>
        {status === 'error' && <div className="field__error" role="alert">Could not send right now. Please check your connection or call us.</div>}
        <div>
          <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
            {status === 'sending' ? <><Loader2 size={18} className="spin" aria-hidden="true" /> Sending…</> : <><Send size={18} aria-hidden="true" /> {submitLabel}</>}
          </button>
        </div>
        <p className="form-note">Fields marked * are required.</p>
      </form>
    </>
  );
}
