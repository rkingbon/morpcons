/** @mc-source  Day → Sunset — the sun sinks into the sea, flattening on the horizon as the waves smooth out into reflections. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, ellipsePts, line, polar } from '../shapes.js';

// Setting sun: a half disc resting on the horizon. 12 points (9 on the arc, 3 on the flat base).
const half = [
  ...Array.from({ length: 9 }, (_, i) => {
    const [x, y] = polar(12, 16, 5.5, 180 + i * 22.5);
    return i === 0 || i === 8 ? [x, y, 0] : [x, y];
  }),
  [14.75, 16, 0], [12, 16, 0], [9.25, 16, 0],
];
// Midday sun: a full circle with the same 12 points, lined up with the half disc.
const sun = align(ellipsePts(12, 8.6, 3.1, 3.1, 12), half);

// Rays: the five upper ones fan out above the horizon at sunset, the three lower ones sink away.
const rays = {};
for (let i = 0; i < 8; i++) {
  const a = 180 + i * 45;
  const [x1, y1] = polar(12, 8.6, 4.8, a);
  const [x2, y2] = polar(12, 8.6, 6.4, a);
  const [u1, v1] = polar(12, 16, 7.4, a);
  const [u2, v2] = polar(12, 16, 9.2, a);
  const up = i <= 4;
  rays[`r${i}`] = { d: line(x1, y1, x2, y2), sunset: up ? { d: line(u1, v1, u2, v2) } : { draw: 0, opacity: 0 } };
}

const wave = (y, x0, x1, amp, n = 6) =>
  Array.from({ length: n }, (_, i) => [x0 + ((x1 - x0) * i) / (n - 1), y + (i % 2 ? -amp : amp)]);

export default registerMorpCon(defineMorpCon({
  name: 'beach-sunset',
  title: 'Day to Sunset',
  category: 'travel',
  tier: 'paid',
  tags: ['beach', 'sun', 'sunset', 'sea', 'ocean', 'evening', 'vacation', 'summer', 'holiday'],
  states: ['day', 'sunset'],
  duration: 720,
  parts: {
    sun: { d: blob(sun), sunset: { d: blob(half) } },
    ...rays,
    waveA: { d: blob(wave(17.6, 2.5, 21.5, 0.9), { closed: false }), sunset: { d: blob(wave(16, 2.5, 21.5, 0), { closed: false }) } },
    waveB: { d: blob(wave(20.8, 5, 19, 0.8), { closed: false }), sunset: { d: blob(wave(19.4, 7.5, 16.5, 0), { closed: false }) } },
    glint: { d: line(10, 22, 14, 22), draw: 0, sunset: { draw: 1 } },
  },
  timing: {
    ...Object.fromEntries(Object.keys(rays).map((k) => [k, { delay: 0.1, span: 0.75, ease: 'inOut' }])),
  },
  transitions: {
    'day>sunset': {
      r5: { span: 0.3 }, r6: { span: 0.3 }, r7: { span: 0.3 },
      sun: { delay: 0.1, span: 0.75, ease: 'inOut' },
      waveA: { delay: 0.2, span: 0.65, ease: 'inOut' },
      waveB: { delay: 0.25, span: 0.65, ease: 'inOut' },
      glint: { delay: 0.75, span: 0.25, ease: 'out' },
    },
    'sunset>day': {
      glint: { span: 0.2 },
      sun: { delay: 0.1, span: 0.7, ease: 'inOut' },
      waveA: { delay: 0.1, span: 0.65, ease: 'inOut' },
      waveB: { delay: 0.1, span: 0.65, ease: 'inOut' },
      r5: { delay: 0.65, span: 0.35, ease: 'out' }, r6: { delay: 0.7, span: 0.3, ease: 'out' }, r7: { delay: 0.7, span: 0.3, ease: 'out' },
    },
  },
  loops: {
    day: (t) => ({ waveA: { x: Math.sin(t / 600) * 0.5 }, waveB: { x: Math.sin(t / 600 + 2) * 0.5 } }),
  },
}));
