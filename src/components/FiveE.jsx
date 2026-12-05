import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { fiveE } from '../data/site.js';

const INTERVAL = 4000;

/**
 * The institution motto as five interactive "E" tiles. Auto-advances every few
 * seconds (paused on hover / focus and for reduced-motion users); click, hover
 * or arrow keys select a value.
 */
export default function FiveE({ compact = false }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [auto, setAuto] = useState(false);
  const tabs = useRef([]);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    setAuto(true);
  }, []);

  useEffect(() => {
    if (!auto || paused) return undefined;
    const id = setTimeout(() => setActive((a) => (a + 1) % fiveE.length), INTERVAL);
    return () => clearTimeout(id);
  }, [auto, paused, active]);

  const onKeyDown = (e) => {
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (active + dir + fiveE.length) % fiveE.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div
      className={`five-e ${compact ? 'five-e--compact' : ''} ${auto && !paused ? 'is-auto' : ''}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <p className="five-e__line">
        {fiveE.map((e, i) => (
          <span key={e.word} className={i === active ? 'is-active' : ''}>
            <b>{e.word}</b> {e.in}{i < fiveE.length - 1 ? ', ' : '.'}
          </span>
        ))}
      </p>
      <div className="five-e__tiles" role="tablist" aria-label="Institution motto – the five E's" onKeyDown={onKeyDown}>
        {fiveE.map((e, i) => (
          <button
            key={e.word}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`five-e-${i}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            className={`five-e__tile five-e__tile--${e.color}`}
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
          >
            <span className="five-e__head">
              <span className="five-e__icon"><Icon name={e.icon} size={22} /></span>
              <span className="five-e__letter" aria-hidden="true">E</span>
            </span>
            <b className="five-e__word">{e.word}</b>
            <span className="five-e__in">{e.in}</span>
            <span className="five-e__value">{e.value}</span>
            <span className="five-e__bar" aria-hidden="true"><span key={`${active}-${paused}`} /></span>
          </button>
        ))}
      </div>
    </div>
  );
}
