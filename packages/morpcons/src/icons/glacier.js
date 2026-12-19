/** @mc-source  Glacier: intact ↔ melting — the ice slumps and drips while a chunk breaks off the cliff into the water. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

const ICE = (h) => poly([3, 18], [4, 9 + h], [8, 5.5 + h], [11, 8 + h], [15, 4.5 + h], [16.5, 18]);
const DRIP = (x, y) => `M ${x} ${y} C ${x} ${y} ${x - 1} ${y + 1.4} ${x - 1} ${y + 2} C ${x - 1} ${y + 2.6} ${x + 1} ${y + 2.6} ${x + 1} ${y + 2} C ${x + 1} ${y + 1.4} ${x} ${y} ${x} ${y} Z`;
const drip = (dy) => ({ opacity: 0, scale: 0.3, melting: { opacity: 1, scale: 1, y: dy } });

export default registerMorpCon(defineMorpCon({
  name: 'glacier',
  title: 'Glacier',
  category: 'ecology',
  tier: 'paid',
  tags: ['glacier', 'ice', 'melting', 'climate', 'arctic'],
  states: ['intact', 'melting'],
  duration: 800,
  parts: {
    ice: { d: ICE(0), melting: { d: ICE(2.5) } },
    crack: { d: poly([8, 5.5], [9, 11], [11, 8]), melting: { d: poly([8, 8], [9, 12.5], [11, 10.5]) } },
    chunk: { d: poly([15, 4.5], [19.5, 8], [20.5, 18], [16.5, 18]), origin: [20.5, 18], melting: { rotate: 12, x: -0.5, y: 3, opacity: 0.5 } },
    d1: { d: DRIP(6, 11.5), origin: [6, 13], ...drip(1) },
    water: { d: 'M 2 20.5 Q 4.5 19 7 20.5 T 12 20.5 T 17 20.5 T 22 20.5' },
  },
  timing: { ice: { span: 0.8 }, crack: { span: 0.8 } },
  transitions: {
    'intact>melting': { chunk: { delay: 0.2, span: 0.7, ease: 'in' }, d1: { delay: 0.4, span: 0.6, ease: 'out' } },
    'melting>intact': { d1: { span: 0.3 }, chunk: { span: 0.7, ease: 'outBack' } },
  },
}));
