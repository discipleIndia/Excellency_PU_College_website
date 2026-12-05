import { MapPin, Phone, Mail, Clock, Globe, Navigation } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import EnquiryForm from '../components/EnquiryForm.jsx';
import { site, people } from '../data/site.js';

export default function Contact() {
  const items = [
    { icon: MapPin, label: 'Address', body: <address>{site.contact.address}</address> },
    { icon: Phone, label: 'Phone', body: <a href={`tel:${site.contact.phoneHref}`}>{site.contact.phone}</a> },
    {
      icon: Mail,
      label: 'Email',
      body: <ul className="plain-list">{site.contact.emails.map((e) => <li key={e}><a href={`mailto:${e}`}>{e}</a></li>)}</ul>,
    },
    { icon: Globe, label: 'Website', body: <a href={`https://${site.contact.website}`}>{site.contact.website}</a> },
    { icon: Clock, label: 'Office hours', body: <p>{site.contact.hours}</p> },
  ];

  return (
    <>
      <PageHero title="Contact Us" subtitle="We would be glad to answer your questions about admissions, courses, the scholarship test or campus visits." />

      <section className="section">
        <div className="container contact-grid">
          <Reveal className="panel">
            <h2 className="panel__title">Get in touch</h2>
            {items.map(({ icon: I, label, body }) => (
              <div className="contact-item" key={label}>
                <span className="icon-badge icon-badge--gold"><I aria-hidden="true" /></span>
                <div><h3>{label}</h3>{body}</div>
              </div>
            ))}
            <a className="btn btn--gold btn--block" href={site.contact.directions} target="_blank" rel="noopener noreferrer" style={{ marginTop: '1rem' }}>
              <Navigation size={18} aria-hidden="true" /> Get directions on Google Maps
            </a>
            <p className="form-note" style={{ marginTop: '1rem' }}>Director: {people.director.name} · College Code {site.collegeCode}</p>
          </Reveal>

          <Reveal className="panel" delay={100}>
            <h2 className="panel__title">Send an enquiry</h2>
            <EnquiryForm />
          </Reveal>
        </div>
      </section>

      <section className="section-tail" aria-labelledby="map-title">
        <div className="container">
          <h2 id="map-title" className="sr-only">Location map</h2>
          <div className="map-wrap">
            <iframe className="map" title={`Map showing ${site.name}`} src={site.contact.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <a className="btn btn--gold map-wrap__btn" href={site.contact.directions} target="_blank" rel="noopener noreferrer">
              <Navigation size={18} aria-hidden="true" /> Get directions
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
