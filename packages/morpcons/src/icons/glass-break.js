/** @mc-source  Glass Break Sensor: intact ↔ broken — cracks spread from an impact point across the pane, the glare fades and the sensor dot flashes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const S = [17, 17];
const CRACKS = [
  poly([10, 11], [8, 9.5], [7, 6.5], [5, 5]),
  poly([10, 11], [12.5, 9.5], [13.5, 6.5], [16, 5]),
  poly([10, 11], [8.5, 13.5], [5, 15]),
  poly([10, 11], [12, 13], [11.5, 16], [13, 19]),
].join(' ');

export default registerMorpCon(defineMorpCon({
  name: 'glass-break',
  title: 'Glass Break Sensor',
  category: 'privacy',
  tier: 'paid',
  tags: ['glass break', 'window sensor', 'burglary', 'break in', 'alarm', 'detector'],
  states: ['intact', 'broken'],
  duration: 600,
  parts: {
    pane: { d: rect(3, 3, 18, 18, 2) },
    glare: { d: line(6.5, 11, 11, 6.5) + ' ' + line(6.5, 15, 15, 6.5), broken: { opacity: 0 } },
    cracks: { d: CRACKS, draw: 0, broken: { draw: 1 } },
    sensor: { d: circle(S[0], S[1], 1.6), origin: S, broken: { fill: 1 } },
  },
  transitions: {
    'intact>broken': { glare: { span: 0.3 }, cracks: { delay: 0.1, span: 0.6, ease: 'out' }, sensor: { delay: 0.5, span: 0.5, pop: 0.6 } },
    'broken>intact': { cracks: { span: 0.5, ease: 'in' }, glare: { delay: 0.4, span: 0.6 } },
  },
  loops: { broken: (t) => ({ sensor: { opacity: 0.45 + 0.55 * (0.5 + 0.5 * Math.cos(t / 160)) } }) },
}));
