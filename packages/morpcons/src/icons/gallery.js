/** @mc-source  Gallery: grid ↔ fanned — the four tiles of the photo grid gather into a fanned stack of photo cards. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, polygon } from '../shapes.js';

const PIVOT = [12, 20];
const CARD = [[7.5, 7.5], [16.5, 7.5], [16.5, 20], [7.5, 20]];
const turn = (deg) => {
  const a = (deg * Math.PI) / 180;
  return CARD.map(([x, y]) => {
    const dx = x - PIVOT[0], dy = y - PIVOT[1];
    return [PIVOT[0] + dx * Math.cos(a) - dy * Math.sin(a), PIVOT[1] + dx * Math.sin(a) + dy * Math.cos(a)];
  });
};
const sq = (x, y, s = 7.5) => [[x, y], [x + s, y], [x + s, y + s], [x, y + s]];

const FRONT = polygon(...CARD);
const card = (grid, fan) => ({ d: polygon(...grid), fanned: { d: polygon(...fan) } });

export default registerMorpCon(defineMorpCon({
  name: 'gallery',
  title: 'Gallery',
  category: 'camera',
  tier: 'free',
  tags: ['gallery', 'photos', 'images', 'library'],
  states: ['grid', 'fanned'],
  duration: 620,
  parts: {
    m: { role: 'mask', d: polygon(...sq(13.5, 13.5)), fill: 1, maskWidth: 2.4, fanned: { d: polygon([7.5, 7.5], [16.5, 7.5], [16.5, 23.5], [7.5, 23.5]) } },
    left: { ...card(sq(3, 3), turn(-24)), mask: 'm' },
    right: { ...card(sq(13.5, 3), turn(24)), mask: 'm' },
    under: { ...card(sq(3, 13.5), CARD), mask: 'm' },
    front: card(sq(13.5, 13.5), CARD),
    ridge: { d: poly([9.5, 17.5], [12, 14.5], [14.5, 17.5]), opacity: 0, fanned: { opacity: 1 } },
  },
  timing: { ridge: { span: 0.4 } },
  transitions: {
    'grid>fanned': { ridge: { delay: 0.6, span: 0.4 } },
  },
}));
