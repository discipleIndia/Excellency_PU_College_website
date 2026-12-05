import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Search, ChevronDown, Check, PlusCircle } from 'lucide-react';

export const OTHER_SCHOOL = '__other__';

// The school list (public/data/schools.json) is loaded once, on demand.
let cache = null;
export function loadSchools(url = '/data/schools.json') {
  if (!cache) {
    cache = fetch(url)
      .then((r) => (r.ok ? r.json() : []))
      .then((list) => (Array.isArray(list) ? list.filter((s) => typeof s === 'string') : []))
      .catch(() => {
        cache = null; // allow a retry later
        return [];
      });
  }
  return cache;
}
export const resetSchoolCache = () => { cache = null; };

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

/** Every word typed must appear in the name; names starting with the query rank first. */
export function filterSchools(list, query, limit = 60) {
  const q = norm(query);
  if (!q) return list.slice(0, limit);
  const words = q.split(' ');
  const hits = [];
  for (const name of list) {
    const n = norm(name);
    if (words.every((w) => n.includes(w))) hits.push([n.startsWith(q) ? 0 : n.includes(` ${words[0]}`) || n.startsWith(words[0]) ? 1 : 2, name]);
  }
  hits.sort((a, b) => a[0] - b[0] || a[1].localeCompare(b[1]));
  return hits.slice(0, limit).map((h) => h[1]);
}

/**
 * Accessible searchable dropdown (ARIA combobox) for the candidate's school,
 * with an "Others" option that reveals a free-text field.
 */
export default function SchoolSelect({ value, other, onChange, onOtherChange, error, otherError, id: idProp }) {
  const autoId = useId();
  const id = idProp || `school-${autoId}`;
  const listId = `${id}-list`;
  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState(value && value !== OTHER_SCHOOL ? value : '');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const wrap = useRef(null);
  const listRef = useRef(null);
  const otherRef = useRef(null);

  useEffect(() => {
    let alive = true;
    loadSchools().then((list) => { if (alive) { setSchools(list); setLoading(false); } });
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    const onDoc = (e) => { if (wrap.current && !wrap.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  const results = useMemo(() => filterSchools(schools, query), [schools, query]);
  const options = [...results, OTHER_SCHOOL];

  useEffect(() => { setActive(0); }, [query]);
  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView?.({ block: 'nearest' });
  }, [active, open]);

  const choose = (opt) => {
    setOpen(false);
    if (opt === OTHER_SCHOOL) {
      setQuery('');
      onChange(OTHER_SCHOOL);
      setTimeout(() => otherRef.current?.focus(), 0);
    } else {
      setQuery(opt);
      onChange(opt);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); setActive((a) => Math.min(a + 1, options.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === 'Enter' && open) { e.preventDefault(); choose(options[active]); }
    else if (e.key === 'Escape') setOpen(false);
  };

  const isOther = value === OTHER_SCHOOL;

  return (
    <div className={`field ${error ? 'field--error' : ''}`} ref={wrap}>
      <label htmlFor={id}>School studied (10th) <span className="req">*</span></label>
      <div className={`combo ${open ? 'is-open' : ''}`}>
        <Search size={18} className="combo__icon" aria-hidden="true" />
        <input
          id={id}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={open ? `${id}-opt-${active}` : undefined}
          aria-invalid={!!error}
          autoComplete="off"
          placeholder={isOther ? 'Others – my school is not listed' : 'Type to search your school'}
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); if (value) onChange(''); }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
        />
        <button type="button" className="combo__toggle" tabIndex={-1} aria-label="Show schools" onClick={() => setOpen((o) => !o)}>
          <ChevronDown size={18} aria-hidden="true" />
        </button>
        {open && (
          <ul className="combo__list" id={listId} role="listbox" ref={listRef} aria-label="Schools">
            {loading && <li className="combo__status">Loading schools…</li>}
            {!loading && !results.length && <li className="combo__status">No match for “{query}”. Choose “Others” below.</li>}
            {options.map((opt, i) => (
              <li
                key={opt}
                id={`${id}-opt-${i}`}
                data-index={i}
                role="option"
                aria-selected={value === opt}
                className={`combo__opt ${i === active ? 'is-active' : ''} ${opt === OTHER_SCHOOL ? 'combo__opt--other' : ''}`}
                onMouseDown={(e) => { e.preventDefault(); choose(opt); }}
                onMouseEnter={() => setActive(i)}
              >
                {opt === OTHER_SCHOOL ? (
                  <><PlusCircle size={16} aria-hidden="true" /> Others – my school is not listed</>
                ) : (
                  <>{opt}{value === opt && <Check size={16} aria-hidden="true" />}</>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
      {error && <div className="field__error">{error}</div>}
      {isOther && (
        <div className={`field combo__other ${otherError ? 'field--error' : ''}`}>
          <label htmlFor={`${id}-other`}>Enter your school name <span className="req">*</span></label>
          <input id={`${id}-other`} ref={otherRef} value={other} onChange={(e) => onOtherChange(e.target.value)}
            aria-invalid={!!otherError} placeholder="School name and area" maxLength={150} />
          {otherError && <div className="field__error">{otherError}</div>}
        </div>
      )}
      <p className="form-note combo__credit">School list: © OpenStreetMap contributors</p>
    </div>
  );
}
