import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, Megaphone, ChevronDown } from 'lucide-react';
import Logo from './Logo.jsx';
import { site, navLinks, announcements } from '../data/site.js';

function Dropdown({ item, open, onToggle, onOpen, onClose }) {
  const { pathname } = useLocation();
  const active = pathname.startsWith(item.to);
  return (
    <li
      className={`nav__item nav__item--has-menu ${open ? 'is-open' : ''}`}
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
    >
      <button
        type="button"
        className={`nav__link nav__trigger ${active ? 'active' : ''}`}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={onToggle}
      >
        {item.label} <ChevronDown size={16} className="nav__chev" aria-hidden="true" />
      </button>
      <ul className="dropdown" role="menu">
        {item.children.map((c) => (
          <li key={c.to} role="none">
            <NavLink role="menuitem" to={c.to} className="dropdown__link">{c.label}</NavLink>
          </li>
        ))}
      </ul>
    </li>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [tick, setTick] = useState(0);
  const { pathname } = useLocation();
  const navRef = useRef(null);

  useEffect(() => { setOpen(false); setMenu(null); }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Rotate announcements in the top bar
  useEffect(() => {
    const id = setInterval(() => setTick((t) => (t + 1) % announcements.length), 5000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); setMenu(null); } };
    const onClick = (e) => { if (navRef.current && !navRef.current.contains(e.target)) setMenu(null); };
    window.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => { window.removeEventListener('keydown', onKey); document.removeEventListener('click', onClick); };
  }, [open]);

  const desktop = () => window.matchMedia('(min-width: 1241px)').matches;

  return (
    <>
      <div className="topbar">
        <div className="container topbar__inner">
          <div className="topbar__notice" aria-live="polite">
            <Megaphone size={15} aria-hidden="true" />
            <span key={tick} className="topbar__msg">{announcements[tick]}</span>
          </div>
          <div className="topbar__contact">
            <a href={`tel:${site.contact.phoneHref}`}><Phone size={14} aria-hidden="true" /> {site.contact.phone}</a>
            <a href={`mailto:${site.contact.email}`} className="topbar__email"><Mail size={14} aria-hidden="true" /> {site.contact.email}</a>
          </div>
        </div>
      </div>

      <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
        <div className="container container--wide header__inner">
          <Link to="/" className="header__brand" aria-label={`${site.name} – home`}>
            <Logo size="lg" />
          </Link>

          <nav ref={navRef} className={`nav ${open ? 'nav--open' : ''}`} aria-label="Main">
            <ul className="nav__list">
              {navLinks.map((l) =>
                l.children ? (
                  <Dropdown
                    key={l.label}
                    item={l}
                    open={menu === l.label}
                    // On desktop hover already opened it, so a click keeps it open
                    // (mouse) or opens it (keyboard); on mobile a tap toggles.
                    onToggle={() => setMenu((m) => (m === l.label && !desktop() ? null : l.label))}
                    onOpen={() => desktop() && setMenu(l.label)}
                    onClose={() => desktop() && setMenu(null)}
                  />
                ) : (
                  <li key={l.to} className="nav__item">
                    <NavLink to={l.to} end={l.to === '/'} className="nav__link">{l.label}</NavLink>
                  </li>
                )
              )}
            </ul>
            <Link to="/admissions" className="btn btn--gold nav__cta">Apply Now</Link>
            <div className="nav__drawer-contact">
              <a href={`tel:${site.contact.phoneHref}`}><Phone size={16} aria-hidden="true" /> {site.contact.phone}</a>
              <a href={`mailto:${site.contact.email}`}><Mail size={16} aria-hidden="true" /> {site.contact.email}</a>
            </div>
          </nav>

          <button
            className="nav-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {open && <div className="nav-backdrop" onClick={() => setOpen(false)} />}
      </header>
    </>
  );
}
