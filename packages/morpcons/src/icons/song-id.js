/** @mc-source  Song ID: idle ↔ listening ↔ found — pulse rings open and throb around the note, then close into a circle as the note turns into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, poly } from '../shapes.js';

const C = [12, 12];
const note = { origin: C, found: { opacity: 0, scale: 0.4 } };

export default registerMorpCon(defineMorpCon({
  name: 'song-id',
  title: 'Song ID',
  category: 'audio-video',
  tier: 'paid',
  tags: ['song', 'id', 'identify', 'recognize', 'music'],
  states: ['idle', 'listening', 'found'],
  duration: 620,
  parts: {
    head: { d: circle(10, 15.5, 2.3), ...note },
    stem: { d: line(12.3, 15.5, 12.3, 6.5), ...note },
    flag: { d: poly([12.3, 6.5], [15.5, 8.5]), ...note },
    ringL: { d: arc(12, 12, 9.5, 160, 200), origin: C, listening: { d: arc(12, 12, 9.5, 145, 215) }, found: { d: arc(12, 12, 9.5, 90, 270) } },
    ringR: { d: arc(12, 12, 9.5, -20, 20), origin: C, listening: { d: arc(12, 12, 9.5, -35, 35) }, found: { d: arc(12, 12, 9.5, -90, 90) } },
    check: { d: poly([7.5, 12.5], [10.5, 15.5], [16.5, 9]), draw: 0, found: { draw: 1 } },
  },
  timing: { check: { delay: 0.35, span: 0.65, ease: 'out' }, head: { span: 0.45 }, stem: { span: 0.45 }, flag: { span: 0.45 } },
  transitions: {
    'found>idle': { check: { delay: 0, span: 0.4 }, head: { delay: 0.3, span: 0.7, ease: 'outBack' }, stem: { delay: 0.3, span: 0.7, ease: 'outBack' }, flag: { delay: 0.3, span: 0.7, ease: 'outBack' } },
    'found>listening': { check: { delay: 0, span: 0.4 }, head: { delay: 0.3, span: 0.7, ease: 'outBack' }, stem: { delay: 0.3, span: 0.7, ease: 'outBack' }, flag: { delay: 0.3, span: 0.7, ease: 'outBack' } },
  },
  loops: {
    listening: (t) => {
      const s = 1 + 0.07 * Math.sin((t / 700) * Math.PI * 2);
      return { ringL: { scale: s }, ringR: { scale: s } };
    },
  },
}));
