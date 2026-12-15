/** @mc-source  Scratch Card: covered → scratched — a zigzag scrape clears the silver coating and uncovers a star. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, polar, polygon, rect } from '../shapes.js';

const star = polygon(...Array.from({ length: 10 }, (_, i) => polar(12, 12.3, i % 2 ? 1.5 : 3.4, -90 + i * 36)));
const scrape = poly([6.5, 9], [9, 15.5], [11, 8.5], [13, 15.5], [15, 8.5], [17.5, 15]);

export default registerMorpCon(defineMorpCon({
  name: 'scratch-card',
  title: 'Scratch Card',
  category: 'games',
  tier: 'paid',
  tags: ['scratch', 'card', 'lottery', 'prize', 'reveal'],
  states: ['covered', 'scratched'],
  duration: 700,
  parts: {
    scrape: { role: 'mask', d: scrape, maskWidth: 3.2, draw: 0, scratched: { draw: 1 } },
    card: { d: rect(3, 5, 18, 14, 2) },
    coat: { d: rect(6.5, 8.5, 11, 7, 1), fill: 1, mask: 'scrape' },
    star: { d: star, origin: [12, 12.3], scale: 0.7, scratched: { scale: 1 } },
  },
  transitions: {
    'covered>scratched': { scrape: { span: 0.75, ease: 'inOut' }, star: { delay: 0.6, span: 0.4, ease: 'outBack', pop: 0.2 } },
    'scratched>covered': { star: { span: 0.3 }, scrape: { delay: 0.2, span: 0.6, ease: 'inOut' } },
  },
}));
