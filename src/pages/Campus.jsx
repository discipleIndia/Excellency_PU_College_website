import { useEffect, useMemo, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Camera, ImagePlus } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import CtaBand from '../components/CtaBand.jsx';
import { facilities, gallery } from '../data/site.js';

function Gallery() {
  const categories = useMemo(() => ['All', ...new Set(gallery.map((g) => g.category))], []);
  const [cat, setCat] = useState('All');
  const [index, setIndex] = useState(null);
  const items = cat === 'All' ? gallery : gallery.filter((g) => g.category === cat);
  const open = index !== null ? items[index] : null;

  useEffect(() => {
    if (index === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setIndex(null);
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % items.length);
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    document.body.classList.add('modal-open');
    return () => { window.removeEventListener('keydown', onKey); document.body.classList.remove('modal-open'); };
  }, [index, items.length]);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter photos">
        {categories.map((c) => (
          <button type="button" key={c} className="filter" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="gallery">
        {items.map((g, i) => (
          <button type="button" key={g.src} className="gallery__item" onClick={() => setIndex(i)} aria-label={`Open photo: ${g.caption}`}>
            <img src={g.src} alt={g.caption} loading="lazy" />
            <span className="gallery__caption"><small>{g.category}</small>{g.caption}</span>
            <span className="gallery__zoom"><Camera size={18} aria-hidden="true" /></span>
          </button>
        ))}
      </div>
      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={open.caption} onClick={() => setIndex(null)}>
          <button type="button" className="lightbox__close" aria-label="Close" onClick={() => setIndex(null)} autoFocus><X /></button>
          <button type="button" className="lightbox__nav lightbox__nav--prev" aria-label="Previous photo"
            onClick={(e) => { e.stopPropagation(); setIndex((i) => (i - 1 + items.length) % items.length); }}><ChevronLeft /></button>
          <div className="lightbox__inner" onClick={(e) => e.stopPropagation()}>
            <img src={open.src} alt={open.caption} />
            <p>{open.caption} <span>· {index + 1} / {items.length}</span></p>
          </div>
          <button type="button" className="lightbox__nav lightbox__nav--next" aria-label="Next photo"
            onClick={(e) => { e.stopPropagation(); setIndex((i) => (i + 1) % items.length); }}><ChevronRight /></button>
        </div>
      )}
    </>
  );
}

export default function Campus() {
  return (
    <>
      <PageHero title="Campus Life" subtitle="Facilities designed for focused learning, safety and all-round development." />

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Facilities" title="Everything a student needs" />
          <div className="grid grid--4">
            {facilities.map((f, i) => (
              <Reveal key={f.title} delay={(i % 4) * 80}>
                <article className={`card card--accent accent-${i % 4} facility-card`}>
                  <span className="icon-badge"><Icon name={f.icon} /></span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint" id="gallery">
        <div className="container">
          <SectionHeading eyebrow="Gallery" title="Moments from campus" />
          {gallery.length ? (
            <Gallery />
          ) : (
            <div className="empty-state">
              <span className="empty-state__icon"><ImagePlus size={40} aria-hidden="true" /></span>
              <h2>Campus photos coming soon</h2>
              <p>Photos of our classrooms, laboratories, events and celebrations will be published here shortly.</p>
            </div>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
