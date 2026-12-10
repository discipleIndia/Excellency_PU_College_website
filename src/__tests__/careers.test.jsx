import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, within, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Careers, { ageOn, resumeError, validateCareer, emptyCareer, fileToBase64 } from '../pages/Careers.jsx';
import { navLinks } from '../data/site.js';
import { routes } from '../data/seo.js';
import * as api from '../lib/api.js';

const TODAY = new Date(2026, 11, 10);
const pdf = (size = 1000, name = 'resume.pdf') => new File([new Uint8Array(size)], name, { type: 'application/pdf' });
const valid = {
  ...emptyCareer, categories: ['Teaching Staff'], name: 'Asha Kumar', phone: '9876543210', email: 'asha@example.com',
  dob: '1990-05-20', qualification: 'M.Sc, B.Ed', experience: '3–5 years', location: 'Bengaluru',
};

describe('career form rules', () => {
  it('computes age from a date of birth', () => {
    expect(ageOn('2008-12-10', TODAY)).toBe(18);
    expect(ageOn('2008-12-11', TODAY)).toBe(17);
    expect(ageOn('2001-02-30', TODAY)).toBeNaN();
    expect(ageOn('', TODAY)).toBeNaN();
  });

  it('accepts only PDF / DOC / DOCX résumés up to 2 MB', () => {
    expect(resumeError(null)).toMatch(/upload/i);
    expect(resumeError(pdf())).toBe('');
    expect(resumeError(pdf(1000, 'cv.DOCX'))).toBe('');
    expect(resumeError(pdf(1000, 'cv.exe'))).toMatch(/PDF, DOC or DOCX/);
    expect(resumeError(pdf(1000, 'pdf'))).toMatch(/PDF, DOC or DOCX/);
    expect(resumeError(pdf(0))).toMatch(/empty/);
    expect(resumeError(pdf(2 * 1024 * 1024 + 1))).toMatch(/2 MB/);
  });

  it('requires every field and at least one category', () => {
    expect(validateCareer(valid, pdf(), TODAY)).toEqual({});
    const e = validateCareer(emptyCareer, null, TODAY);
    expect(Object.keys(e).sort()).toEqual(
      ['categories', 'dob', 'email', 'experience', 'location', 'name', 'phone', 'qualification', 'resume'].sort(),
    );
    expect(validateCareer({ ...valid, dob: '2015-01-01' }, pdf(), TODAY)).toHaveProperty('dob');
  });

  it('reads a file as base64 without the data-URL prefix', async () => {
    const b64 = await fileToBase64(new File(['hello'], 'a.pdf'));
    expect(b64).toBe(btoa('hello'));
  });

  it('is in the menu and the sitemap', () => {
    expect(navLinks.map((l) => l.to)).toContain('/careers');
    expect(routes.map((r) => r.path)).toContain('/careers');
  });
});

describe('<Careers>', () => {
  const renderPage = () => render(<MemoryRouter><Careers /></MemoryRouter>);

  it('shows Teaching and Non-Teaching sections that open the same form with the matching box ticked', () => {
    renderPage();
    expect(screen.queryByRole('form')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /Non-Teaching Staff/ }));
    expect(screen.getByRole('button', { name: /Non-Teaching Staff/ })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('checkbox', { name: 'Non-Teaching Staff' })).toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'Teaching Staff' })).not.toBeChecked();
    // Switching section keeps both choices and opens the other panel.
    fireEvent.click(screen.getByRole('button', { name: /^Teaching Staff/ }));
    expect(screen.getByRole('checkbox', { name: 'Teaching Staff' })).toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'Non-Teaching Staff' })).toBeChecked();
    for (const label of [/Full name/, /Mobile number/, /^Email/, /Date of birth/, /qualification/i, /Experience/, /Current location/, /Upload résumé/]) {
      expect(screen.getByLabelText(label)).toBeInTheDocument();
    }
  });

  it('validates and submits the application with the résumé', async () => {
    const spy = vi.spyOn(api, 'submitToSheet');
    renderPage();
    fireEvent.click(screen.getByRole('button', { name: /^Teaching Staff/ }));
    fireEvent.click(screen.getByRole('button', { name: /Submit application/ }));
    expect(screen.getByText('Please enter your full name.')).toBeInTheDocument();
    expect(screen.getByText('Please upload your résumé.')).toBeInTheDocument();
    expect(spy).not.toHaveBeenCalled();

    fireEvent.change(screen.getByLabelText(/Full name/), { target: { value: 'Asha Kumar' } });
    fireEvent.change(screen.getByLabelText(/Mobile number/), { target: { value: '+91 98765 43210' } });
    fireEvent.change(screen.getByLabelText(/^Email/), { target: { value: 'asha@example.com' } });
    fireEvent.change(screen.getByLabelText(/Date of birth/), { target: { value: '1990-05-20' } });
    fireEvent.change(screen.getByLabelText(/qualification/i), { target: { value: 'M.Sc, B.Ed' } });
    fireEvent.change(screen.getByLabelText(/Experience/), { target: { value: '3–5 years' } });
    fireEvent.change(screen.getByLabelText(/Current location/), { target: { value: 'Yelahanka, Bengaluru' } });
    fireEvent.change(screen.getByLabelText(/Upload résumé/), { target: { files: [new File(['%PDF-1.4'], 'asha-cv.pdf', { type: 'application/pdf' })] } });
    expect(screen.getByText('asha-cv.pdf')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Submit application/ }));

    expect(await screen.findByRole('status')).toHaveTextContent(/application and résumé have been received/);
    expect(spy).toHaveBeenCalledWith('career', expect.objectContaining({
      name: 'Asha Kumar', phone: '9876543210', category: 'Teaching Staff', dob: '1990-05-20',
      resumeName: 'asha-cv.pdf', resumeData: btoa('%PDF-1.4'),
    }));
    spy.mockRestore();
  });

  it('rejects a wrong file type as soon as it is chosen', () => {
    renderPage();
    fireEvent.click(screen.getByRole('button', { name: /^Teaching Staff/ }));
    fireEvent.change(screen.getByLabelText(/Upload résumé/), { target: { files: [new File(['x'], 'photo.png')] } });
    expect(screen.getByText('Upload a PDF, DOC or DOCX file.')).toBeInTheDocument();
  });
});

describe('api.sanitize keeps the résumé intact', () => {
  it('does not truncate resumeData but still limits normal fields', () => {
    const big = 'A'.repeat(100000);
    const out = api.sanitize({ resumeData: big, name: 'x'.repeat(900) });
    expect(out.resumeData).toHaveLength(100000);
    expect(out.name).toHaveLength(500);
  });
});
