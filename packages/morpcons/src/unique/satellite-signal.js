/** @mc-source  Satellite Dish → Signal — the dish tips up and its bowl, rim and feed arm turn into broadcast waves. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line, polar } from '../shapes.js';

const arcPts = (cx, cy, r, a0, a1, n) => Array.from({ length: n }, (_, i) => polar(cx, cy, r, a0 + ((a1 - a0) * i) / (n - 1)));

// Dish facing up-right: bowl is an arc around (14.6, 9.4), its rim the chord between the ends.
const bowl = arcPts(14.6, 9.4, 8, 195, 75, 5);
const rimA = bowl[0], rimB = bowl[4];
const mid = [(rimA[0] + rimB[0]) / 2, (rimA[1] + rimB[1]) / 2];
const k = [mid[0] + 4.2, mid[1] - 4.2]; // feed knob along the dish axis

// Signal: three arcs over a dot at (12, 18.5).
const S = [12, 18.5];
const wave = (r, n) => arcPts(S[0], S[1], r, -135, -45, n);

export default registerMorpCon(defineMorpCon({
  name: 'satellite-signal',
  title: 'Satellite Dish to Signal',
  category: 'communication',
  tier: 'paid',
  tags: ['satellite', 'dish', 'antenna', 'signal', 'broadcast', 'wireless', 'connection', 'network', 'radio'],
  states: ['dish', 'signal'],
  duration: 680,
  parts: {
    bowl: { d: blob(bowl, { closed: false }), signal: { d: blob(wave(12.5, 5), { closed: false }) } },
    rim: { d: blob([rimA, mid, rimB], { closed: false }), signal: { d: blob(wave(8.3, 3), { closed: false }) } },
    feed: { d: blob([mid, [(mid[0] + k[0]) / 2, (mid[1] + k[1]) / 2], [k[0] - 0.9, k[1] + 0.9]], { closed: false }), signal: { d: blob(wave(4.2, 3), { closed: false }) } },
    knob: { d: circle(k[0] + 0.4, k[1] - 0.4, 1.3), fill: 1, signal: { d: circle(S[0], S[1], 1.1) } },
    stand: { d: line(9.6, 17.6, 9.6, 21), signal: { draw: 0 } },
    foot: { d: line(6.4, 21, 12.8, 21), signal: { draw: 0 } },
  },
  transitions: {
    'dish>signal': {
      foot: { span: 0.3 },
      stand: { delay: 0.05, span: 0.3 },
      knob: { delay: 0.1, span: 0.6, ease: 'inOut' },
      bowl: { delay: 0.15, span: 0.7, ease: 'spring' },
      rim: { delay: 0.22, span: 0.7, ease: 'spring' },
      feed: { delay: 0.3, span: 0.7, ease: 'spring' },
    },
    'signal>dish': {
      feed: { span: 0.7, ease: 'inOut' },
      rim: { delay: 0.05, span: 0.7, ease: 'inOut' },
      bowl: { delay: 0.1, span: 0.7, ease: 'inOut' },
      knob: { delay: 0.1, span: 0.7, ease: 'inOut' },
      stand: { delay: 0.65, span: 0.35 },
      foot: { delay: 0.7, span: 0.3 },
    },
  },
  loops: {
    signal: (t) => Object.fromEntries(['feed', 'rim', 'bowl'].map((p, i) => [p, { opacity: 0.65 + 0.35 * Math.cos(t / 260 - i * 1.1) }])),
  },
}));
