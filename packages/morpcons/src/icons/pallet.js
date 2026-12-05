/** @mc-source  Pallet: empty ↔ loaded — three boxes drop onto the slatted pallet one by one and settle into a pyramid. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const pal = ['deck', 'base', 'legL', 'legM', 'legR'];
const sink = (tm) => Object.fromEntries(pal.map((k) => [k, tm]));
const drop = (d) => ({ d, opacity: 0, y: -5, loaded: { opacity: 1, y: 0 } });

export default registerMorpCon(defineMorpCon({
  name: 'pallet',
  title: 'Pallet',
  category: 'shipping',
  tier: 'free',
  tags: ['pallet', 'skid', 'freight', 'load', 'cargo'],
  states: ['empty', 'loaded'],
  duration: 620,
  parts: {
    deck: { d: line(2.5, 11.5, 21.5, 11.5), loaded: { d: line(2.5, 15.5, 21.5, 15.5) } },
    base: { d: line(2.5, 17, 21.5, 17), loaded: { d: line(2.5, 21, 21.5, 21) } },
    legL: { d: line(4.5, 11.5, 4.5, 17), loaded: { d: line(4.5, 15.5, 4.5, 21) } },
    legM: { d: line(12, 11.5, 12, 17), loaded: { d: line(12, 15.5, 12, 21) } },
    legR: { d: line(19.5, 11.5, 19.5, 17), loaded: { d: line(19.5, 15.5, 19.5, 21) } },
    boxL: drop(rect(3.5, 9.5, 8, 6, 0.6)),
    boxR: drop(rect(12.5, 9.5, 8, 6, 0.6)),
    boxT: drop(rect(8, 3.5, 8, 6, 0.6)),
  },
  transitions: {
    'empty>loaded': {
      boxL: { span: 0.45, ease: 'in' },
      boxR: { delay: 0.25, span: 0.45, ease: 'in' },
      boxT: { delay: 0.5, span: 0.5, ease: 'in', hop: 0.6 },
      ...sink({ delay: 0, span: 0.5 }),
    },
    'loaded>empty': {
      boxT: { span: 0.5, ease: 'out' },
      boxR: { delay: 0.2, span: 0.5, ease: 'out' },
      boxL: { delay: 0.4, span: 0.5, ease: 'out' },
      ...sink({ delay: 0.5, span: 0.5, ease: 'outBack' }),
    },
  },
}));
