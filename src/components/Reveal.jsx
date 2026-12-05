import { useEffect, useRef, useState } from 'react';

// Fades content in as it scrolls into view.
// SSR-safe: the pre-rendered HTML is fully visible (good for SEO and no-JS
// visitors). After the page loads, only elements that are still below the
// fold are hidden and then animated in when they scroll into view.
export default function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useRef(null);
  const [state, setState] = useState('idle'); // idle | pending | in

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (el.getBoundingClientRect().top < window.innerHeight) return undefined; // already visible
    setState('pending');
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState('in');
          io.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const cls = state === 'idle' ? '' : state === 'pending' ? 'reveal' : 'reveal reveal--in';
  return (
    <Tag
      ref={ref}
      className={`${cls} ${className}`.trim() || undefined}
      style={state === 'in' && delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}
