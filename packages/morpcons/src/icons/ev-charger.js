/** @mc-source  EV Charger: idle → charging → full — the dangling cable lifts and connects, the bolt fills and pulses, then a check replaces it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, polygon, rect } from '../shapes.js';

const BOLT = polygon([9.4, 6], [6.4, 11.5], [8.8, 11.5], [7.8, 16], [10.8, 10.3], [8.4, 10.3]);
const CHECK = poly([6, 11.3], [8, 13.3], [11, 9.3]);
const HANG = 'M 13 15 C 15.5 15 17 16 17 18.5';
const UP = 'M 13 15 C 17 15 19 13.5 19 10';

export default registerMorpCon(defineMorpCon({
  name: 'ev-charger',
  title: 'EV Charger',
  category: 'ecology',
  tier: 'free',
  tags: ['ev', 'charger', 'electric', 'car', 'station'],
  states: ['idle', 'charging', 'full'],
  duration: 600,
  parts: {
    body: { d: rect(4, 3, 9, 16, 2) },
    base: { d: line(2.5, 21, 14.5, 21) },
    cable: { d: HANG, charging: { d: UP }, full: { d: UP } },
    plug: { d: 'M 17.5 10 L 17.5 7 A 1.5 1.5 0 0 1 20.5 7 L 20.5 10 Z M 18.3 5.5 L 18.3 3.5 M 19.7 5.5 L 19.7 3.5', origin: [19, 10], rotate: 150, x: -2, y: 8.5, charging: { rotate: 0, x: 0, y: 0 }, full: { rotate: 0, x: 0, y: 0 } },
    bolt: { d: BOLT, origin: [8.5, 11], charging: { fill: 1 }, full: { opacity: 0, scale: 0.4, fill: 1 } },
    check: { d: CHECK, draw: 0, full: { draw: 1 } },
  },
  timing: { cable: { span: 0.6, ease: 'out' }, plug: { span: 0.6, ease: 'out' }, bolt: { delay: 0.35, span: 0.6, ease: 'outBack' }, check: { delay: 0.35, span: 0.65, ease: 'out' } },
  transitions: { 'charging>full': { bolt: { delay: 0, span: 0.45 }, check: { delay: 0.3, span: 0.65 } } },
  loops: { charging: (t) => ({ bolt: { scale: 1 + 0.1 * Math.max(0, Math.sin(t / 200)) } }) },
}));
