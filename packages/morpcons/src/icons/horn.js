/** @mc-source  Horn: idle ↔ honking — sound arcs burst from the horn's bell while the horn shakes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line } from '../shapes.js';

const bell = 'M 4 10.5 L 8 10.5 C 10.5 10.5 13 8.5 15 6 L 15 18 C 13 15.5 10.5 13.5 8 13.5 L 4 13.5 Z';
const C = [15, 12];
const HORN = ['bell', 'mouth'];

export default registerMorpCon(defineMorpCon({
  name: 'horn',
  title: 'Horn',
  category: 'vehicles',
  tier: 'paid',
  tags: ['horn', 'honk', 'beep', 'sound', 'car'],
  states: ['idle', 'honking'],
  duration: 480,
  parts: {
    bell: { d: bell, origin: [9, 12] },
    mouth: { d: line(2.5, 9.5, 2.5, 14.5), origin: [9, 12] },
    waveA: { d: arc(...C, 3, -40, 40), origin: C, opacity: 0, scale: 0.4, honking: { opacity: 1, scale: 1 } },
    waveB: { d: arc(...C, 6, -40, 40), origin: C, opacity: 0, scale: 0.6, honking: { opacity: 1, scale: 1 } },
  },
  loops: {
    honking: (t) => ({
      bell: { x: 0.25 * Math.sin(t / 30) },
      mouth: { x: 0.25 * Math.sin(t / 30) },
      waveA: { opacity: 0.6 + 0.4 * Math.cos(t / 130) },
      waveB: { opacity: 0.6 + 0.4 * Math.cos(t / 130 - 1.3) },
    }),
  },
  transitions: {
    'idle>honking': {
      ...Object.fromEntries(HORN.map((k) => [k, { shake: 1 }])),
      waveA: { delay: 0.1, span: 0.5, ease: 'outBack' }, waveB: { delay: 0.3, span: 0.6, ease: 'outBack' },
    },
    'honking>idle': { waveA: { span: 0.4 }, waveB: { span: 0.4 } },
  },
}));
