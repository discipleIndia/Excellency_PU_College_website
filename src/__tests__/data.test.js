import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { site, trust, college, fiveE, advisoryBoard, streams, navLinks, enquiryPurposes, facilities } from '../data/site.js';
import { courses } from '../data/courses.js';
import { syllabus } from '../data/syllabus.js';
import { routes, redirects, getSeo, canonicalUrl, normalizePath, notFoundSeo } from '../data/seo.js';
import { iconNames } from '../components/Icon.jsx';

describe('content requirements', () => {
  it('advisory board photos exist and LinkedIn links are profile URLs', () => {
    const withPhoto = advisoryBoard.filter((m) => m.photo);
    expect(withPhoto).toHaveLength(7);
    for (const m of withPhoto) expect(fs.existsSync(path.join(process.cwd(), 'public', m.photo))).toBe(true);
    const withLinkedIn = advisoryBoard.filter((m) => m.linkedin);
    expect(withLinkedIn).toHaveLength(6);
    for (const m of withLinkedIn) expect(m.linkedin).toMatch(/^https:\/\/www\.linkedin\.com\/in\/[\w-]+\/$/);
    expect(advisoryBoard.find((m) => m.name.includes('Raja')).qualification).toBe('B.E., MBA, M.Phil., Ph.D.');
  });

  it('integrated courses are in the requested order', () => {
    expect(courses.map((c) => c.short)).toEqual(['IIT-JEE', 'NEET', 'CET', 'IPMAT', 'CUET', 'CA Foundation']);
    expect(new Set(courses.map((c) => c.id)).size).toBe(courses.length);
  });
  it('About menu has Trust, College, Advisory Board, Director and Principal', () => {
    const about = navLinks.find((n) => n.label === 'About');
    expect(about.children.map((c) => c.label)).toEqual(['About Trust', 'About College', 'Advisory Board', 'Director’s Message', 'Principal’s Message']);
  });
  it('Admissions is not a menu tab and the test is called Scholarship Test', () => {
    const labels = navLinks.map((n) => n.label);
    expect(labels).not.toContain('Admissions');
    expect(labels).toContain('Scholarship Test');
    expect(labels).not.toContain('Online Test');
  });
  it('Academics menu lists faculty for each stream', () => {
    const ac = navLinks.find((n) => n.label === 'Academics');
    for (const s of streams) expect(ac.children.some((c) => c.to === `/academics/faculty/${s.id}`)).toBe(true);
  });
  it('trust details match the trust deed', () => {
    expect(trust.established).toBe('23 February 2009');
    expect(trust.trustees).toHaveLength(5);
    expect(trust.trustees[0]).toEqual({ name: 'Shri K. H. Mari Bettaiah', role: 'President' });
    expect(trust.objectives).toHaveLength(8);
    expect(trust.office).toMatch(/Vijayanagar, Bengaluru – 560040/);
  });
  it('advisory board has 9 members with the right offices', () => {
    expect(advisoryBoard).toHaveLength(9);
    expect(advisoryBoard.map((m) => m.role)).toEqual(['Chairman', 'Vice Chairman', 'Member', 'Member', 'Member', 'Member', 'Secretary', 'Member', 'Joint Secretary']);
    expect(advisoryBoard.at(-2).name).toBe('Mr. M. Satheesh');
  });
  it('college content has the five objectives and the five Es', () => {
    expect(college.objectives).toHaveLength(5);
    expect(fiveE.map((e) => `${e.word} ${e.in}`).join(', ') + '.').toBe(site.motto);
  });
  it('footer contact has both email addresses', () => {
    expect(site.contact.emails).toEqual(['director@excellencypucollege.com', 'excellencypucollege@gmail.com']);
  });
  it('social links include Instagram, Facebook and YouTube', () => {
    expect(Object.keys(site.social)).toEqual(['instagram', 'facebook', 'youtube']);
    expect(site.social.instagram).toMatch(/^https:\/\/www\.instagram\.com\//);
  });
  it('map links point to Google Maps directions', () => {
    expect(site.contact.directions).toMatch(/^https:\/\/www\.google\.com\/maps\/dir\/\?api=1&destination=/);
    expect(site.contact.mapEmbed).toMatch(/output=embed$/);
  });
  it('every stream subject has a syllabus for I and II PUC', () => {
    for (const s of streams) for (const c of s.combinations) for (const subj of c.subjects) {
      expect(syllabus[subj], subj).toBeTruthy();
      expect(syllabus[subj].first.length).toBeGreaterThan(3);
      expect(syllabus[subj].second.length).toBeGreaterThan(3);
    }
  });
  it('stream course references exist', () => {
    for (const s of streams) for (const id of s.courses) expect(courses.find((c) => c.id === id), id).toBeTruthy();
  });
  it('enquiry purposes mention every integrated course', () => {
    for (const c of courses) expect(enquiryPurposes.some((p) => p.includes(c.short))).toBe(true);
  });
  it('all data icons exist in the icon map', () => {
    const used = [...fiveE, ...facilities, ...trust.objectives, ...college.objectives, ...courses, ...streams].map((x) => x.icon);
    for (const i of used) expect(iconNames, i).toContain(i);
  });
});

describe('routes & SEO', () => {
  const paths = routes.map((r) => r.path);

  it('every menu link is a real page or a redirect', () => {
    const links = navLinks.flatMap((n) => (n.children ? n.children.map((c) => c.to) : [n.to]));
    for (const l of links) expect(paths.includes(l) || l in redirects, l).toBe(true);
  });
  it('redirects point to real pages', () => {
    for (const [from, to] of Object.entries(redirects)) {
      expect(paths, `${from} → ${to}`).toContain(to);
      expect(paths).not.toContain(from);
    }
  });
  it('titles and descriptions are unique and well-sized', () => {
    expect(new Set(routes.map((r) => r.title)).size).toBe(routes.length);
    expect(new Set(routes.map((r) => r.description)).size).toBe(routes.length);
    for (const r of routes) {
      expect(r.title.length, r.path).toBeLessThanOrEqual(100);
      expect(r.description.length, r.path).toBeGreaterThanOrEqual(50);
      expect(r.description.length, r.path).toBeLessThanOrEqual(250);
    }
  });
  it('every course has a page', () => {
    for (const c of courses) expect(paths).toContain(`/courses/${c.id}`);
  });
  it('builds canonical URLs on the custom domain', () => {
    expect(canonicalUrl('/')).toBe('https://excellencypucollege.com/');
    expect(canonicalUrl('/about/trust')).toBe('https://excellencypucollege.com/about/trust/');
  });
  it('normalises paths and falls back to the 404 entry', () => {
    expect(normalizePath('/contact/')).toBe('/contact');
    expect(normalizePath('/')).toBe('/');
    expect(getSeo('/contact/').path).toBe('/contact');
    expect(getSeo('/nope')).toBe(notFoundSeo);
  });
});

describe('static files', () => {
  const pub = path.resolve(__dirname, '../../public');
  it('school list is a sorted, de-duplicated array of names', () => {
    const list = JSON.parse(fs.readFileSync(path.join(pub, 'data/schools.json'), 'utf8'));
    expect(list.length).toBeGreaterThan(500);
    expect(new Set(list.map((s) => s.toLowerCase())).size).toBe(list.length);
    expect(list.every((s) => typeof s === 'string' && s.length >= 5)).toBe(true);
  });
  it('custom domain CNAME is set', () => {
    expect(fs.readFileSync(path.join(pub, 'CNAME'), 'utf8').trim()).toBe('excellencypucollege.com');
  });
  it('logo, icons and social image exist', () => {
    for (const f of ['Excellency_pu_college_logo.jpeg', 'icon-192.png', 'icon-512.png', 'og-image.jpg', 'favicon.png', 'site.webmanifest']) {
      expect(fs.existsSync(path.join(pub, f)), f).toBe(true);
    }
  });
});
