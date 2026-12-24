// YOUR BRAND, AS IT GROWS. Only what is listed here (outside comments) appears on the site.
// An area can be 'Interest', 'Learning', or 'Experience'. 'Experience' must include proof in `evidence`.
export type Area = { name: string; summary: string } & ({ level: 'Interest' | 'Learning' } | { level: 'Experience'; evidence: string });
export type Entry = { title: string; summary: string; link?: string };

export const areas: Area[] = [
  { name: 'Fashion and styling', level: 'Interest', summary: 'Personal style, outfit ideas and inspiration.' },
  { name: 'Lifestyle and creativity', level: 'Interest', summary: 'Creative living and personal growth.' },
  { name: 'Travel', level: 'Interest', summary: 'Places, experiences and memories.' },
  { name: 'Entrepreneurship', level: 'Experience', evidence: 'Owner of Alorii, a jewellery business.', summary: 'Building my own brand.' },
  { name: 'Kindness', level: 'Interest', summary: 'Helping people and future community ideas.' },
  // Add when ready: project coordination and management, process improvement, fashion design,
  // creative direction, digital tools, ecommerce, websites.
];
export const projects: Entry[] = [{ title: 'Alorii', summary: 'My jewellery business.', link: 'https://alorii.com' }];
export const achievements: Entry[] = []; // e.g. { title: 'Course or award, year', summary: 'Issued by ...' }
export const services: Entry[] = [];     // add only what you are ready to deliver
export const collaborations: Entry[] = []; // add only with the partner's agreement
