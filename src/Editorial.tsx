import { useEffect, useState } from 'react';
import * as c from './content';
import { Frame } from './Frame';

export function Title({ children, id, as: H = 'h2' }: { children: string; id?: string; as?: 'h1' | 'h2' }) {
  return <H id={id} className="reveal split" aria-label={children}>{children.split(' ').map((w, i) => <span key={i} aria-hidden="true"><b style={{ transitionDelay: `${i * 90}ms` }}>{w}</b>{' '}</span>)}</H>;
}
export const No = ({ n, t }: { n: string; t: string }) => <p className="no reveal"><i>{n}</i>{t}</p>;

const ideas = [
  ['Feel good', 'Start with what feels comfortable. Ease shows in the way you carry an outfit.'],
  ['Confidence', 'Choose the piece that makes you stand a little taller, then keep the rest simple.'],
  ['Individuality', 'Borrow ideas, never a whole identity. The detail you love is what makes it yours.']];

export function Philosophy() {
  const [on, setOn] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setOn(Number((e.target as HTMLElement).dataset.i))), { rootMargin: '-45% 0px -45%' });
    document.querySelectorAll('.idea').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
  return <section id="philosophy" className="philo" data-enter><No n="01" t="The Style Philosophy" /><Title>Feel good. Dress well. Be yourself.</Title>
    <div className="story-grid"><div className="stick">{c.philosophy.map((p, i) => <div key={p.label} className={on === i ? 'layer on' : 'layer'}><Frame photo={p} /></div>)}</div>
      <div>{ideas.map(([h, t], i) => <article key={h} data-i={i} className={on === i ? 'idea on' : 'idea'}><h3>{h}</h3><p>{t}</p></article>)}</div></div></section>;
}

const edits = [
  { tab: 'Outfits', head: 'One blazer, three ways', tips: ['With straight denim and loafers.', 'Over a long, fluid dress.', 'With matching tailored trousers.'], photo: c.editPhotos[0] },
  { tab: 'Colour', head: 'Quiet combinations', tips: ['Dusty rose with charcoal.', 'Ivory with champagne gold.', 'Soft grey with white.'], photo: c.editPhotos[1] },
  { tab: 'Accessories', head: 'The finishing layer', tips: ['Let one piece of jewellery lead.', 'Match the mood of bag and shoe, not the exact colour.', 'Sunglasses can sharpen a soft outfit.'], photo: c.editPhotos[2] },
  { tab: 'Tips', head: 'Before you leave', tips: ['Sit, walk and reach in the outfit.', 'Photograph looks you love.', 'Tailor the piece you wear most.'], photo: c.editPhotos[3] }];

export function StylingEdit() {
  const [n, setN] = useState(0); const e = edits[n];
  return <section id="edit" className="edit"><div><No n="03" t="The Styling Edit" /><Title>{e.head}</Title>
    <div className="chips" role="group" aria-label="Styling topics">{edits.map((x, i) => <button key={x.tab} aria-pressed={i === n} onClick={() => setN(i)}>{x.tab}</button>)}</div>
    <p className="hand">try one, keep what feels like you</p>
    <ol key={n} className="swap">{e.tips.map(t => <li key={t}>{t}</li>)}</ol></div>
    <div data-par="40"><Frame key={e.photo.src} photo={e.photo} sizes="(max-width: 800px) 90vw, 36vw" /></div></section>;
}

const moods = [
  { name: 'Spring', colours: ['#E5CBCA', '#F8F5EF', '#C7AD7B'], textures: 'Silk, cotton poplin', photos: c.moodPhotos.slice(0, 3) },
  { name: 'Summer', colours: ['#FFFDF9', '#E9D8B8', '#B9C4C9'], textures: 'Linen, raffia', photos: c.moodPhotos.slice(3, 6) },
  { name: 'Autumn', colours: ['#B99395', '#C7AD7B', '#2E2B2D'], textures: 'Wool, soft leather', photos: c.moodPhotos.slice(6, 9) },
  { name: 'Winter', colours: ['#2E2B2D', '#D9D6D3', '#F8F5EF'], textures: 'Cashmere, satin', photos: c.moodPhotos.slice(9, 12) }];

export function Moodboard() {
  const [n, setN] = useState(0); const [tint, setTint] = useState(''); const m = moods[n];
  return <section id="moodboard" className="mood" style={{ background: tint ? `${tint}55` : undefined }}><No n="04" t="The Moodboard" /><Title>Collect a season</Title>
    <div className="chips" role="group" aria-label="Season">{moods.map((x, i) => <button key={x.name} aria-pressed={i === n} onClick={() => { setN(i); setTint(''); }}>{x.name}</button>)}</div>
    <div key={n} className="board swap">{m.photos.map((p, i) => <div key={p.label} className={`b${i}`} data-par={20 + i * 25}><Frame photo={p} sizes="(max-width: 800px) 50vw, 28vw" /></div>)}
      <div className="swatches">{m.colours.map(k => <button key={k} style={{ background: k }} aria-label={`Tint board ${k}`} aria-pressed={tint === k} onClick={() => setTint(tint === k ? '' : k)} />)}</div>
      <p className="hand">pin, mix, begin again</p><p className="texture">{m.textures}</p></div></section>;
}

export const Band = ({ text }: { text: string }) => <div className="band" data-slide="-35" aria-hidden="true"><p>{text}</p></div>;
