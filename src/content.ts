// Photos are free-licence Unsplash images (unsplash.com/license), used for inspiration only.
// To use your own: put a file in public/photos and write { label: 'Name', src: 'photos/file.jpg' }.
export type Photo = { label: string; alt?: string; src?: string; stock?: boolean; page?: string };
const s = (label: string, id: string, page: string, alt: string): Photo =>
  ({ label, alt, stock: true, page: `https://unsplash.com/photos/${page}`, src: `https://images.unsplash.com/photo-${id}` });
export const cover = [
  s('Cover','1618244965061-1d27b208d6e8','ydT30WRWeEc','Woman in a tailored coat beside a dark door'),
  s('Detail','1617038220319-276d3cfab638','5ngCICAXiH0','Gold twisted hoop earrings on white stones'),
  s('Movement','1603189343302-e603f7add05a','PKMvkg7vnUo','Silhouette in a wide-sleeved black jacket')
];
export const style = [
  s('Tailoring','1760320483828-38877a11549b','aHUu0fUdhbQ','Woman in a suit seated on a chair'),
  s('Evening','1779912217721-a3cc453ae9d6','yePFqWHER8I','Woman in a black satin outfit'),
  s('Accessories','1775203336387-85ffcd5992a6','QUrTEHLShcY','Woman in a beret and sunglasses'),
  s('Everyday','1780387477222-730504564368','IxacjtwPdGM','Woman in a beige jumpsuit smiling'),
  s('Layers','1652473291442-7a2e034a00d1','7LiRr9RWIoU','White coat and scarf')
];
export const looks = [
  s('The red blazer','1580478491436-fd6a937acc9e','qUp0UsT89BY','Woman in a red blazer on stairs'),
  s('Black coat','1610629737680-8a6daf3dadf7','3PgSkwoyIOM','Black coat and sunglasses'),
  s('Soft grey','1523264766116-1e09b3145b84','XUT7V_md7sc','Woman in a grey jacket'),
  s('City knit','1635631414456-6a9dc5051a3d','Q7y7GVH4mtI','Sweater and sunglasses'),
  s('Sharp lines','1613915617430-8ab0fd7c6baf','HlVjI5WmoQY','Blazer and trousers'),
  s('By the facade','1653159057664-3823f35568f5','gPaT3qVyvBk','Woman seated outside a building'),
  { label: 'Your own look' }
];
export const jewels = [
  s('Gold on silk','1777999745587-31af0844db6c','U2Xp9QExkSQ','Gold hoop earrings and necklace on white silk'),
  s('Rings','1633934542430-0905ccb5f050','NsH-CvU0deg','Hand wearing rings with a necklace'),
  s('Bracelet','1602173574767-37ac01994b2a','oO0JAOJhquk','Gold chain bracelet on a magazine')
];
export const journal = [
  s('Styling notes','1565537222174-2a43ca1c3462','AvnXTPOPVHY','Woman in sunglasses and a black top'),
  s('Accessories','1783541507490-edb026e2a961','HiGJ04wtX4w','Gold pendant on a textured surface'),
  s('Inspiration','1483181957632-8bda974cbc91','VFrcRtEQKL8','Woman holding shopping bags')
];
export const postcards = [
  s('Portofino','1549893072-4bc678117f45','EZT6qusWOBQ','Villas on the cliffs of Portofino'),
  s('Venice','1523906834658-6e24ef2386f9','hFXZ5cNfkOk','Rialto Bridge in Venice'),
  s('Manarola','1516483638261-f4dbaf036963','rknrvCrfS1k','Manarola village by the sea')
];
export const panorama = s('Venice at dusk','1498307833015-e7b400441eb8','zunQwMy5B6M','Gondolas on the Grand Canal under a warm sky');
export const portrait: Photo = { label: 'Your portrait' };
export const socials: { name: string; url?: string }[] = [{ name: 'Instagram' }, { name: 'TikTok' }];
export const email = '';
export const philosophy = [
  s('At ease', '1524686599807-08a16b19fefd', '0Q7JlibkDY0', 'Woman in sunglasses on a couch'),
  s('Poise', '1764264828457-2e7738c94411', 'oZNHB43KQbU', 'Suit in a hallway'),
  s('Yourself', '1578632292335-df3abbb0d586', 'Mhktr6dFD3I', 'Woman standing in a park'),
];
export const editPhotos = [
  s('Outfit', '1764674112417-4f1a2a67e197', 'iWQ0bLVrDGc', 'Stylish outfit against a dark wall'),
  s('Colour', '1562151270-c7d22ceb586a', 'FO-zQd7Wqio', 'Yellow dress under a blue sky'),
  s('Jewels', '1777126413365-f4113a23eeab', 'CxckOsgge8I', 'Rose gold jewellery set'),
  s('Detail', '1784850061466-410da2e6c3fb', 'frkQo-I8ebg', 'Woman posing by a wall'),
];
export const moodPhotos = [
  s('Pattern', '1766193232481-949baaf0e0a3', 'FMVH_K7lRzA', 'Patterned dress'),
  s('Display', '1722410180687-b05b50922362', 'vbsN7MUXyT4', 'Necklace display'),
  s('Street', '1515859005217-8a1f08870f59', 'vk4vjTNVrTg', 'White scooter by a building'),
  s('Hillside', '1782905891816-e42b92f678d7', 'YIQAvqbSyjw', 'Village above the sea'),
  s('Harbour', '1777994404844-a7da5d98a58d', 'Racqz_gECu4', 'Boats in a coastal village'),
  s('Mirror', '1786052347285-3ad7f12c738f', 'WFonAPTKxCU', 'Gold bracelets on a mirror'),
  s('Red', '1662532577856-e8ee8b138a8b', '1tjMpBTvFAA', 'Red outfit against the sky'),
  s('Rings', '1631982690223-8aa4be0a2497', 'wewzzx11ShI', 'Gold rings in a box'),
  s('Lake', '1501785888041-af3ef285b470', 'T7K4aEPoGGk', 'Boats on a lake'),
  s('Mono', '1574015974293-817f0ebebb74', 'UqT55tGBqzI', 'Black and white portrait'),
  s('Charcoal', '1787769499079-a74680d35ad5', 'BUVGUhqNbUM', 'Gold rings on charcoal'),
  s('Lights', '1551801319-ca06060f3fcc', 'PeLkhi_B3wI', 'Lit houses by the sea'),
];
export const socialPhotos = [
  s('Veil', '1779675258719-83281262612e', '6rL0XQb35d8', 'Sheer veil in a mirror'),
  s('Table', '1721807644561-9efcabee5c42', 'hVPCnpu1GSs', 'Jewellery on a table'),
  s('Venice', '1514890547357-a9ee288728e0', 'RKsLQoSnuTc', 'Venice by day'),
  s('Canal', '1658163724548-29ef00812a54', 'oyXYkH0jxJY', 'Boats on a canal'),
];
