import { areas, type Entry } from './profile';
import { Title } from './Editorial';

export const Areas = () => <section className="portfolio"><Title>What I’m building on</Title>
  <ul>{areas.map(a => <li key={a.name}><small>{a.level}</small><h3>{a.name}</h3><p>{a.summary}</p>{a.level === 'Experience' && <p><b>{a.evidence}</b></p>}</li>)}</ul></section>;

// Renders nothing until there is something real to show.
export const Entries = ({ heading, list }: { heading: string; list: Entry[] }) => list.length ? <section className="portfolio"><Title>{heading}</Title>
  <ul>{list.map(e => <li key={e.title}><h3>{e.title}</h3><p>{e.summary}</p>{e.link && <a className="more" href={e.link} target="_blank" rel="noopener noreferrer">Visit {e.title}</a>}</li>)}</ul></section> : null;
