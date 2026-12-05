import { useSearchParams, useParams, Link, NavLink, Navigate } from 'react-router-dom';
import { CheckCircle2, Languages, ArrowRight, BookOpen, Users } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import CtaBand from '../components/CtaBand.jsx';
import { streams, languages } from '../data/site.js';
import { syllabus } from '../data/syllabus.js';
import { courses } from '../data/courses.js';

export default function Academics() {
  const { stream: streamId } = useParams();
  const [params, setParams] = useSearchParams();
  const stream = streams.find((s) => s.id === streamId);
  if (!stream) return <Navigate to="/academics/science" replace />;
  return <StreamView stream={stream} params={params} setParams={setParams} />;
}

function StreamView({ stream, params, setParams }) {
  const combo = stream.combinations.find((c) => c.code === params.get('combo')) || stream.combinations[0];
  const subject = combo.subjects.includes(params.get('subject')) ? params.get('subject') : combo.subjects[0];
  const syl = syllabus[subject];

  const go = (next) => setParams({ combo: combo.code, subject, ...next }, { replace: true, preventScrollReset: true });

  return (
    <>
      <PageHero title={`${stream.name} Stream`} subtitle="Two-year Pre-University programmes (I & II PUC) in Science and Commerce, affiliated to DPUE, Karnataka." crumb={`Academics / ${stream.name}`} />

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Streams & Syllabus" title="Choose a course to view its syllabus" />

          <div className="tabs-wrap">
            <nav className="tabs" aria-label="Streams">
              {streams.map((s) => (
                <NavLink key={s.id} to={`/academics/${s.id}`} className="tab" aria-current={s.id === stream.id ? 'page' : undefined}>
                  <Icon name={s.icon} size={18} /> {s.name}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="combo-picker" role="radiogroup" aria-label="Subject combination">
            {stream.combinations.map((c) => (
              <button key={c.code} role="radio" aria-checked={c.code === combo.code}
                className="combo-card" onClick={() => go({ combo: c.code, subject: c.subjects[0] })}>
                <span className="combo-card__code">{c.code}</span>
                <span className="combo-card__subjects">{c.subjects.join(' · ')}</span>
                <span className="combo-card__check"><CheckCircle2 size={20} aria-hidden="true" /></span>
              </button>
            ))}
          </div>

          <div className="syllabus" key={combo.code}>
            <div className="syllabus__head">
              <h3><BookOpen size={22} aria-hidden="true" /> {combo.code} syllabus</h3>
              <div className="subject-pills" role="tablist" aria-label="Subjects">
                {combo.subjects.map((s) => (
                  <button key={s} role="tab" aria-selected={s === subject} className="subject-pill" onClick={() => go({ subject: s })}>
                    <Icon name={syllabus[s]?.icon} size={16} /> {s}
                  </button>
                ))}
              </div>
            </div>

            {syl && (
              <div className="syllabus__body" key={subject} role="tabpanel">
                {[['I PUC', syl.first], ['II PUC', syl.second]].map(([year, list]) => (
                  <div className="syllabus__col" key={year}>
                    <h4><span>{year}</span> {subject} <small>{list.length} chapters</small></h4>
                    <ol>
                      {list.map((ch) => <li key={ch}>{ch}</li>)}
                    </ol>
                  </div>
                ))}
              </div>
            )}
            <p className="form-note" style={{ padding: '0 1.75rem 1.5rem' }}>
              Indicative chapter list based on the DPUE Karnataka / NCERT curriculum. The final syllabus is as notified by DPUE for each academic year.
            </p>
          </div>

          <div className="stream-detail">
            <aside className="panel">
              <h3 style={{ fontSize: '1.2rem' }}>{stream.name} career pathways</h3>
              <ul className="check-list">
                {stream.careers.map((c) => <li key={c}><CheckCircle2 size={18} aria-hidden="true" />{c}</li>)}
              </ul>
            </aside>
            <aside className="panel">
              <h3 style={{ fontSize: '1.2rem' }}>Integrated coaching for {stream.name}</h3>
              <div className="tags" style={{ marginBottom: '1.25rem' }}>
                {courses.filter((c) => stream.courses.includes(c.id)).map((c) => (
                  <Link key={c.id} to={`/courses/${c.id}`} className={`pill pill--${c.color}`}>{c.short}</Link>
                ))}
              </div>
              <Link to="/admissions" className="btn btn--primary btn--block">Apply for {stream.name} <ArrowRight size={18} aria-hidden="true" /></Link>
              <Link to={`/academics/faculty/${stream.id}`} className="btn btn--outline btn--block" style={{ marginTop: '.75rem' }}><Users size={18} aria-hidden="true" /> {stream.name} faculty</Link>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container grid grid--3">
          <Reveal>
            <article className="card card--accent accent-0">
              <span className="icon-badge"><Languages aria-hidden="true" /></span>
              <h3>Languages</h3>
              <p>Every student studies two languages: {languages.join(', ')}.</p>
            </article>
          </Reveal>
          <Reveal delay={80}>
            <article className="card card--accent accent-1">
              <span className="icon-badge"><Icon name="Target" /></span>
              <h3>Competitive Exam Coaching</h3>
              <p>Integrated preparation for IIT-JEE, NEET, CET, IPMAT, CUET and CA Foundation through weekly tests and doubt-clearing sessions.</p>
            </article>
          </Reveal>
          <Reveal delay={160}>
            <article className="card card--accent accent-2">
              <span className="icon-badge"><Icon name="BadgeCheck" /></span>
              <h3>Assessment</h3>
              <p>Unit tests, mid-term and preparatory exams with progress reports shared regularly with parents.</p>
            </article>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
