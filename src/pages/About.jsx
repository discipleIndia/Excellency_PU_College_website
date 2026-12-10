import { NavLink, Navigate, useParams, Link } from 'react-router-dom';
import { Eye, Compass, Quote, UserRound, MapPin, Landmark, CalendarDays, Sparkles, ExternalLink } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import Media from '../components/Media.jsx';
import CtaBand from '../components/CtaBand.jsx';
import FiveE from '../components/FiveE.jsx';
import { SocialIcon } from '../components/Social.jsx';
import { site, trust, college, advisoryBoard, people, aboutImage, navLinks } from '../data/site.js';

const menu = navLinks.find((n) => n.label === 'About').children;
const initials = (name) =>
  name.replace(/^(Shri|Smt|Dr|Mr|Mrs|Ms)\.?\s+/i, '').replace(/^Auditor\s+/i, '')
    .split(/[\s.]+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join('').toUpperCase();

function Trust() {
  return (
    <>
      <h2>{trust.name}</h2>
      <div className="fact-row">
        <span><CalendarDays size={18} aria-hidden="true" /> Established {trust.established}</span>
        <span><MapPin size={18} aria-hidden="true" /> Bengaluru, Karnataka</span>
      </div>
      <p>{trust.about}</p>

      <h3><Landmark size={20} aria-hidden="true" /> Founding trustees</h3>
      <p className="muted">{trust.deedNote}</p>
      <div className="table-wrap">
        <table className="data-table">
          <caption className="sr-only">Founding trustees of {trust.name}</caption>
          <thead><tr><th scope="col">Sl. No.</th><th scope="col">Name of the Trustee</th><th scope="col">Designation</th></tr></thead>
          <tbody>
            {trust.trustees.map((t, i) => (
              <tr key={t.name}><td>{i + 1}</td><th scope="row">{t.name}</th><td><span className="role-chip">{t.role}</span></td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3><Sparkles size={20} aria-hidden="true" /> Key objectives of the Trust</h3>
      <ol className="objective-grid">
        {trust.objectives.map((o, i) => (
          <li key={o.text} className={`objective accent-${i % 4}`}>
            <span className="objective__num">{String(i + 1).padStart(2, '0')}</span>
            <span className="icon-badge"><Icon name={o.icon} size={22} /></span>
            <p>{o.text}</p>
          </li>
        ))}
      </ol>

      <blockquote className="pull-quote">{trust.commitment}</blockquote>

      <div className="panel office">
        <span className="icon-badge icon-badge--gold"><MapPin aria-hidden="true" /></span>
        <div>
          <h4>Registered Office</h4>
          <address>{trust.office}</address>
        </div>
      </div>
    </>
  );
}

function College() {
  return (
    <>
      <h2>{site.name}</h2>
      <p className="lede-tagline">{site.tagline}</p>
      <div className="media-frame" style={{ margin: '1.25rem 0 2rem' }}>
        <Media src={aboutImage} alt="Students of Excellency PU College" className="ratio-16x9" />
      </div>
      <p>
        {site.name} is an initiative of the <b>{site.trust}</b>, affiliated to the Department of Pre-University Education (DPUE),
        Karnataka (College Code <b>{site.collegeCode}</b>), on Kodegehalli Main Road, Bengaluru. We offer the Science stream
        (PCMB, PCMC) and the Commerce stream (EBAC) with integrated preparation for IIT-JEE, NEET, CET, IPMAT, CUET and CA Foundation.
      </p>

      <h3>Institution Motto</h3>
      <FiveE compact />

      <div className="grid grid--2" style={{ margin: '2.5rem 0' }}>
        <article className="card mv-card">
          <span className="icon-badge icon-badge--gold"><Eye aria-hidden="true" /></span>
          <h3>Vision</h3>
          <p>{college.vision}</p>
        </article>
        <article className="card mv-card">
          <span className="icon-badge icon-badge--gold"><Compass aria-hidden="true" /></span>
          <h3>Mission</h3>
          <p>{college.mission}</p>
        </article>
      </div>

      <h3>Institution Objectives</h3>
      <ol className="objectives">
        {college.objectives.map((o, i) => (
          <li key={o.title}>
            <span className="objectives__num">{i + 1}</span>
            <div>
              <h4><Icon name={o.icon} size={18} /> {o.title}</h4>
              <p>{o.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="promise">
        <span className="eyebrow">Institutional Promise</span>
        <p>{college.promise}</p>
      </div>
    </>
  );
}

function Advisory() {
  const lead = advisoryBoard.slice(0, 2);
  const rest = advisoryBoard.slice(2);
  const card = (m, i, featured) => (
    <li key={m.name + m.role} className={`advisor ${featured ? 'advisor--featured' : ''}`}>
      <span className={`advisor__avatar ${m.photo ? 'advisor__avatar--photo' : ''}`} aria-hidden={!m.photo}>
        {m.photo
          ? <img src={m.photo} alt={m.name} width="64" height="64" loading="lazy" decoding="async" />
          : m.name === 'Principal' ? <UserRound size={30} /> : initials(m.name)}
      </span>
      <div>
        <span className="advisor__role">{m.role}</span>
        <h3>{m.name}</h3>
        {m.qualification && <span className="advisor__qual">{m.qualification}</span>}
        <p>{m.detail}</p>
        {m.linkedin && (
          <a href={m.linkedin} target="_blank" rel="noopener noreferrer" className="advisor__linkedin"
             aria-label={`${m.name} on LinkedIn (opens in a new tab)`}>
            <SocialIcon name="linkedin" /> LinkedIn
          </a>
        )}
      </div>
      <span className="advisor__no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
    </li>
  );
  return (
    <>
      <h2>College Advisory Board</h2>
      <p>The College Advisory Board guides the academic direction, quality standards and growth of {site.name}.</p>
      <ul className="advisors advisors--lead">{lead.map((m, i) => card(m, i, true))}</ul>
      <ul className="advisors">{rest.map((m, i) => card(m, i + 2, false))}</ul>
    </>
  );
}

function Message({ person, title }) {
  return (
    <>
      <h2>{title}</h2>
      <div className="message">
        <div className="message__photo">
          {person.photo ? <img src={person.photo} alt={person.name} /> : <><UserRound size={64} aria-hidden="true" /><small>Photo</small></>}
        </div>
        <div>
          <Quote className="quote-mark" size={36} aria-hidden="true" />
          <blockquote className="message__text">{person.message}</blockquote>
          <div className="signature">
            <strong>{person.name}</strong>
            <span>{person.role}, {site.name}{person.qualification && <> · {person.qualification}</>}</span>
          </div>
          {person.linkedin && (
            <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn--linkedin" style={{ marginTop: '1.25rem' }}>
              <SocialIcon name="linkedin" /> View LinkedIn profile <ExternalLink size={15} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </>
  );
}

const sections = {
  trust: { label: 'About Trust', el: <Trust /> },
  college: { label: 'About College', el: <College /> },
  'advisory-board': { label: 'Advisory Board', el: <Advisory /> },
  director: { label: 'Director’s Message', el: <Message person={people.director} title="Director’s Message" /> },
  principal: { label: 'Principal’s Message', el: <Message person={people.principal} title="Principal’s Message" /> },
};

export default function About() {
  const { section } = useParams();
  const current = sections[section];
  if (!current) return <Navigate to="/about/college" replace />;

  return (
    <>
      <PageHero title={current.label} subtitle={`${site.name} · ${site.tagline}`} crumb={`About / ${current.label}`} />
      <section className="section">
        <div className="container side-layout">
          <aside className="side-nav" aria-label="About sections">
            <h2 className="side-nav__title">About Excellency PUC</h2>
            <ul>
              {menu.map((m) => <li key={m.to}><NavLink to={m.to}>{m.label}</NavLink></li>)}
            </ul>
            <Link to="/contact" className="btn btn--gold btn--block">Contact Us</Link>
          </aside>
          <Reveal key={section} className="prose">{current.el}</Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
