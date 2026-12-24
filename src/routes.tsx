import { posts } from './journal';
import * as P from './pages';
export const routes: Record<string, { nav?: string; title: string; desc: string; page: () => React.ReactNode }> = {
  '/': { nav: 'Home', title: 'Ramsha Sindhu | Style, Alorii and life', desc: 'The personal publication of Ramsha Sindhu: fashion, entrepreneurship, travel and kindness.', page: P.Home },
  '/my-style': { nav: 'My Style', title: 'My Style | Ramsha Sindhu', desc: 'Seven looks, styling ideas, accessories and a seasonal moodboard.', page: P.Style },
  '/journal': { nav: 'Journal', title: 'Journal | Ramsha Sindhu', desc: 'Articles on fashion, styling, lifestyle, creativity and reflection.', page: P.Journal },
  '/travel': { nav: 'Lifestyle & Travel', title: 'Lifestyle & Travel | Ramsha Sindhu', desc: 'Postcards, places and everyday rituals.', page: P.Travel },
  '/my-journey': { nav: 'My Journey', title: 'My Journey | Ramsha Sindhu', desc: 'Meet Ramsha Sindhu: her philosophy, interests and journey.', page: P.MyJourney },
  '/projects': { nav: 'Projects', title: 'Projects and Alorii | Ramsha Sindhu', desc: 'Ramsha Sindhu’s entrepreneurial journey and her jewellery business, Alorii.', page: P.Projects },
  '/kindness': { nav: 'Kindness', title: 'Kindness | Ramsha Sindhu', desc: 'Helping others, giving back and a vision for the future.', page: P.Kind },
  '/connect': { nav: 'Connect', title: 'Connect | Ramsha Sindhu', desc: 'Collaborate with Ramsha Sindhu and find her social links.', page: P.Connect },
  ...Object.fromEntries(posts.map(p => [`/journal/${p.slug}`, { title: `${p.title} | Ramsha Sindhu`, desc: p.body[0], page: () => <P.Article slug={p.slug} /> }])) };
export const missing = { title: 'Page not found | Ramsha Sindhu', desc: 'This page could not be found.', page: () => <section className="center"><h1>Page not found</h1><a className="more" href="/">Go home</a></section> };
