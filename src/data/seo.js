// ─────────────────────────────────────────────────────────────
//  SEO: one entry per page. Used by the app (document title + meta
//  tags on navigation) and by scripts/prerender.mjs (a static HTML file
//  per page, sitemap.xml and robots.txt). Add a page here when you add
//  a route in src/App.jsx.
// ─────────────────────────────────────────────────────────────
import { site, SITE_URL } from './site.js';
import { courses } from './courses.js';

const brand = site.name;
const t = (s) => `${s} | ${brand}, Bengaluru`;

export const routes = [
  {
    path: '/',
    title: `${brand} | PU College in Bengaluru – Science & Commerce with JEE, NEET, CET Coaching`,
    description:
      'Excellency PU College, Kodegehalli, Bengaluru (DPUE code AN-1079): PU Science (PCMB, PCMC) and Commerce (EBAC) with integrated IIT-JEE, NEET, CET, IPMAT, CUET and CA Foundation coaching. Admissions open.',
    priority: 1.0,
  },
  { path: '/about/trust', title: t('About Vishwa Manava Trust'), description: 'Vishwa Manava Trust, Bengaluru (est. 2009) — founding trustees, objectives and commitment to education, empowerment and social transformation.', priority: 0.6 },
  { path: '/about/college', title: t('About College – Vision, Mission & Values'), description: 'Vision, mission, objectives and core values of Excellency PU College — Excellence, Ethics, Empathy, Entrepreneurship and Evolution.', priority: 0.8 },
  { path: '/about/advisory-board', title: t('College Advisory Board'), description: 'Members of the College Advisory Board of Excellency PU College, Bengaluru.', priority: 0.5 },
  { path: '/about/director', title: t('Director’s Message'), description: 'Message from K M Shivaprasad, Director of Excellency PU College, Bengaluru.', priority: 0.5 },
  { path: '/about/principal', title: t('Principal’s Message'), description: 'Message from the Principal of Excellency PU College, Bengaluru.', priority: 0.5 },
  { path: '/academics/science', title: t('PU Science – PCMB & PCMC Syllabus'), description: 'I & II PUC Science combinations PCMB and PCMC — subject-wise syllabus, career pathways and integrated JEE, NEET and CET coaching.', priority: 0.9 },
  { path: '/academics/commerce', title: t('PU Commerce – EBAC Syllabus'), description: 'I & II PUC Commerce combination EBAC — subject-wise syllabus, career pathways and integrated CA Foundation, IPMAT and CUET coaching.', priority: 0.9 },
  { path: '/academics/faculty/science', title: t('Science Faculty'), description: 'Faculty of the Science stream at Excellency PU College, Bengaluru.', priority: 0.4 },
  { path: '/academics/faculty/commerce', title: t('Commerce Faculty'), description: 'Faculty of the Commerce stream at Excellency PU College, Bengaluru.', priority: 0.4 },
  { path: '/courses', title: t('Integrated Courses – IIT-JEE, NEET, CET, IPMAT, CUET, CA'), description: 'Competitive-exam coaching integrated with PU: IIT-JEE, NEET, KCET, IPMAT, CUET and CA Foundation.', priority: 0.8 },
  ...courses.map((c) => ({
    path: `/courses/${c.id}`,
    title: t(`${c.name} Coaching with PU`),
    description: `${c.name} integrated coaching at Excellency PU College, Bengaluru. ${c.tagline}`,
    priority: 0.8,
  })),
  { path: '/admissions', title: t('Admissions 2027–28'), description: 'Admission process, 60% eligibility, documents required and important dates for I PUC Science and Commerce at Excellency PU College.', priority: 0.9 },
  { path: '/campus', title: t('Campus Life & Facilities'), description: 'Smart classrooms, science and computer labs, library, sports, transport and a safe campus at Excellency PU College, Bengaluru.', priority: 0.6 },
  { path: '/scholarship-test', title: t('Scholarship Test for SSLC / 10th Students'), description: 'Take the free online Excellency Scholarship Test — 15 questions, 15 minutes, instant result — and become eligible for a fee scholarship.', priority: 0.9 },
  { path: '/careers', title: t('Careers – Teaching & Non-Teaching Jobs'), description: 'Work at Excellency PU College, Bengaluru. Apply online for teaching (PUC lecturers, JEE / NEET / CET faculty) and non-teaching staff positions — upload your résumé in minutes.', priority: 0.6 },
  { path: '/contact', title: t('Contact & Directions'), description: `Contact Excellency PU College, Kodegehalli Main Road, Bengaluru – 560112: ${site.contact.phone}, ${site.contact.emails.join(', ')}. Get Google Maps directions to the campus.`, priority: 0.8 },
];

// Old or shorthand URLs → where they now live.
export const redirects = {
  '/about': '/about/college',
  '/about/history': '/about/trust',
  '/about/management': '/about/advisory-board',
  '/about/chairman': '/about/director',
  '/academics': '/academics/science',
  '/academics/faculty': '/academics/faculty/science',
  '/test': '/scholarship-test',
  '/online-test': '/scholarship-test',
  '/facilities': '/campus',
  '/gallery': '/campus',
};

export const notFoundSeo = {
  path: '/404',
  title: t('Page not found'),
  description: 'The page you are looking for does not exist.',
  noindex: true,
};

export const normalizePath = (p = '/') => (p.length > 1 ? p.replace(/\/+$/, '') : p) || '/';

export function getSeo(pathname) {
  const p = normalizePath(pathname);
  return routes.find((r) => r.path === p) || notFoundSeo;
}

// Canonical URLs end with "/" for inner pages because each page is published
// as <path>/index.html on GitHub Pages.
export const canonicalUrl = (path) => (path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}/`);

export const ogImage = `${SITE_URL}/og-image.jpg`;

// schema.org structured data for Google (rendered into every page's <head>).
export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  '@id': `${SITE_URL}/#organization`,
  name: site.name,
  alternateName: 'Excellency PUC',
  slogan: site.tagline,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}${site.logoFull}`,
  image: ogImage,
  email: site.contact.email,
  telephone: site.contact.phoneHref,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'No. 32/2, Ranganatha Farm, 1st Block, Nadaprabhu Kempegowda Layout, Kodegehalli Main Road',
    addressLocality: site.contact.city,
    addressRegion: site.contact.region,
    postalCode: site.contact.postalCode,
    addressCountry: 'IN',
  },
  parentOrganization: { '@type': 'Organization', name: 'Vishwa Manava Trust' },
  sameAs: Object.values(site.social).filter(Boolean),
};
