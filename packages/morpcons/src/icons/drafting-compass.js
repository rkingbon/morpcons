/** @mc-source  Drafting Compass: closed ↔ drawing — the legs spread open and the pencil leg sweeps an arc across under the needle point. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc as arcPath, circle, line, polar } from '../shapes.js';

const H = [12, 4.5];
const R = 15.5;

export default registerMorpCon(defineMorpCon({
  name: 'drafting-compass',
  title: 'Drafting Compass',
  category: 'geometry',
  tier: 'paid',
  tags: ['compass', 'draw circle', 'drafting', 'geometry', 'tool'],
  states: ['closed', 'drawing'],
  duration: 780,
  parts: {
    hinge: { d: circle(...H, 1.8) },
    needle: { d: line(11, 6.3, 10.3, 20), drawing: { d: line(11, 6.3, ...polar(...H, R, 115)) } },
    pencil: { d: line(13, 6.3, 13.7, 20), drawing: { d: line(13, 6.3, ...polar(...H, R, 65)) } },
    trace: { d: arcPath(...H, R, 55, 125), draw: 0, opacity: 0, drawing: { draw: 1, opacity: 1 } },
  },
  timing: {
    needle: { span: 0.55, ease: 'outBack' },
    pencil: { span: 0.55, ease: 'outBack' },
    trace: { delay: 0.45, span: 0.55, ease: 'out' },
  },
  transitions: {
    'drawing>closed': { trace: { delay: 0, span: 0.35, ease: 'in' }, needle: { delay: 0.25, span: 0.75, ease: 'inOut' }, pencil: { delay: 0.25, span: 0.75, ease: 'inOut' } },
  },
}));
