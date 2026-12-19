/** @mc-source  Jukebox: idle ↔ playing — the record lifts into the arch window and the arch lights chase around it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

const A = [12, 10.5];
const lamp = (a0, a1) => ({ d: arc(A[0], A[1], 5, a0, a1), opacity: 0.35, playing: { opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'jukebox',
  title: 'Jukebox',
  category: 'audio-video',
  tier: 'paid',
  tags: ['jukebox', 'retro', 'music', 'diner'],
  states: ['idle', 'playing'],
  duration: 620,
  parts: {
    cab: { d: 'M 4 21 L 4 10.5 A 8 8 0 0 1 20 10.5 L 20 21 Z' },
    lamp1: lamp(185, 235),
    lamp2: lamp(245, 295),
    lamp3: lamp(305, 355),
    record: { d: circle(12, 14, 2.4), origin: [12, 14], playing: { y: -2.5 } },
    hub: { d: circle(12, 14, 0.4), fill: 1, origin: [12, 14], playing: { y: -2.5 } },
    grille: { d: line(8, 18.5, 16, 18.5) },
  },
  timing: { record: { ease: 'outBack' }, hub: { ease: 'outBack' }, lamp2: { delay: 0.15, span: 0.85 }, lamp3: { delay: 0.3, span: 0.7 } },
  loops: {
    playing: (t) => {
      const p = (t / 1200) * Math.PI * 2;
      const o = (k) => ({ opacity: 0.55 + 0.45 * Math.cos(p - k * 2.1) });
      return { lamp1: o(0), lamp2: o(1), lamp3: o(2) };
    },
  },
}));
