import { useState } from 'react';
import { ImageIcon } from 'lucide-react';

// Image with a styled fallback if the file is missing or fails to load.
export default function Media({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div className={`placeholder ${className}`}>
        <div><ImageIcon size={36} aria-hidden="true" /><span>{alt}</span></div>
      </div>
    );
  }
  return <img className={className} src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />;
}
