/** @mc-source  Time Zone: local ↔ utc — the globe behind the clock turns its meridians and the clock hands jump to the new hour. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const B = [17, 17];
const mer = (a) => `M 10 2.5 C ${a} 2.5 ${a} 17.5 10 17.5`;

export default registerMorpCon(defineMorpCon({
  name: 'timezone',
  title: 'Time Zone',
  category: 'time',
  tier: 'free',
  tags: ['time zone', 'utc', 'world clock', 'gmt', 'local time'],
  states: ['local', 'utc'],
  duration: 640,
  parts: {
    m: { role: 'mask', d: circle(17, 17, 5), fill: 1, maskWidth: 2.4 },
    globe: { d: circle(10, 10, 7.5), mask: 'm' },
    equator: { d: line(2.5, 10, 17.5, 10), mask: 'm' },
    m1: { d: mer(14), mask: 'm', utc: { d: mer(19.5) } },
    m2: { d: mer(4), mask: 'm', utc: { d: mer(10) } },
    face: { d: circle(17, 17, 5) },
    minute: { d: line(17, 17, 17, 14), origin: B, utc: { rotate: 270 } },
    hour: { d: line(17, 17, 19, 18), origin: B, utc: { rotate: -90 } },
  },
  timing: {
    m1: { span: 0.75, ease: 'inOut' },
    m2: { span: 0.75, ease: 'inOut' },
    minute: { delay: 0.45, span: 0.55, ease: 'outBack' },
    hour: { delay: 0.5, span: 0.5, ease: 'outBack' },
    face: { delay: 0.45, span: 0.55 },
  },
  transitions: {
    'local>utc': { face: { pop: 0.08 } },
    'utc>local': { face: { pop: 0.08 } },
  },
}));
