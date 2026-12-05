import { Link } from 'react-router-dom';
import { CheckCircle2, FileText, CalendarDays, Phone, ClipboardCheck } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import EnquiryForm from '../components/EnquiryForm.jsx';
import { site, admissionSteps, eligibility, documents, importantDates } from '../data/site.js';

export default function Admissions() {
  return (
    <>
      <PageHero title="Admissions" subtitle="Admissions are open for I PUC 2027–28 — Science (PCMB, PCMC) and Commerce (EBAC)." />

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="How to Apply" title="Admission process" text="Four simple steps. Our admission office will help you at every stage." />
          <ol className="steps">
            {admissionSteps.map((s, i) => (
              <Reveal as="li" className="step" key={s.title} delay={i * 100}>
                <span className="step__num"><Icon name={s.icon} size={24} /></span>
                <span className="step__label">Step {i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--tint" id="apply" aria-labelledby="apply-title">
        <div className="container apply">
          <div className="apply__intro">
            <span className="eyebrow">Apply Now</span>
            <h2 id="apply-title">Start your application</h2>
            <p>Share the student’s details and preferred stream. Our admission office will call you to complete counselling and admission.</p>
            <ul className="check-list">
              <li><CheckCircle2 size={18} aria-hidden="true" /> Minimum 60% in 10th for Science and Commerce</li>
              <li><CheckCircle2 size={18} aria-hidden="true" /> Integrated IIT-JEE, NEET, CET, IPMAT, CUET and CA coaching</li>
              <li><CheckCircle2 size={18} aria-hidden="true" /> Scholarships based on the Excellency Scholarship Test</li>
            </ul>
          </div>
          <div className="panel">
            <EnquiryForm submitLabel="Submit application" requireMessage={false} messageLabel="10th marks / preferred combination" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid grid--2">
          <Reveal className="panel">
            <div className="panel__head"><h3><CheckCircle2 size={22} aria-hidden="true" /> Eligibility criteria</h3></div>
            <div className="eligibility-badges">
              <div><b>60%</b><span>Science<br />PCMB · PCMC</span></div>
              <div><b>60%</b><span>Commerce<br />EBAC</span></div>
            </div>
            <ul className="check-list">
              {eligibility.map((e) => <li key={e}><CheckCircle2 size={18} aria-hidden="true" />{e}</li>)}
            </ul>
          </Reveal>
          <Reveal className="panel" delay={100}>
            <div className="panel__head"><h3><FileText size={22} aria-hidden="true" /> Documents required</h3></div>
            <ul className="check-list">
              {documents.map((d) => <li key={d}><CheckCircle2 size={18} aria-hidden="true" />{d}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container split">
          <Reveal className="panel">
            <div className="panel__head"><h3><CalendarDays size={22} aria-hidden="true" /> Important dates</h3></div>
            <ul className="timeline-mini">
              {importantDates.map((d) => <li key={d.event}><b>{d.event}</b><span>{d.date}</span></li>)}
            </ul>
          </Reveal>
          <Reveal delay={100}>
            <span className="eyebrow">Need help?</span>
            <h2>Speak with our admission office</h2>
            <p style={{ color: 'var(--ink-soft)' }}>
              Visit the campus ({site.contact.hours}) or call us. We will help you choose the right combination
              and integrated course. You can also write our free Scholarship Test first.
            </p>
            <div className="hero__actions">
              <a href={`tel:${site.contact.phoneHref}`} className="btn btn--primary"><Phone size={18} aria-hidden="true" /> {site.contact.phone}</a>
              <Link to="/scholarship-test" className="btn btn--outline"><ClipboardCheck size={18} aria-hidden="true" /> Scholarship Test</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
