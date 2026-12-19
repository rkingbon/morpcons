/** @mc-source  Location Privacy: shared ↔ hidden — the pin shrinks aside and fades, its dot empties, and an eye-slash badge pops onto it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const pin = (cx, cy, R) => `M ${cx} ${cy + R + 5} C ${cx - 2.5} ${cy + R + 2.6} ${cx - R} ${cy + 5.2} ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy} C ${cx + R} ${cy + 5.2} ${cx + 2.5} ${cy + R + 2.6} ${cx} ${cy + R + 5} Z`;
const B = [17.6, 17.6];
const pop = { origin: B, opacity: 0, scale: 0.4, hidden: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'location-privacy',
  title: 'Location Privacy',
  category: 'privacy',
  tier: 'paid',
  tags: ['location privacy', 'hide location', 'gps off', 'tracking', 'precise location', 'privacy'],
  states: ['shared', 'hidden'],
  duration: 600,
  parts: {
    m: { role: 'mask', d: circle(B[0], B[1], 4.1), fill: 1, maskWidth: 2.4, ...pop },
    pin: { d: pin(12, 9.5, 7), mask: 'm', hidden: { d: pin(9.5, 8, 5.5), opacity: 0.55 } },
    dot: { d: circle(12, 9.5, 2.5), mask: 'm', hidden: { d: circle(9.5, 8, 2), opacity: 0 } },
    eye: { d: 'M 14.1 17.6 C 15.8 15.4 19.4 15.4 21.1 17.6 C 19.4 19.8 15.8 19.8 14.1 17.6 Z', ...pop },
    slash: { d: line(14.6, 20.6, 20.6, 14.6), ...pop },
  },
  timing: { m: { delay: 0.35, span: 0.65, ease: 'outBack' }, eye: { delay: 0.35, span: 0.65, ease: 'outBack' }, slash: { delay: 0.45, span: 0.55, ease: 'outBack' }, pin: { span: 0.55 }, dot: { span: 0.45 } },
  transitions: { 'hidden>shared': { m: { delay: 0, span: 0.45, ease: 'in' }, eye: { delay: 0, span: 0.45, ease: 'in' }, slash: { delay: 0, span: 0.45, ease: 'in' }, pin: { delay: 0.35, span: 0.65 }, dot: { delay: 0.45, span: 0.55 } } },
}));
