import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Globe, Navigation } from 'lucide-react';
import Logo from './Logo.jsx';
import Social from './Social.jsx';
import { site } from '../data/site.js';
import { courses } from '../data/courses.js';

const quick = [
  { to: '/about/trust', label: 'About Trust' },
  { to: '/about/college', label: 'About College' },
  { to: '/academics/science', label: 'Academics & Syllabus' },
  { to: '/admissions', label: 'Admissions' },
  { to: '/campus', label: 'Campus Life' },
  { to: '/scholarship-test', label: 'Scholarship Test' },
  { to: '/careers', label: 'Careers' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo light />
          <p className="footer__about">
            {site.trust} · {site.affiliation}. College Code: <b>{site.collegeCode}</b>
          </p>
          <h2 className="footer__title">Follow us</h2>
          <Social />
        </div>
        <nav aria-label="Quick links">
          <h2 className="footer__title">Quick Links</h2>
          <ul className="footer__links">
            {quick.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label="Integrated courses">
          <h2 className="footer__title">Integrated Courses</h2>
          <ul className="footer__links">
            {courses.map((c) => <li key={c.id}><Link to={`/courses/${c.id}`}>{c.name}</Link></li>)}
          </ul>
        </nav>
        <div>
          <h2 className="footer__title">Contact</h2>
          <address className="footer__contact">
            <p><MapPin size={17} aria-hidden="true" /><span>{site.contact.address}</span></p>
            <p><Phone size={17} aria-hidden="true" /><a href={`tel:${site.contact.phoneHref}`}>{site.contact.phone}</a></p>
            {site.contact.emails.map((e) => (
              <p key={e}><Mail size={17} aria-hidden="true" /><a href={`mailto:${e}`}>{e}</a></p>
            ))}
            <p><Globe size={17} aria-hidden="true" /><a href={`https://${site.contact.website}`}>{site.contact.website}</a></p>
          </address>
          <a className="btn btn--gold btn--sm footer__directions" href={site.contact.directions} target="_blank" rel="noopener noreferrer">
            <Navigation size={16} aria-hidden="true" /> Get directions
          </a>
        </div>
      </div>
      <div className="footer__powered">
        <div className="container">
          Powered by <a href={site.poweredBy.url} target="_blank" rel="noopener noreferrer">{site.poweredBy.name}</a>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>© {year} {site.name} · {site.trust}. All rights reserved.</span>
          <span>{site.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
