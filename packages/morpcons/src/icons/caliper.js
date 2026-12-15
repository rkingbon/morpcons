/** @mc-source  Caliper: closed ↔ measuring — the sliding jaw glides along the beam, opening a measured gap marked by a dimension line. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const BEAM = 6.5;
const fixedJaw = poly([3.5, BEAM], [3.5, 15], [6.5, 19], [6.5, BEAM + 2]);
const slider = rect(6.5, 4.5, 5, 4.5, 1);
const movingJaw = poly([6.5, 9], [6.5, 19], [9.5, 15], [9.5, 9]);
const OPEN = 8;
const slide = (d) => ({ d, measuring: { x: OPEN } });

export default registerMorpCon(defineMorpCon({
  name: 'caliper',
  title: 'Caliper',
  category: 'workshop',
  tier: 'paid',
  tags: ['caliper', 'measure', 'precision', 'engineering'],
  states: ['closed', 'measuring'],
  duration: 560,
  parts: {
    beam: { d: line(3.5, BEAM, 20.5, BEAM) },
    fixedJaw: { d: fixedJaw },
    slider: slide(slider),
    movingJaw: slide(movingJaw),
    gap: { d: line(7, 13, 7, 13), opacity: 0, measuring: { d: line(8.5, 13, 12.5, 13), opacity: 1 } },
  },
  transitions: {
    'closed>measuring': { slider: { ease: 'outBack' }, movingJaw: { ease: 'outBack' }, gap: { delay: 0.3, span: 0.7, ease: 'outBack' } },
    'measuring>closed': { gap: { span: 0.5 }, slider: { ease: 'out' }, movingJaw: { ease: 'out' } },
  },
}));
