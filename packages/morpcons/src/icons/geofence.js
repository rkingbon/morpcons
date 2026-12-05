/** @mc-source  Geofence: off ↔ on — the dashed ring around the pin closes up solid and pulses once. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle } from '../shapes.js';

// eight ring segments; 'on' grows each to 45° so they meet
const ring = (len) => Array.from({ length: 8 }, (_, i) => arc(12, 12, 9.5, -90 + i * 45 - len / 2, -90 + i * 45 + len / 2)).join(' ');

export default registerMorpCon(defineMorpCon({
  name: 'geofence',
  title: 'Geofence',
  category: 'maps',
  tier: 'paid',
  tags: ['geofence', 'radius', 'area', 'zone', 'boundary'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    ring: { d: ring(22), rotate: -11, on: { d: ring(45), rotate: 0 } },
    pin: { d: 'M 12 18.5 C 10.2 16.9 7.5 14.2 7.5 10.8 A 4.5 4.5 0 0 1 16.5 10.8 C 16.5 14.2 13.8 16.9 12 18.5 Z', origin: [12, 18.5], on: { fill: 1 } },
    dot: { d: circle(12, 10.8, 1.4), fill: 1 },
  },
  transitions: {
    'off>on': { ring: { span: 0.7, ease: 'out', pop: 0.08 }, pin: { delay: 0.4, span: 0.6 }, dot: { delay: 0.4, span: 0.6 } },
    'on>off': { pin: { span: 0.5 }, ring: { delay: 0.2, span: 0.8 } },
  },
}));
