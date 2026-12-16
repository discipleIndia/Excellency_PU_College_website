import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App.jsx';
import { validateCandidate, schoolName } from '../pages/ScholarshipTest.jsx';
import { OTHER_SCHOOL } from '../components/SchoolSelect.jsx';
import { routes } from '../data/seo.js';
import { render as ssrRender } from '../entry-server.jsx';

const renderAt = (path) => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);

describe('every page renders', () => {
  it.each(routes.map((r) => r.path))('%s', (path) => {
    renderAt(path);
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });

  it('unknown URLs show the 404 page', () => {
    renderAt('/does-not-exist');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Page not found');
  });

  it.each([
    ['/test', 'Scholarship Test'],
    ['/about/chairman', 'Director’s Message'],
    ['/about/management', 'Advisory Board'],
    ['/about', 'About College'],
    ['/academics', 'Science Stream'],
  ])('old URL %s redirects to %s', (from, heading) => {
    renderAt(from);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(heading);
  });
});

describe('header & footer', () => {
  it('header has no Instagram icon and no Admissions tab, but has Apply Now', () => {
    renderAt('/');
    const header = screen.getByRole('banner');
    expect(within(header).queryByLabelText(/instagram/i)).toBeNull();
    const nav = within(header).getByRole('navigation', { name: 'Main' });
    expect(within(nav).queryByRole('link', { name: 'Admissions' })).toBeNull();
    expect(within(nav).getByRole('link', { name: 'Apply Now' })).toHaveAttribute('href', '/admissions');
    expect(within(nav).getByRole('link', { name: 'Scholarship Test' })).toBeInTheDocument();
  });

  it('footer shows both emails, social icons and a directions link', () => {
    renderAt('/');
    const footer = screen.getByRole('contentinfo');
    expect(within(footer).getByRole('link', { name: 'director@excellencypucollege.com' })).toHaveAttribute('href', 'mailto:director@excellencypucollege.com');
    expect(within(footer).getByRole('link', { name: 'excellencypucollege@gmail.com' })).toHaveAttribute('href', 'mailto:excellencypucollege@gmail.com');
    expect(within(footer).getByRole('link', { name: /Instagram/ })).toBeInTheDocument();
    expect(within(footer).getByLabelText(/Facebook/)).toBeInTheDocument();
    expect(within(footer).getByLabelText(/YouTube/)).toBeInTheDocument();
    expect(within(footer).getByRole('link', { name: /Get directions/ }).getAttribute('href')).toMatch(/google\.com\/maps\/dir/);
  });

  it('dropdown menus open on click', () => {
    renderAt('/');
    fireEvent.click(screen.getByRole('button', { name: /Integrated Courses/ }));
    expect(screen.getByRole('button', { name: /Integrated Courses/ })).toHaveAttribute('aria-expanded', 'true');
    const items = screen.getAllByRole('menuitem').map((m) => m.textContent);
    expect(items).toEqual(expect.arrayContaining(['IIT-JEE', 'NEET', 'CET', 'IPMAT', 'CUET', 'CA Foundation']));
  });
});

describe('home page', () => {
  it('shows the institution motto interactively and the Indian students photo', () => {
    renderAt('/');
    expect(screen.getByRole('heading', { name: /five E’s of Excellency/ })).toBeInTheDocument();
    expect(screen.getByRole('tablist', { name: /Institution motto/ })).toBeInTheDocument();
    expect(screen.getByAltText(/Indian college students/)).toBeInTheDocument();
    expect(screen.getByTitle(/Map showing/)).toBeInTheDocument();
  });
});

describe('about pages', () => {
  it('trust page lists founding trustees and the registered office', () => {
    renderAt('/about/trust');
    const table = screen.getByRole('table');
    expect(within(table).getAllByRole('row')).toHaveLength(6);
    expect(within(table).getByText('Shri K. H. Mari Bettaiah')).toBeInTheDocument();
    expect(screen.getByText(/No. 51\/49/)).toBeInTheDocument();
  });
  it('advisory board shows all 9 members', () => {
    renderAt('/about/advisory-board');
    expect(screen.getByText('Dr. A. M. Suresh')).toBeInTheDocument();
    expect(screen.getByText('Joint Secretary')).toBeInTheDocument();
    expect(document.querySelectorAll('.advisor')).toHaveLength(9);
    expect(screen.getByRole('link', { name: /Satheesh on LinkedIn/ })).toHaveAttribute('href', 'https://www.linkedin.com/in/satheesh987/');
  });
  it('advisory board shows the secretary photo and LinkedIn profile', () => {
    renderAt('/about/advisory-board');
    expect(screen.getByRole('img', { name: 'Mr. K. M. Shivaprasad' })).toHaveAttribute('src', '/images/team/shivaprasad-km.jpg');
    expect(screen.getByRole('link', { name: /Shivaprasad on LinkedIn/ }))
      .toHaveAttribute('href', 'https://www.linkedin.com/in/shivaprasad-k-m-65760519/');
  });
  it('about college has vision, mission, objectives and promise', () => {
    renderAt('/about/college');
    expect(screen.getByRole('heading', { name: 'Vision' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Mission' })).toBeInTheDocument();
    expect(screen.getByText('Institutional Promise')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Competitive Examination Preparation/ })).toBeInTheDocument();
  });
  it('director page links to LinkedIn', () => {
    renderAt('/about/director');
    expect(screen.getByRole('link', { name: /LinkedIn/ })).toHaveAttribute('href', 'https://www.linkedin.com/in/shivaprasad-k-m-65760519/');
  });
});

describe('other pages', () => {
  it('academics shows the syllabus for the chosen stream and links to faculty', () => {
    renderAt('/academics/commerce?combo=EBAC&subject=Accountancy');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Commerce Stream');
    expect(screen.getByRole('tab', { name: /Accountancy/ })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('link', { name: /Commerce faculty/ })).toHaveAttribute('href', '/academics/faculty/commerce');
  });
  it('faculty page shows a coming-soon state', () => {
    renderAt('/academics/faculty/science');
    expect(screen.getByRole('heading', { name: /Faculty profiles coming soon/ })).toBeInTheDocument();
  });
  it('campus page has facilities and no images', () => {
    renderAt('/campus');
    expect(screen.getByText('Science Laboratories')).toBeInTheDocument();
    expect(screen.getByRole('main').querySelectorAll('img')).toHaveLength(0);
  });
  it('admissions page has an application form', () => {
    renderAt('/admissions');
    expect(screen.getByRole('button', { name: /Submit application/ })).toBeInTheDocument();
  });
});

describe('scholarship test', () => {
  const valid = { name: 'Asha Kumar', phone: '9876543210', email: '', fatherName: 'Ravi Kumar', fatherPhone: '9123456789', school: 'Kendriya Vidyalaya Hebbal', schoolOther: '', website: '' };

  it('validateCandidate: email is optional, other fields are required', () => {
    expect(validateCandidate(valid)).toEqual({});
    expect(validateCandidate({ ...valid, email: 'bad' })).toHaveProperty('email');
    expect(validateCandidate({ ...valid, fatherName: '' })).toHaveProperty('fatherName');
    expect(validateCandidate({ ...valid, fatherPhone: '123' })).toHaveProperty('fatherPhone');
    expect(validateCandidate({ ...valid, school: '' })).toHaveProperty('school');
    expect(validateCandidate({ ...valid, school: OTHER_SCHOOL, schoolOther: '' })).toHaveProperty('schoolOther');
    expect(validateCandidate({ ...valid, school: OTHER_SCHOOL, schoolOther: 'My School' })).toEqual({});
  });

  it('schoolName marks free-text schools', () => {
    expect(schoolName(valid)).toBe('Kendriya Vidyalaya Hebbal');
    expect(schoolName({ ...valid, school: OTHER_SCHOOL, schoolOther: ' My School ' })).toBe('My School (Other)');
  });

  it('shows all candidate fields and blocks an empty form', () => {
    renderAt('/scholarship-test');
    for (const l of [/Candidate full name/, /^Mobile number/, /^Email/, /Father’s name/, /Father’s mobile number/]) {
      expect(screen.getByLabelText(l)).toBeInTheDocument();
    }
    expect(screen.getByRole('combobox', { name: /School studied/ })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Start Scholarship Test/ }));
    expect(screen.getByText(/Search and select your school/)).toBeInTheDocument();
    expect(screen.queryByText(/Question 1/)).toBeNull();
  });

  it('starts the test with valid details', async () => {
    renderAt('/scholarship-test');
    fireEvent.change(screen.getByLabelText(/Candidate full name/), { target: { value: 'Asha Kumar' } });
    fireEvent.change(screen.getByLabelText(/^Mobile number/), { target: { value: '9876543210' } });
    fireEvent.change(screen.getByLabelText(/Father’s name/), { target: { value: 'Ravi Kumar' } });
    fireEvent.change(screen.getByLabelText(/Father’s mobile number/), { target: { value: '9123456789' } });
    const combo = screen.getByRole('combobox', { name: /School studied/ });
    fireEvent.focus(combo);
    fireEvent.change(combo, { target: { value: 'hebbal' } });
    fireEvent.mouseDown(await screen.findByRole('option', { name: 'Kendriya Vidyalaya Hebbal' }));
    fireEvent.click(screen.getByRole('button', { name: /Start Scholarship Test/ }));
    expect(screen.getByText('Question 1')).toBeInTheDocument();
    expect(screen.getByRole('timer')).toHaveTextContent('15:00');
  });
});

describe('server-side rendering (pre-render)', () => {
  it.each(routes.map((r) => r.path))('renders %s to HTML', (path) => {
    const html = ssrRender(path);
    expect(html).toContain('<main');
    expect(html).toContain('<h1');
    expect(html.length).toBeGreaterThan(2000);
  });
});
