import * as c from './content';

export function Frame({ photo, className = '', eager, sizes = '(max-width: 800px) 100vw, 50vw' }: { photo: c.Photo; className?: string; eager?: boolean; sizes?: string }) {
  const at = (w: number) => `${photo.src}?auto=format&fit=crop&q=70&w=${w}`;
  return <figure data-par="50" className={`frame reveal ${className}`}>
    {photo.src ? <img src={photo.stock ? at(900) : photo.src} srcSet={photo.stock ? [480, 900, 1400, 2000].map(w => `${at(w)} ${w}w`).join(', ') : undefined}
      sizes={sizes} alt={photo.alt ?? photo.label} loading={eager ? 'eager' : 'lazy'} decoding="async" />
      : <figcaption>{photo.label}<small>Placeholder for your photo</small></figcaption>}
    {photo.stock && <span className="tag">Inspiration</span>}
  </figure>;
}

