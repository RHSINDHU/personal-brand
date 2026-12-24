import { useEffect, useRef, useState } from 'react';
import { heroFilm, films, destinations } from './films';
import { Frame } from './Frame';
import { Title } from './Editorial';

type Clip = { src: string; poster?: string; stock?: boolean };
// Plays only while on screen, never automatically for reduced-motion visitors.
function Video({ clip, label, paused }: { clip: Clip; label: string; paused: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current!; v.muted = true;
    if (paused || matchMedia('(prefers-reduced-motion: reduce)').matches) { v.pause(); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play()?.catch(() => {}); else v.pause(); }, { threshold: 0.25 });
    io.observe(v); return () => io.disconnect();
  }, [paused]);
  return <video ref={ref} src={clip.src} poster={clip.poster} aria-label={label} muted loop playsInline preload="none" />;
}
const Pause = ({ on, set }: { on: boolean; set: (v: boolean) => void }) => <button className="pause" onClick={() => set(!on)}>{on ? 'Play film' : 'Pause film'}</button>;

export function CinematicHero() {
  const [paused, set] = useState(false);
  return <section className="hero cine">
    <div className="stage"><Video clip={heroFilm} label="Temporary film: a woman in a red dress walking through a park" paused={paused} />{heroFilm.stock && <small>Temporary stock film, not Ramsha</small>}</div>
    <div className="name"><h1 aria-label="RAMSHA SINDHU"><span>RAMSHA</span> <span>SINDHU</span></h1>
      <p className="trio">Style · Alorii · Travel</p><p className="motto">Feel good. Dress well. <i>Be yourself.</i></p></div>
    <div className="foot"><small>Issue No. 07</small><small>Scroll</small><Pause on={paused} set={set} /></div>
  </section>;
}

export function Scenes() {
  const [n, setN] = useState(0); const d = destinations[n];
  return <section className="scenes"><p className="hand">{d.place}</p><Title>{`${d.title}, in three scenes`}</Title>
    <div className="chips" role="group" aria-label="Destination">{destinations.map((x, i) => <button key={x.place} aria-pressed={i === n} onClick={() => setN(i)}>{x.place}</button>)}</div>
    <ol key={n}>{d.scenes.map((s, i) => <li key={s.name}><Frame photo={s.photo} sizes="(max-width: 800px) 90vw, 40vw" /><div><b>{['I', 'II', 'III'][i]}.</b><h3>{s.name}</h3><p>{s.caption}</p></div></li>)}</ol></section>;
}

export function MovingPictures() {
  const [paused, set] = useState(false);
  return <section className="films"><Title>Moving Pictures</Title><p className="from">From {films.from}</p><Pause on={paused} set={set} />
    <ul>{films.clips.map((f, i) => <li key={f.title} className="reveal"><div><Video clip={f} label={`${f.title}: ${f.note}`} paused={paused} /></div><p><i>0{i + 1}</i><b>{f.title}</b><span>{f.note}{f.stock ? ' · stock film' : ''}</span></p></li>)}</ul></section>;
}
