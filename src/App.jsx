import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import LeadPopup from './components/LeadPopup.jsx';
import JustifyLongText from './components/JustifyLongText.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Academics from './pages/Academics.jsx';
import Faculty from './pages/Faculty.jsx';
import Courses, { CourseDetail } from './pages/Courses.jsx';
import Admissions from './pages/Admissions.jsx';
import Campus from './pages/Campus.jsx';
import ScholarshipTest from './pages/ScholarshipTest.jsx';
import Contact from './pages/Contact.jsx';
import Careers from './pages/Careers.jsx';
import NotFound from './pages/NotFound.jsx';
import { getSeo, canonicalUrl, redirects } from './data/seo.js';

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

// Keeps <title>, description, canonical and social tags in sync on client-side
// navigation (the pre-rendered HTML already has them for the first load).
function RouteEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const seo = getSeo(pathname);
    document.title = seo.title;
    setMeta('meta[name="description"]', 'content', seo.description);
    setMeta('meta[property="og:title"]', 'content', seo.title);
    setMeta('meta[property="og:description"]', 'content', seo.description);
    setMeta('meta[name="twitter:title"]', 'content', seo.title);
    setMeta('meta[name="twitter:description"]', 'content', seo.description);
    if (!seo.noindex) {
      setMeta('link[rel="canonical"]', 'href', canonicalUrl(seo.path));
      setMeta('meta[property="og:url"]', 'content', canonicalUrl(seo.path));
    }
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <RouteEffects />
      <JustifyLongText />
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about/:section" element={<About />} />
          <Route path="/academics/faculty/:stream" element={<Faculty />} />
          <Route path="/academics/:stream" element={<Academics />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetail />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/campus" element={<Campus />} />
          <Route path="/scholarship-test" element={<ScholarshipTest />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          {Object.entries(redirects).map(([from, to]) => (
            <Route key={from} path={from} element={<Navigate to={to} replace />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <LeadPopup />
    </>
  );
}
