import { useEffect, useRef, useState } from 'react';
import * as c from './content';
import { Frame } from './Frame';
import { Title, No } from './Editorial';

export function StyleGallery() {
  const [open, setOpen] = useState<number | null>(null);
  const box = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (open !== null && !box.current?.open) box.current?.showModal(); }, [open]);
  const step = (d: number) => setOpen(o => (o! + d + c.style.length) % c.style.length);
  return <section id="style" className="style">
        <No n="01" t="My Style" /><Title>The wardrobe, in frames</Title>
        <div className="mosaic">{c.style.map((ph, i) => <button key={ph.label} className={`m${i}`} onClick={() => setOpen(i)} aria-label={`View ${ph.label}`}><Frame photo={ph} /></button>)}
          <p className="hand h-a">the detail makes it</p><p className="aside">Modern, with a mix of timeless and trendy pieces.</p></div>
        <dialog ref={box} onClose={() => setOpen(null)} aria-label="Style gallery" onKeyDown={e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}>
          {open !== null && <><Frame key={open} photo={c.style[open]} className="in" />
            <div><button onClick={() => step(-1)}>Previous</button><button onClick={() => box.current?.close()}>Close</button><button onClick={() => step(1)}>Next</button></div></>}
        </dialog>
      </section>;
}
export function SevenLooks() {
  const [at, setAt] = useState(0);
  const rail = useRef<HTMLUListElement>(null);
  useEffect(() => { const on = (e: Event) => setAt((e as CustomEvent<number>).detail); addEventListener('look', on); return () => removeEventListener('look', on); }, []);
  const go = (i: number) => {
    const el = rail.current; if (!el) return;
    const s = el.closest<HTMLElement>('.seven')!;
    if (s.classList.contains('pin')) return window.scrollTo({ top: s.offsetTop + (i / 6) * (s.offsetHeight - innerHeight), behavior: 'smooth' });
    const item = el.children[Math.max(0, Math.min(6, i))] as HTMLElement;
    el.scrollTo({ left: item.offsetLeft - (el.children[0] as HTMLElement).offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  const onRail = () => {
    if (rail.current!.closest('.pin')) return;
    const el = rail.current!; const step = (el.children[1] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft;
    setAt(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 ? 6 : Math.round(el.scrollLeft / step));
  };
  return <section id="looks" className="seven" aria-labelledby="seven">
        <div className="sticky"><div className="head"><Title id="seven">Seven Looks</Title>
          <div><span aria-live="polite">{at + 1} of 7</span><button disabled={at === 0} onClick={() => go(at - 1)}>Previous</button><button disabled={at === 6} onClick={() => go(at + 1)}>Next</button></div></div>
        <ul ref={rail} onScroll={onRail} tabIndex={0} aria-label="Seven looks, scroll sideways">{c.looks.map((ph, i) => <li key={ph.label}><Frame photo={ph} sizes="(max-width: 800px) 78vw, 26vw" /><p><i>0{i + 1}</i> {ph.label}</p></li>)}</ul></div>
      </section>;
}
export function Postcards() {
  const [flipped, setFlipped] = useState<number[]>([]);
  return <section id="travel" className="travel"><No n="01" t="Travel" /><Title>Postcards & Places</Title><p>Select a card to turn it over.</p>
        <Frame photo={c.panorama} className="pano" sizes="100vw" />
        <div>{c.postcards.map((ph, i) => { const f = flipped.includes(i); return <button key={ph.label} className={`card ${f ? 'flip' : ''}`} aria-pressed={f} onClick={() => setFlipped(f ? flipped.filter(x => x !== i) : [...flipped, i])}>
          <span className="front" aria-hidden={f}><Frame photo={ph} /></span><span className="back" aria-hidden={!f}>Your story from {ph.label} or your own destination.</span></button>; })}</div>
      </section>;
}
export function Alorii() {
  return <section id="alorii" className="alorii">
        <Frame photo={c.jewels[0]} className="j0" />
        <div className="words reveal"><No n="01" t="The Founder Edit" /><h2>Alorii</h2><p>My jewellery business: the ideas, the details and the making of it.</p><ol>{['The first idea', 'Making and choosing', 'What comes next'].map(t => <li key={t}><b>{t}</b><span>Your words to come.</span></li>)}</ol></div>
        <Frame photo={c.jewels[1]} className="j1" /><Frame photo={c.jewels[2]} className="j2" />
      </section>;
}
export function Story() {
  return <section id="story" className="story"><Frame photo={c.portrait} /><div><h2>A story still being written.</h2><p>My introduction is coming soon.</p></div></section>;
}
export function Kindness() {
  return <section id="kindness" className="kind"><div className="reveal"><No n="01" t="Values" /><Title>A Little More Kindness</Title><p className="big">Helping people is personally meaningful to me.</p><p>I hope to establish my own organisation one day.</p><ul className="values">{[['Notice', 'Pay attention to what someone needs.'], ['Give', 'Time and care count too.'], ['Grow', 'A future vision, built patiently.']].map(([h, t]) => <li key={h}><b>{h}</b>{t}</li>)}</ul></div></section>;
}
export function Social() {
  return <section id="social" className="social"><No n="09" t="The Social Edit" /><Title>Reels, coming soon</Title>
        <ul className="reels">{c.socialPhotos.map(p => <li key={p.label}><Frame photo={p} sizes="(max-width: 800px) 55vw, 18vw" /></li>)}</ul></section>;
}
export function Contact() {
  return <section id="contact" className="contact"><h2>Let’s create together.</h2><p>Open to future brand collaborations.</p>
        {c.email ? <a href={`mailto:${c.email}`}>Email me</a> : <p>Contact details coming soon.</p>}</section>;
}
