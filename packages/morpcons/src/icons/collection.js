/** @mc-source  Collection: idle ↔ added — the tilted card straightens into the stack as its plus folds into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const C = [12, 15.5];
const tilt = { origin: C, rotate: -9, x: 0.6, y: 0.6, added: { rotate: 0, x: 0, y: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'collection',
  title: 'Collection',
  category: 'community',
  tier: 'paid',
  tags: ['collection', 'save to board', 'saved', 'curate', 'pinboard', 'favorites'],
  states: ['idle', 'added'],
  duration: 700,
  parts: {
    back: { d: line(7, 3.5, 17, 3.5) },
    mid: { d: line(5, 6.5, 19, 6.5) },
    card: { d: rect(3, 9.5, 18, 12, 2), ...tilt },
    long: { d: line(12, 12.5, 12, 18.5), ...tilt, added: { ...tilt.added, d: line(10.8, 18, 15.5, 13) } },
    short: { d: line(9, 15.5, 15, 15.5), ...tilt, added: { ...tilt.added, d: line(8.5, 15.7, 10.8, 18) } },
  },
  timing: { card: { span: 0.6, ease: 'outBack' }, long: { span: 0.7, ease: 'outBack' }, short: { span: 0.7, ease: 'outBack' } },
}));
