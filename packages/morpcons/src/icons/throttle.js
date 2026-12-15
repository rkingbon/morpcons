/** @mc-source  Rate Limit: ok ↔ throttled — the gauge needle swings over into the red zone and a stop bar slams down to cap it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, polar } from '../shapes.js';

const C = [12, 15];
const [rx1, ry1] = polar(12, 15, 4.2, 342);
const [rx2, ry2] = polar(12, 15, 10.4, 342);

export default registerMorpCon(defineMorpCon({
  name: 'throttle',
  title: 'Rate Limit',
  category: 'alerts',
  tier: 'paid',
  tags: ['rate limit', 'throttle', 'limit reached', 'quota', '429', 'api'],
  states: ['ok', 'throttled'],
  duration: 680,
  parts: {
    dial: { d: arc(12, 15, 9, 180, 360) },
    base: { d: line(3, 19, 21, 19) },
    red: { d: arc(12, 15, 6, 300, 330), throttled: { d: arc(12, 15, 6, 290, 330) } },
    needle: { d: line(12, 15, 12, 8.5), origin: C, rotate: -45, throttled: { rotate: 54 } },
    hub: { d: circle(12, 15, 1) },
    cap: { d: line(rx1, ry1, rx2, ry2), draw: 0, opacity: 0, throttled: { draw: 1, opacity: 1 } },
  },
  loops: { throttled: (t) => ({ needle: { rotate: Math.sin(t / 90) * 1.5 } }) },
  timing: {
    needle: { span: 0.65, ease: 'outBack' },
    red: { span: 0.6 },
    cap: { delay: 0.45, span: 0.45, ease: 'out', pop: 0.2 },
  },
  transitions: { 'throttled>ok': { cap: { delay: 0, span: 0.35, ease: 'in' }, needle: { delay: 0.2, span: 0.7, ease: 'inOut' } } },
}));
