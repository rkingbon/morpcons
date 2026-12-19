/** @mc-source  Violin: idle ↔ bowing — the bow swings off the violin's side and across the strings, then saws back and forth. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line } from '../shapes.js';

const BODY = blob([
  [10, 9], [13.3, 9.8], [13.8, 12.3], [12.4, 14.6], [14.8, 17.2], [13.8, 20.6],
  [10, 21.5], [6.2, 20.6], [5.2, 17.2], [7.6, 14.6], [6.2, 12.3], [6.7, 9.8],
]);

export default registerMorpCon(defineMorpCon({
  name: 'violin',
  title: 'Violin',
  category: 'audio-video',
  tier: 'paid',
  tags: ['violin', 'strings', 'orchestra', 'classical'],
  states: ['idle', 'bowing'],
  duration: 680,
  parts: {
    body: { d: BODY },
    neck: { d: line(10, 4.8, 10, 18.5) },
    scroll: { d: circle(10, 3.4, 1.4) },
    bow: { d: line(18.5, 3, 21, 20), bowing: { d: line(2.5, 18.5, 21.5, 13) } },
  },
  timing: { bow: { ease: 'outBack' } },
  loops: {
    bowing: (t) => {
      const s = Math.sin((t / 1000) * Math.PI * 2);
      return { bow: { x: s * 2, y: -s * 0.58 } };
    },
  },
}));
