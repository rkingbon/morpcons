/** @mc-source  Batch Run: idle ↔ running — the play button fills and the stacked cards flick forward one after another. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon, rect } from '../shapes.js';

const mid = 'M 5.5 6 L 16.5 6 C 17.6 6 18.5 6.9 18.5 8 L 18.5 18';
const back = 'M 8.5 3 L 19.5 3 C 20.6 3 21.5 3.9 21.5 5 L 21.5 15';

export default registerMorpCon(defineMorpCon({
  name: 'batch-run',
  title: 'Batch Run',
  category: 'ai',
  tier: 'paid',
  tags: ['batch', 'bulk', 'run', 'jobs', 'queue', 'process'],
  states: ['idle', 'running'],
  duration: 520,
  parts: {
    back: { d: back },
    mid: { d: mid },
    front: { d: rect(2.5, 9, 13, 12, 2) },
    play: { d: polygon([7.2, 12.5], [7.2, 17.5], [11.3, 15]), origin: [9, 15], running: { fill: 1 } },
  },
  loops: {
    running: (t) => {
      const p = (t / 1500) % 1;
      const bump = (c) => {
        const q = (p - c) / 0.2;
        return q > 0 && q < 1 ? Math.sin(q * Math.PI) : 0;
      };
      return {
        back: { x: -1.2 * bump(0.0), y: 1.2 * bump(0.0) },
        mid: { x: -1.2 * bump(0.15), y: 1.2 * bump(0.15) },
        front: { x: -0.8 * bump(0.3), y: 0.8 * bump(0.3) },
        play: { x: -0.8 * bump(0.3), y: 0.8 * bump(0.3) },
      };
    },
  },
  transitions: {
    'idle>running': { play: { span: 0.6, pop: 0.25, ease: 'out' }, front: { span: 0.6, hop: 0.6 } },
  },
}));
