import { Link, NavLink, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, BookOpen, Target, Users, GraduationCap, Award } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import CtaBand from '../components/CtaBand.jsx';
import { courses } from '../data/courses.js';

export default function Courses() {
  return (
    <>
      <PageHero title="Integrated Courses" subtitle="Competitive-exam preparation built into your PU timetable — no running between college and tuition." />
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Choose your goal" title="IIT-JEE · NEET · CET · IPMAT · CUET · CA Foundation" />
          <div className="grid grid--3">
            {courses.map((c, i) => (
              <Reveal key={c.id} delay={(i % 3) * 80}>
                <Link to={`/courses/${c.id}`} className={`course-tile course-tile--${c.color}`}>
                  <span className="course-tile__icon"><Icon name={c.icon} size={28} /></span>
                  <b>{c.short}</b>
                  <span>{c.tagline}</span>
                  <span className="course-tile__more">For {c.for}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

export function CourseDetail() {
  const { id } = useParams();
  const c = courses.find((x) => x.id === id);
  if (!c) return <Navigate to="/courses" replace />;

  return (
    <>
      <PageHero title={c.name} subtitle={c.tagline} crumb={`Integrated Courses / ${c.short}`} />
      <section className="section">
        <div className="container">
          <div className="course-switch" role="navigation" aria-label="Integrated courses">
            {courses.map((x) => (
              <NavLink key={x.id} to={`/courses/${x.id}`} className={`course-switch__item course-switch__item--${x.color}`}>
                <Icon name={x.icon} size={18} /> {x.short}
              </NavLink>
            ))}
          </div>

          <div className="course-layout" key={c.id}>
            <Reveal className="prose">
              <span className={`pill pill--${c.color}`}>For {c.for}</span>
              <h2>About the programme</h2>
              <p>{c.about}</p>

              <h3><BookOpen size={20} aria-hidden="true" /> Subjects covered</h3>
              <div className="tags">{c.subjects.map((s) => <span className="tag tag--lg" key={s}>{s}</span>)}</div>

              <h3><Target size={20} aria-hidden="true" /> Exams you prepare for</h3>
              <div className="tags">{c.exams.map((s) => <span className="tag tag--lg tag--gold" key={s}>{s}</span>)}</div>

              <h3><CheckCircle2 size={20} aria-hidden="true" /> Programme features</h3>
              <ul className="check-list">
                {c.features.map((f) => <li key={f}><CheckCircle2 size={18} aria-hidden="true" />{f}</li>)}
              </ul>
            </Reveal>

            <Reveal delay={100}>
              <aside className={`course-aside course-aside--${c.color}`}>
                <span className="course-tile__icon"><Icon name={c.icon} size={30} /></span>
                <h3>{c.short} career paths</h3>
                <ul>
                  {c.careers.map((x) => <li key={x}><GraduationCap size={17} aria-hidden="true" /> {x}</li>)}
                </ul>
                <Link to="/admissions" className="btn btn--gold btn--block">Enrol for {c.short} <ArrowRight size={18} aria-hidden="true" /></Link>
                <Link to="/scholarship-test" className="btn btn--outline-light btn--block"><Award size={18} aria-hidden="true" /> Scholarship Test</Link>
                <Link to="/contact" className="btn btn--outline-light btn--block"><Users size={18} aria-hidden="true" /> Talk to a counsellor</Link>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
