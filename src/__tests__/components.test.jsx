import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, act, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { useState } from 'react';
import SchoolSelect, { filterSchools, OTHER_SCHOOL, resetSchoolCache } from '../components/SchoolSelect.jsx';
import LeadPopup from '../components/LeadPopup.jsx';
import FiveE from '../components/FiveE.jsx';
import Social from '../components/Social.jsx';
import EnquiryForm, { validateEnquiry } from '../components/EnquiryForm.jsx';
import { SAMPLE_SCHOOLS } from '../test/setup.js';
import { LEAD_KEY } from '../lib/api.js';
import { fiveE } from '../data/site.js';

describe('filterSchools', () => {
  it('matches every typed word, case- and punctuation-insensitive', () => {
    expect(filterSchools(SAMPLE_SCHOOLS, 'delhi north')).toEqual(['Delhi Public School Bangalore North']);
    expect(filterSchools(SAMPLE_SCHOOLS, 'DPS')).toEqual([]);
    expect(filterSchools(SAMPLE_SCHOOLS, 'public')).toHaveLength(3);
  });
  it('ranks names that start with the query first', () => {
    const list = ['Abc National School', 'National Public School'];
    expect(filterSchools(list, 'national')[0]).toBe('National Public School');
  });
  it('returns the first entries for an empty query and respects the limit', () => {
    expect(filterSchools(SAMPLE_SCHOOLS, '', 2)).toEqual(SAMPLE_SCHOOLS.slice(0, 2));
  });
});

function SchoolHarness({ onChange = () => {} }) {
  const [value, setValue] = useState('');
  const [other, setOther] = useState('');
  return (
    <>
      <SchoolSelect id="s" value={value} other={other} onChange={(v) => { setValue(v); onChange(v); }} onOtherChange={setOther} />
      <output data-testid="value">{value}</output>
    </>
  );
}

describe('<SchoolSelect>', () => {
  it('loads the list, filters as you type and selects a school', async () => {
    resetSchoolCache();
    render(<SchoolHarness />);
    const input = screen.getByRole('combobox', { name: /school studied/i });
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: 'kendriya' } });
    const option = await screen.findByRole('option', { name: 'Kendriya Vidyalaya Hebbal' });
    fireEvent.mouseDown(option);
    expect(screen.getByTestId('value')).toHaveTextContent('Kendriya Vidyalaya Hebbal');
    expect(input).toHaveValue('Kendriya Vidyalaya Hebbal');
  });

  it('supports the keyboard (arrows + Enter)', async () => {
    resetSchoolCache();
    render(<SchoolHarness />);
    const input = screen.getByRole('combobox');
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: 'delhi' } });
    await screen.findByRole('option', { name: 'Delhi Public School Bangalore North' });
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(screen.getByTestId('value')).toHaveTextContent('Delhi Public School Bangalore South');
  });

  it('always offers "Others" and then shows a text field', async () => {
    resetSchoolCache();
    render(<SchoolHarness />);
    const input = screen.getByRole('combobox');
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: 'zzz not a school' } });
    expect(await screen.findByText(/No match/)).toBeInTheDocument();
    fireEvent.mouseDown(screen.getByRole('option', { name: /Others/ }));
    expect(screen.getByTestId('value')).toHaveTextContent(OTHER_SCHOOL);
    expect(screen.getByLabelText(/Enter your school name/)).toBeInTheDocument();
  });

  it('clears the selection when the text is edited again', async () => {
    resetSchoolCache();
    const onChange = vi.fn();
    render(<SchoolHarness onChange={onChange} />);
    const input = screen.getByRole('combobox');
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: 'bishop' } });
    fireEvent.mouseDown(await screen.findByRole('option', { name: 'Bishop Cotton Boys School' }));
    fireEvent.change(input, { target: { value: 'bishop c' } });
    expect(onChange).toHaveBeenLastCalledWith('');
  });
});

describe('<LeadPopup>', () => {
  const renderPopup = (path = '/') => render(<MemoryRouter initialEntries={[path]}><LeadPopup /></MemoryRouter>);

  it('opens after a short delay with a scholarship test link', () => {
    vi.useFakeTimers();
    renderPopup();
    expect(screen.queryByRole('dialog')).toBeNull();
    act(() => { vi.advanceTimersByTime(2600); });
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByRole('link', { name: /Excellency Scholarship Test/ })).toHaveAttribute('href', '/scholarship-test');
  });

  it('re-opens 30 seconds after being closed without submitting', () => {
    vi.useFakeTimers();
    renderPopup();
    act(() => { vi.advanceTimersByTime(2600); });
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog')).toBeNull();
    act(() => { vi.advanceTimersByTime(29000); });
    expect(screen.queryByRole('dialog')).toBeNull();
    act(() => { vi.advanceTimersByTime(1500); });
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('does not open on the scholarship test page', () => {
    vi.useFakeTimers();
    renderPopup('/scholarship-test');
    act(() => { vi.advanceTimersByTime(40000); });
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('treats email as optional but rejects an invalid one', async () => {
    vi.useFakeTimers();
    renderPopup();
    act(() => { vi.advanceTimersByTime(2600); });
    vi.useRealTimers();
    expect(screen.getByText('(optional)')).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText(/Full name/), { target: { value: 'Ravi Kumar' } });
    fireEvent.change(screen.getByLabelText(/Mobile number/), { target: { value: '9876543210' } });
    fireEvent.change(screen.getByLabelText(/Purpose/), { target: { value: 'Campus visit' } });
    fireEvent.change(screen.getByLabelText(/^Email/), { target: { value: 'not-an-email' } });
    fireEvent.click(screen.getByRole('button', { name: /Submit/ }));
    expect(screen.getByText('Enter a valid email address')).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText(/^Email/), { target: { value: '' } });
    fireEvent.click(screen.getByRole('button', { name: /Submit/ }));
    expect(await screen.findByText(/Thank you, Ravi/)).toBeInTheDocument();
  });

  it('validates and stops showing once submitted', async () => {
    vi.useFakeTimers();
    renderPopup();
    act(() => { vi.advanceTimersByTime(2600); });
    vi.useRealTimers();
    fireEvent.click(screen.getByRole('button', { name: /Submit/ }));
    expect(screen.getByText('Please enter your name')).toBeInTheDocument();
    expect(screen.getByText('Please select a purpose')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Full name/), { target: { value: 'Asha Kumar' } });
    fireEvent.change(screen.getByLabelText(/Mobile number/), { target: { value: '9876543210' } });
    fireEvent.change(screen.getByLabelText(/^Email/), { target: { value: 'asha@example.com' } });
    fireEvent.change(screen.getByLabelText(/Purpose/), { target: { value: 'Campus visit' } });
    fireEvent.click(screen.getByRole('button', { name: /Submit/ }));
    expect(await screen.findByText(/Thank you, Asha/)).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem(LEAD_KEY))).toMatchObject({ name: 'Asha Kumar', purpose: 'Campus visit' });
  });

  it('never opens for a visitor who already submitted', () => {
    localStorage.setItem(LEAD_KEY, JSON.stringify({ name: 'x' }));
    vi.useFakeTimers();
    renderPopup();
    act(() => { vi.advanceTimersByTime(60000); });
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});

describe('<FiveE>', () => {
  it('renders the full motto and switches the active value on click', () => {
    render(<FiveE />);
    const tabs = screen.getAllByRole('tab');
    expect(tabs).toHaveLength(5);
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    fireEvent.click(tabs[3]);
    expect(tabs[3]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[0]).toHaveAttribute('aria-selected', 'false');
    for (const e of fiveE) expect(screen.getAllByText(e.word).length).toBeGreaterThan(0);
  });
  it('supports arrow-key navigation', () => {
    render(<FiveE />);
    const tabs = screen.getAllByRole('tab');
    fireEvent.keyDown(tabs[0], { key: 'ArrowLeft' });
    expect(tabs[4]).toHaveAttribute('aria-selected', 'true');
  });
});

describe('<Social>', () => {
  it('links Instagram and shows Facebook / YouTube as coming soon', () => {
    render(<Social />);
    expect(screen.getByRole('link', { name: /Instagram/ })).toHaveAttribute('href', expect.stringContaining('instagram.com'));
    expect(screen.getByRole('img', { name: /Facebook – coming soon/ })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /YouTube – coming soon/ })).toBeInTheDocument();
  });
});

describe('<EnquiryForm>', () => {
  it('validateEnquiry treats email as optional', () => {
    const base = { name: 'Asha Kumar', phone: '9876543210', email: '', message: 'Hello there' };
    expect(validateEnquiry(base)).toEqual({});
    expect(validateEnquiry({ ...base, email: 'bad' })).toHaveProperty('email');
    expect(validateEnquiry({ ...base, message: '' })).toHaveProperty('message');
    expect(validateEnquiry({ ...base, message: '' }, { requireMessage: false })).toEqual({});
  });
  it('shows a confirmation after a valid submission', async () => {
    render(<EnquiryForm />);
    fireEvent.change(screen.getByLabelText(/Full name/), { target: { value: 'Asha Kumar' } });
    fireEvent.change(screen.getByLabelText(/Mobile number/), { target: { value: '9876543210' } });
    fireEvent.change(screen.getByLabelText(/Message/), { target: { value: 'Please share the fee details.' } });
    fireEvent.click(screen.getByRole('button', { name: /Send enquiry/ }));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/Thank you/));
  });
  it('silently drops bot submissions (honeypot)', async () => {
    const { container } = render(<EnquiryForm />);
    fireEvent.change(screen.getByLabelText(/Full name/), { target: { value: 'Spam Bot' } });
    fireEvent.change(screen.getByLabelText(/Mobile number/), { target: { value: '9876543210' } });
    fireEvent.change(screen.getByLabelText(/Message/), { target: { value: 'buy now buy now' } });
    fireEvent.change(container.querySelector('.hp input'), { target: { value: 'http://spam' } });
    fireEvent.click(screen.getByRole('button', { name: /Send enquiry/ }));
    await waitFor(() => expect(screen.getByRole('status')).toBeInTheDocument());
    expect(localStorage.getItem(LEAD_KEY)).toBeNull();
  });
});
