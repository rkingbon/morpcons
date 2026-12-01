/** @mc-source  Letter Tile: idle ↔ placed — the tilted tile drops, straightens and clicks onto the rack. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const C = [12, 12.75];
const tile = (d) => ({ d, origin: C, y: -3, rotate: -10, placed: { y: 0, rotate: 0 } });

export default registerMorpCon(defineMorpCon({
  name: 'letter-tile',
  title: 'Letter Tile',
  category: 'type',
  tier: 'paid',
  tags: ['letter tile', 'word game', 'scrabble', 'tile', 'spell', 'letters'],
  states: ['idle', 'placed'],
  duration: 520,
  parts: {
    tile: tile(rect(5, 6, 14, 13.5, 2.5)),
    aLegs: tile(poly([7.8, 16.5], [10.8, 9], [13.8, 16.5])),
    aBar: tile(line(9.1, 13.6, 12.5, 13.6)),
    points: tile(line(16.4, 15, 16.4, 16.5)),
    rack: { d: line(3, 21.5, 21, 21.5), placed: { d: line(3, 21.5, 21, 21.5) } },
  },
  timing: {
    tile: { ease: 'in' },
    aLegs: { ease: 'in' },
    aBar: { ease: 'in' },
    points: { ease: 'in' },
  },
  transitions: {
    'idle>placed': { rack: { delay: 0.7, span: 0.3, pop: 0.05 } },
    'placed>idle': {
      tile: { ease: 'out' },
      aLegs: { ease: 'out' },
      aBar: { ease: 'out' },
      points: { ease: 'out' },
    },
  },
}));
