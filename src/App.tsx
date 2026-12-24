import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import * as c from './content';
import { startMotion } from './motion';
import { routes, missing } from './routes';

const clean = (p: string) => p.replace(/(\.html|\/)$/, '').replace(/^\/index$/, '') || '/';

// A small History API router. The single-file preview passes `hash` and uses #/paths instead.
export function App({ initial, hash }: { initial: string; hash?: boolean }) {
  const [path, setPath] = useState(clean(initial));
  const [menu, setMenu] = useState(false);
  const scroll = useRef<number | null>(null);
  const route = routes[path] ?? missing;

  useEffect(() => {
    history.scrollRestoration = 'manual';
    const show = (y: number) => { scroll.current = y; setMenu(false); setPath(clean(hash ? location.hash.slice(1) || '/' : location.pathname)); };
    const pop = () => show(history.state?.y ?? 0);
    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest('a');
      const to = a?.getAttribute('href');
      if (!to?.startsWith('/') || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a!.target) return;
      e.preventDefault();
      history.replaceState({ y: scrollY }, '');
      history.pushState({ y: 0 }, '', hash ? `#${to}` : to);
      show(0);
    };
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false);
    addEventListener('popstate', pop); document.addEventListener('click', click); addEventListener('keydown', key);
    return () => { removeEventListener('popstate', pop); document.removeEventListener('click', click); removeEventListener('keydown', key); };
  }, [hash]);

  useLayoutEffect(() => {
    document.title = route.title;
    document.querySelector('meta[name=description]')?.setAttribute('content', route.desc);
    document.querySelector('link[rel=canonical]')?.setAttribute('href', `https://ramshasindhu.com${path}`);
  }, [path, route]);
  useEffect(() => {
    if (scroll.current !== null) window.scrollTo({ top: scroll.current, behavior: 'instant' });
    return startMotion();
  }, [path]);

  return <>
    <button className="skip" onClick={() => document.querySelector('main')?.focus()}>Skip to content</button>
    <div className="progress" aria-hidden="true" />
    <header>
      <a className="brand" href="/">Ramsha Sindhu</a>
      <button className="toggle" aria-expanded={menu} aria-controls="nav" onClick={() => setMenu(!menu)}>{menu ? 'Close' : 'Menu'}</button>
      <nav id="nav" className={menu ? 'open' : ''} aria-label="Main">{Object.entries(routes).filter(([, r]) => r.nav).map(([to, r]) =>
        <a key={to} href={to} aria-current={path === to || (to !== '/' && path.startsWith(to + '/')) ? 'page' : undefined}>{r.nav}</a>)}</nav>
    </header>
    <main key={path} tabIndex={-1}><route.page /></main>
    <footer><small>Inspiration photography from Unsplash. It does not show Ramsha or Alorii pieces.</small><span>© Ramsha Sindhu</span>{c.socials.map(s => s.url ? <a key={s.name} href={s.url}>{s.name}</a> : <span key={s.name}>{s.name} soon</span>)}</footer>
  </>;
}
