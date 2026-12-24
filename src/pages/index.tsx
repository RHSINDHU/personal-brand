import { useState, type ReactNode } from 'react';
import * as c from '../content';
import { posts } from '../journal';
import { Frame } from '../Frame';
import { Title, No, Band, Philosophy, StylingEdit, Moodboard } from '../Editorial';
import * as S from '../sections';
import { Areas, Entries } from '../Portfolio';
import { projects, achievements, services, collaborations } from '../profile';
import { CinematicHero, Scenes, MovingPictures } from '../Film';

const More = ({ to, children }: { to: string; children: string }) => <a className="more" href={to}>{children}</a>;
const Head = ({ kind, k, title, intro, children }: { kind: string; k: string; title: string; intro: string; children?: ReactNode }) =>
  <section className={`head-${kind} masthead`}><div><p className="hand">{k}</p><Title as="h1">{title}</Title><p>{intro}</p></div>{children}</section>;
const Cards = ({ list }: { list: typeof posts }) => <ul className="cards">{list.map(p => <li key={p.slug}><a href={`/journal/${p.slug}`}><Frame photo={p.photo} sizes="(max-width: 800px) 90vw, 33vw" /><small>{p.cat}, draft</small><h3>{p.title}</h3></a></li>)}</ul>;

export const Home = () => <>
  <CinematicHero /><Band text="Issue No. 07, the art of being yourself" /><Philosophy />
  <section className="teaser"><div><No n="02" t="My Style" /><Title>The fashion pages</Title><p>Seven looks, a styling edit and a moodboard.</p><More to="/my-style">Explore My Style</More></div>
    {[c.style[0], c.style[1], c.looks[0]].map(p => <Frame key={p.label} photo={p} sizes="30vw" />)}</section>
  <section><No n="03" t="Latest in the Journal" /><Title>Fresh pages</Title><Cards list={posts.slice(0, 3)} /><More to="/journal">Read the Journal</More></section>
  <S.Alorii /><p className="center"><More to="/projects">See the founder story</More></p>
  <section className="teaser rev"><div><No n="04" t="Lifestyle and travel" /><Title>Postcards and places</Title><More to="/travel">Turn the postcards</More></div>{c.postcards.map(p => <Frame key={p.label} photo={p} sizes="30vw" />)}</section>
  <section className="kind"><Title>A little more kindness</Title><p className="big">Helping people is personally meaningful to me.</p><More to="/kindness">Read about kindness</More></section>
  <section className="center"><Title>Meet the woman behind it</Title><More to="/my-journey">My Journey</More> <More to="/connect">Connect</More></section>
</>;

export const Style = () => <>
  <Head kind="style" k="the fashion pages" title="My Style" intro="Modern, with a mix of timeless and trendy pieces. Confident and tasteful, always my own." />
  <S.StyleGallery /><S.SevenLooks /><StylingEdit /><Moodboard /></>;

export function Journal() {
  const cats = ['All', ...new Set(posts.map(p => p.cat))]; const [cat, setCat] = useState('All');
  return <><Head kind="journal" k="notes and essays" title="The Journal" intro="Fashion, styling, lifestyle, creativity and personal reflections." />
    <section><div className="chips" role="group" aria-label="Categories">{cats.map(x => <button key={x} aria-pressed={x === cat} onClick={() => setCat(x)}>{x}</button>)}</div>
      <Cards key={cat} list={posts.filter(p => cat === 'All' || p.cat === cat)} /></section></>;
}

export function Article({ slug }: { slug: string }) {
  const p = posts.find(x => x.slug === slug)!;
  return <article className="article"><section><small>{p.cat}, draft awaiting approval</small><Title as="h1">{p.title}</Title><Frame photo={p.photo} eager />
    {p.body.map(t => <p key={t}>{t}</p>)}<More to="/journal">Back to the Journal</More></section>
    <section><h2>Keep reading</h2><Cards list={posts.filter(x => x !== p).slice(0, 3)} /></section></article>;
}

export const Travel = () => <>
  <Head kind="travel" k="wish you were here" title="Lifestyle and Travel" intro="Places, small rituals and memories worth keeping."><Frame photo={c.panorama} eager sizes="100vw" /></Head>
  <Scenes />
  <MovingPictures />
  <S.Postcards />
  {['A destination story', 'An everyday ritual', 'A memory to keep'].map((t, i) => <section key={t} className={`dispatch ${i % 2 ? 'rev' : ''}`}><Frame photo={c.moodPhotos[[3, 2, 8][i]]} /><div><No n={`0${i + 2}`} t={i === 1 ? 'Lifestyle' : 'Travel'} /><Title>{t}</Title><p>Your own words and photographs will live here.</p></div></section>)}</>;

export const MyJourney = () => <>
  <Head kind="journey" k="hello, I’m" title="Ramsha Sindhu" intro="Fashion, creativity, entrepreneurship, lifestyle, travel and kindness."><Frame photo={c.portrait} /></Head>
  <S.Story />
  <Areas />
  <Entries heading="Milestones" list={achievements} />
  <section><ol className="chapters">{[['Where it began', 'Awaiting your words and approval.'], ['My philosophy', 'Feel good. Dress well. Be yourself.'], ['What I love', 'Style, travel, making things and helping people.'], ['Where I’m going', 'A personal brand that grows with my experience.']].map(([h, t]) => <li key={h} className="reveal"><h2>{h}</h2><p>{t}</p></li>)}</ol></section></>;

export const Projects = () => <>
  <Head kind="projects" k="made with intention" title="Projects" intro="My entrepreneurial journey, beginning with Alorii." />
  <S.Alorii /><p className="center"><a className="more" href="https://alorii.com" target="_blank" rel="noopener noreferrer">Visit Alorii.com</a></p>
  <Entries heading="More projects" list={projects.filter(x => x.title !== 'Alorii')} /></>;

export const Kind = () => <>
  <Head kind="kind" k="with care" title="Kindness" intro="Giving back in ways that are useful, respectful and sincere." />
  <S.Kindness />
  <section className="letter"><Title>A vision for later</Title><p>I hope to establish my own organisation in the future. It does not exist yet, and this page will grow with the idea.</p><p>Meaningful initiatives will be added here as they happen.</p></section></>;

export const Connect = () => <>
  <Head kind="connect" k="say hello" title="Connect" intro="Collaborations, conversations and social links." />
  <S.Contact />
  <section><ul className="values">{[['Brand collaborations', 'Fashion and lifestyle partnerships.'], ['Styling and content', 'Creative ideas to make together.'], ['Kindness', 'Initiatives worth supporting.']].map(([h, t]) => <li key={h}><b>{h}</b>{t}</li>)}</ul></section>
  <Entries heading="Services" list={services} />
  <Entries heading="Collaborations" list={collaborations} />
  <S.Social /></>;
