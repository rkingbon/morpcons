/** @mc-source  GIF Play: static ↔ animated — extra frames fan out behind the GIF card and cycle while the label pulses. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, poly, rect } from '../shapes.js';

const L = [10, 14.5];
const back1 = poly([4, 9], [4, 6.5], [20, 6.5], [20, 17.5], [18, 17.5]);
const back2 = poly([6, 6.5], [6, 4], [22, 4], [22, 15], [20, 15]);
const hidden1 = poly([4, 9], [4, 9], [18, 9], [18, 20], [18, 20]);
const hidden2 = poly([6, 9], [6, 9], [18, 9], [18, 18], [18, 18]);

export default registerMorpCon(defineMorpCon({
  name: 'gif-play',
  title: 'GIF Play',
  category: 'audio-video',
  tier: 'paid',
  tags: ['gif', 'animated', 'loop', 'meme'],
  states: ['static', 'animated'],
  duration: 620,
  parts: {
    back2: { d: hidden2, opacity: 0, animated: { d: back2, opacity: 1 } },
    back1: { d: hidden1, opacity: 0, animated: { d: back1, opacity: 1 } },
    frame: { d: rect(2, 9, 16, 11, 2) },
    g: { d: arc(6.2, 14.5, 2.1, 0, 315) + ' M 8.3 14.5 L 6.6 14.5', origin: L },
    i: { d: line(10, 12.4, 10, 16.6), origin: L },
    f: { d: 'M 15 12.4 L 12.6 12.4 L 12.6 16.6 M 12.6 14.5 L 14.4 14.5', origin: L },
  },
  timing: { back2: { delay: 0.25, span: 0.75, ease: 'outBack' }, back1: { span: 0.75, ease: 'outBack' } },
  loops: {
    animated: (t) => {
      const p = (t / 900) * Math.PI * 2;
      const s = 1 + 0.08 * Math.sin(p);
      return {
        g: { scale: s }, i: { scale: s }, f: { scale: s },
        back1: { opacity: 0.6 + 0.4 * Math.cos(p) },
        back2: { opacity: 0.6 + 0.4 * Math.cos(p - 1.6) },
      };
    },
  },
}));
