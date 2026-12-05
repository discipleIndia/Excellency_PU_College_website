import { site } from '../data/site.js';

export default function Logo({ light = false, size = 'md' }) {
  const px = size === 'lg' ? 84 : 64;
  return (
    <span className={`logo logo--${size} ${light ? 'logo--light' : ''}`}>
      <img className="logo__mark" src={site.logo} alt={`${site.name} logo`} width={px} height={px} />
      <span className="logo__text">
        <span className="logo__name">{site.name}</span>
        <span className="logo__sub">{site.tagline}</span>
      </span>
    </span>
  );
}
