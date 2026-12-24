import * as c from './content';
// TO USE YOUR OWN: put files in public/videos and public/photos, then write e.g. src: '/videos/hero.mp4'.
const mix = (id: number, size = 360) => ({ src: `https://assets.mixkit.co/videos/${id}/${id}-${size}.mp4`, poster: `https://assets.mixkit.co/videos/${id}/${id}-thumb-${size}-0.jpg`, stock: true });
export const heroFilm = mix(18219, 720);
export const films = { from: 'Venice', clips: [
  { ...mix(4600), title: 'The narrow way', note: 'An old alley' }, { ...mix(10165), title: 'By water', note: 'Through the canals' },
  { ...mix(4469), title: 'Quiet hour', note: 'An empty canal' }, { ...mix(4646), title: 'Lanterns', note: 'The canal at night' }] };
// One entry per destination. Each needs exactly three scenes: arrival, experience, feeling.
const scene = (name: string, caption: string, photo: c.Photo) => ({ name, caption, photo });
export const destinations = [
  { place: 'Venice', title: 'An Italian day', scenes: [
    scene('The Arrival', 'First sight: water where a road should be.', c.postcards[1]),
    scene('The Experience', 'Canals, old walls and boats going by.', c.socialPhotos[3]),
    scene('The Feeling', 'Warm sky, slow water, a little longer.', c.panorama)] },
  { place: 'The Italian coast', title: 'A day by the sea', scenes: [
    scene('The Arrival', 'Colour stacked above the water.', c.postcards[2]),
    scene('The Experience', 'Harbour paths and painted doors.', c.moodPhotos[4]),
    scene('The Feeling', 'Salt air and an unhurried evening.', c.moodPhotos[3])] }];
