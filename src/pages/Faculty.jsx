import { NavLink, Navigate, useParams, Link } from 'react-router-dom';
import { UserRound, Users, BookOpen, Mail } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import Icon from '../components/Icon.jsx';
import CtaBand from '../components/CtaBand.jsx';
import { streams, faculty, site } from '../data/site.js';

export default function Faculty() {
  const { stream: id } = useParams();
  const stream = streams.find((s) => s.id === id);
  if (!stream) return <Navigate to="/academics/faculty/science" replace />;
  const list = faculty[stream.id] || [];
  const subjects = [...new Set(stream.combinations.flatMap((c) => c.subjects))];

  return (
    <>
      <PageHero title={`${stream.name} Faculty`} subtitle="Experienced lecturers and subject experts who teach, mentor and guide every student." crumb={`Academics / Faculty – ${stream.name}`} />
      <section className="section">
        <div className="container">
          <div className="tabs-wrap">
            <nav className="tabs" aria-label="Faculty by stream">
              {streams.map((s) => (
                <NavLink key={s.id} to={`/academics/faculty/${s.id}`} className="tab">
                  <Icon name={s.icon} size={18} /> {s.name}
                </NavLink>
              ))}
            </nav>
          </div>

          {list.length ? (
            <ul className="faculty-grid">
              {list.map((f) => (
                <li key={f.name} className="card faculty-card">
                  <div className="faculty-card__photo">
                    {f.photo ? <img src={f.photo} alt={f.name} loading="lazy" /> : <UserRound size={48} aria-hidden="true" />}
                  </div>
                  <h3>{f.name}</h3>
                  <span className="person__role">{f.subject}</span>
                  {f.qualification && <p>{f.qualification}</p>}
                  {f.experience && <p className="muted">{f.experience} experience</p>}
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty-state">
              <span className="empty-state__icon"><Users size={40} aria-hidden="true" /></span>
              <h2>Faculty profiles coming soon</h2>
              <p>
                We are adding detailed profiles of our {stream.name.toLowerCase()} faculty. Our lecturers teach the
                following subjects:
              </p>
              <div className="tags" style={{ justifyContent: 'center', margin: '1rem 0 1.75rem' }}>
                {subjects.map((s) => <span className="tag tag--lg" key={s}><BookOpen size={14} aria-hidden="true" /> {s}</span>)}
              </div>
              <div className="hero__actions" style={{ justifyContent: 'center' }}>
                <Link to={`/academics/${stream.id}`} className="btn btn--primary">View {stream.name} syllabus</Link>
                <a href={`mailto:${site.contact.email}`} className="btn btn--outline"><Mail size={18} aria-hidden="true" /> Join our faculty</a>
              </div>
            </div>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
