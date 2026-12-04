/** @mc-source  Live Chart: paused ↔ live — the line kicks into motion, the hollow end dot fills and a pulse ring keeps radiating from it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const calm = [[2.5, 15], [6, 13], [9.5, 15], [13, 12.5], [16.5, 14], [19.5, 12]];
const busy = [[2.5, 16], [6, 11.5], [9.5, 15], [13, 8.5], [16.5, 12.5], [19.5, 8]];
const [ex, ey] = calm[calm.length - 1];
const [lx, ly] = busy[busy.length - 1];

export default registerMorpCon(defineMorpCon({
  name: 'chart-live',
  title: 'Live Chart',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['live', 'realtime', 'streaming', 'monitor', 'ticker'],
  states: ['paused', 'live'],
  duration: 560,
  parts: {
    line: { d: poly(...calm), live: { d: poly(...busy) } },
    dot: { d: circle(ex, ey, 2), live: { d: circle(lx, ly, 1.5), fill: 1 } },
    ring: { d: circle(lx, ly, 3), origin: [lx, ly], opacity: 0, scale: 0.5, live: { opacity: 1 } },
  },
  loops: {
    live: (t) => {
      const p = (t / 1300) % 1;
      // The ring rests hidden under the dot (scale 0.5); the loop grows it out and fades it.
      return { ring: { scale: 1 + p, opacity: 1 - p } };
    },
  },
  transitions: {
    'paused>live': { line: { span: 0.7, ease: 'outBack' }, dot: { span: 0.7, ease: 'outBack', pop: 0.25 }, ring: { delay: 0.75, span: 0.25 } },
    'live>paused': { ring: { span: 0.2 }, line: { span: 0.8 }, dot: { span: 0.8 } },
  },
}));
