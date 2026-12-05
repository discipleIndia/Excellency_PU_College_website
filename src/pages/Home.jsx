import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Megaphone, CalendarDays, Quote, ShieldCheck, Award, Timer, Trophy, MapPin, Navigation, Phone } from 'lucide-react';
import Icon from '../components/Icon.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import CtaBand from '../components/CtaBand.jsx';
import Media from '../components/Media.jsx';
import FiveE from '../components/FiveE.jsx';
import { site, stats, highlights, streams, people, notices, importantDates, heroImage, studyImage, college } from '../data/site.js';
import { courses } from '../data/courses.js';

const fmt = (iso) => {
  const d = new Date(iso + 'T00:00:00');
  return { day: d.getDate(), mon: d.toLocaleString('en-IN', { month: 'short' }) };
};

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <Reveal>
            <Link to="/admissions" className="hero__badge" aria-label="Admissions open for 2027–28 – apply now">
              <span className="dot" aria-hidden="true" />
              <strong>Admissions Open</strong>
              <span className="hero__badge-year">2027–28</span>
              <span className="hero__badge-cta">Apply <ArrowRight size={14} aria-hidden="true" /></span>
            </Link>
            <h1>Where <em>knowledge</em> meets character and success</h1>
            <p className="hero__lead">
              {site.name} offers Science (PCMB, PCMC) and Commerce (EBAC) with integrated coaching for
              IIT-JEE, NEET, CET, IPMAT, CUET and CA Foundation — all on one disciplined, caring campus in Bengaluru.
            </p>
            <div className="hero__actions">
              <Link to="/admissions" className="btn btn--primary">Apply for Admission <ArrowRight size={18} aria-hidden="true" /></Link>
              <Link to="/scholarship-test" className="btn btn--outline"><Award size={18} aria-hidden="true" /> Scholarship Test</Link>
            </div>
            <p className="hero__trust"><ShieldCheck size={18} aria-hidden="true" /> {site.affiliation} · Code {site.collegeCode}</p>
          </Reveal>

          <Reveal delay={120} className="hero__visual">
            <div className="hero__photo"><img src={heroImage} alt="Indian college students in a classroom" width="1200" height="800" fetchPriority="high" /></div>
            <div className="hero__float hero__float--a">
              <span className="icon-badge icon-badge--gold"><Trophy size={22} aria-hidden="true" /></span>
              <div><b>IIT-JEE · NEET · CET</b><small>Integrated coaching</small></div>
            </div>
            <div className="hero__float hero__float--b">
              <span className="icon-badge icon-badge--blue"><Icon name="Calculator" size={22} /></span>
              <div><b>IPMAT · CUET · CA</b><small>Career-ready commerce</small></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="stats" aria-label="College at a glance">
        <div className="container">
          <div className="stats__grid">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <div className="stat__value">{s.value}</div>
                <div className="stat__label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section motto-band" aria-labelledby="motto-title">
        <div className="container">
          <div className="section-heading section-heading--center">
            <span className="eyebrow">Institution Motto</span>
            <h2 id="motto-title">The five E’s of Excellency</h2>
            <p>{college.promise}</p>
          </div>
          <FiveE />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Why Excellency" title="An environment built for achievement"
            text="Strong academics, integrated competitive-exam coaching and personal mentoring — so every student can reach their potential." />
          <div className="grid grid--4">
            {highlights.map((h, i) => (
              <Reveal key={h.title} delay={i * 80}>
                <article className={`card card--accent accent-${i % 4}`}>
                  <span className="icon-badge"><Icon name={h.icon} /></span>
                  <h3>{h.title}</h3>
                  <p>{h.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <SectionHeading eyebrow="Academics" title="Programmes offered" text="Two-year Pre-University programmes (I & II PUC) affiliated to DPUE, Karnataka." />
          <div className="grid grid--2">
            {streams.map((s, i) => (
              <Reveal key={s.id} delay={i * 80}>
                <article className="card stream-card">
                  <div className="stream-card__head">
                    <span className="icon-badge icon-badge--blue"><Icon name={s.icon} /></span>
                    <h3>{s.name}</h3>
                    <p>{s.summary}</p>
                  </div>
                  <div className="stream-card__body">
                    <ul className="combo-list">
                      {s.combinations.map((c) => (
                        <li key={c.code}><span className="combo-code">{c.code}</span>{c.subjects.join(', ')}</li>
                      ))}
                    </ul>
                    <Link to={`/academics/${s.id}`} className="link-arrow">View syllabus <ArrowRight size={16} aria-hidden="true" /></Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Integrated Courses" title="Prepare for your dream career — from day one" />
          <div className="grid grid--3">
            {courses.map((c, i) => (
              <Reveal key={c.id} delay={(i % 3) * 80}>
                <Link to={`/courses/${c.id}`} className={`course-tile course-tile--${c.color}`}>
                  <span className="course-tile__icon"><Icon name={c.icon} size={28} /></span>
                  <b>{c.short}</b>
                  <span>{c.tagline}</span>
                  <span className="course-tile__more">Learn more <ChevronRight size={16} aria-hidden="true" /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container split">
          <Reveal className="media-frame">
            <Media src={studyImage} alt="Students writing an examination" className="ratio-4x3" />
          </Reveal>
          <Reveal className="quote-block" delay={100}>
            <span className="eyebrow">From the Principal’s Desk</span>
            <Quote className="quote-mark" size={40} aria-hidden="true" />
            <blockquote>{people.principal.message.split('. ').slice(0, 2).join('. ')}.</blockquote>
            <div className="signature">
              <strong>{people.principal.name}</strong>
              <span>{people.principal.role}, {site.name}</span>
            </div>
            <p style={{ marginTop: '1.75rem' }}><Link to="/about/principal" className="btn btn--outline">Read full message</Link></p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="test-banner">
            <div className="test-banner__icon"><Award size={34} aria-hidden="true" /></div>
            <div>
              <h2>Excellency Scholarship Test</h2>
              <p>Free · 15 questions · 15 minutes · Instant result. Write the test and avail a scholarship on your PU fees.</p>
            </div>
            <Link to="/scholarship-test" className="btn btn--gold"><Timer size={18} aria-hidden="true" /> Take the Test</Link>
          </Reveal>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <SectionHeading eyebrow="Stay Updated" title="News & announcements" />
          <div className="notice-wrap">
            <Reveal className="panel">
              <div className="panel__head"><h3><Megaphone size={22} aria-hidden="true" /> Notice Board</h3></div>
              <ul>
                {notices.map((n) => {
                  const d = fmt(n.date);
                  return (
                    <li className="notice" key={n.title}>
                      <span className="date-chip"><b>{d.day}</b><small>{d.mon}</small></span>
                      <div><h4>{n.title}</h4><span className="tag">{n.tag}</span></div>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
            <Reveal className="panel" delay={100}>
              <div className="panel__head"><h3><CalendarDays size={22} aria-hidden="true" /> Admission Calendar</h3></div>
              <ul className="timeline-mini">
                {importantDates.map((d) => <li key={d.event}><b>{d.event}</b><span>{d.date}</span></li>)}
              </ul>
              <Link to="/admissions" className="btn btn--primary btn--block" style={{ marginTop: '1.25rem' }}>Admission details</Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section visit" aria-labelledby="visit-title">
        <div className="container visit__grid">
          <Reveal className="visit__info">
            <span className="eyebrow">Visit Us</span>
            <h2 id="visit-title">Find our campus</h2>
            <p className="visit__addr"><MapPin size={20} aria-hidden="true" /> <span>{site.contact.address}</span></p>
            <p className="visit__addr"><Phone size={20} aria-hidden="true" /> <a href={`tel:${site.contact.phoneHref}`}>{site.contact.phone}</a></p>
            <div className="hero__actions">
              <a className="btn btn--primary" href={site.contact.directions} target="_blank" rel="noopener noreferrer">
                <Navigation size={18} aria-hidden="true" /> Get directions
              </a>
              <Link to="/contact" className="btn btn--outline">Contact us</Link>
            </div>
          </Reveal>
          <Reveal className="visit__map" delay={100}>
            <iframe title={`Map showing ${site.name}`} src={site.contact.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
