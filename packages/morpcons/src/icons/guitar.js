/** @mc-source  Guitar: idle ↔ strumming — the string bows as it's strummed, the body jiggles and vibration marks ripple out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc as arcPath, blob, circle, rect } from '../shapes.js';

const C = [12, 12];
// Drawn upright, then the whole guitar is tilted 45° so the neck points up-right.
const BODY = blob([[12, 6], [15.2, 6.9], [16, 9.5], [14.8, 12], [17.3, 14.6], [17.4, 19], [12, 22.6], [6.6, 19], [6.7, 14.6], [9.2, 12], [8, 9.5], [8.8, 6.9]]);
const str = (bow) => `M 12 20 Q ${12 + bow} 11 12 2.5`;
const tilt = { origin: C, rotate: 45 };

export default registerMorpCon(defineMorpCon({
  name: 'guitar',
  title: 'Guitar',
  category: 'audio-video',
  tier: 'paid',
  tags: ['guitar', 'music', 'instrument', 'strum'],
  states: ['idle', 'strumming'],
  duration: 560,
  parts: {
    body: { d: BODY, ...tilt },
    hole: { d: circle(12, 15.5, 2), ...tilt },
    string: { d: str(0), ...tilt, strumming: { d: str(3) } },
    head: { d: rect(10.5, 0.5, 3, 2.8, 0.8), ...tilt },
    vib1: { d: arcPath(8, 16, 10, 0, 28), origin: [8, 16], opacity: 0, scale: 0.6, strumming: { opacity: 1, scale: 1 } },
    vib2: { d: arcPath(8, 16, 12.8, -2, 22), origin: [8, 16], opacity: 0, scale: 0.6, strumming: { opacity: 1, scale: 1 } },
  },
  timing: { string: { ease: 'spring' }, vib1: { delay: 0.2, span: 0.6, ease: 'out' }, vib2: { delay: 0.35, span: 0.6, ease: 'out' } },
  transitions: { 'idle>strumming': { body: { span: 1, wiggle: 3 }, hole: { span: 1, wiggle: 3 }, head: { span: 1, wiggle: 3 } } },
  loops: { strumming: (t) => ({ vib1: { opacity: 0.7 + 0.3 * Math.cos(t / 120) }, vib2: { opacity: 0.7 + 0.3 * Math.cos(t / 120 - 1.5) } }) },
}));
