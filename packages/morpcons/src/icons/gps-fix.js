/** @mc-source  GPS Fix: searching ↔ fixed — signal arcs around the satellite blink, then hold solid. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, rect } from '../shapes.js';

// Satellite drawn level, then tilted 45° so the panels run down-right and the dish faces up-right.
const B = [9.3, 14.7];
const tilt = { origin: B, rotate: 45 };
const body = rect(B[0] - 2, B[1] - 2, 4, 4, 0.8);
const panels = `${rect(B[0] - 6.2, B[1] - 2.5, 3, 5, 0.6)} ${rect(B[0] + 3.2, B[1] - 2.5, 3, 5, 0.6)}`;
const struts = `${line(B[0] - 3.2, B[1], B[0] - 2, B[1])} ${line(B[0] + 2, B[1], B[0] + 3.2, B[1])}`;
const S = [B[0] + 4, B[1] - 4];
const faint = { opacity: 0.35 };

export default registerMorpCon(defineMorpCon({
  name: 'gps-fix',
  title: 'GPS Fix',
  category: 'maps',
  tier: 'free',
  tags: ['gps', 'satellite', 'signal', 'fix', 'positioning'],
  states: ['searching', 'fixed'],
  duration: 480,
  parts: {
    body: { d: body, ...tilt },
    panels: { d: panels, ...tilt },
    struts: { d: struts, ...tilt },
    dish: { d: line(B[0] + 1.5, B[1] - 1.5, B[0] + 2.9, B[1] - 2.9) },
    arcIn: { d: arc(S[0], S[1], 3.4, -80, -10), ...faint, fixed: { opacity: 1 } },
    arcOut: { d: arc(S[0], S[1], 7, -80, -10), ...faint, fixed: { opacity: 1 } },
    lock: { d: circle(S[0], S[1], 1.1), origin: S, fill: 1, scale: 0, opacity: 0, fixed: { scale: 1, opacity: 1 } },
  },
  loops: {
    searching: (t) => {
      const p = (t % 1400) / 1400;
      const pulse = (c) => 1 + 1.9 * Math.max(0, Math.sin((p - c) * Math.PI * 2));
      return { arcIn: { opacity: pulse(0) }, arcOut: { opacity: pulse(0.25) } };
    },
  },
  transitions: {
    'searching>fixed': {
      arcIn: { span: 0.5, ease: 'out', pop: 0.15 }, arcOut: { delay: 0.15, span: 0.55, ease: 'out', pop: 0.1 },
      lock: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
    'fixed>searching': { lock: { span: 0.4 }, arcIn: { delay: 0.2, span: 0.6 }, arcOut: { delay: 0.3, span: 0.6 } },
  },
}));
