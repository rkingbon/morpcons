/** @mc-source  Stopwatch: reset → running → paused — the crown presses, the hand sweeps around and freezes with pause bars when paused. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const C = [12, 13.5];
const [lx0, ly0] = polar(12, 13.5, 9.6, -45);
const [lx1, ly1] = polar(12, 13.5, 11.6, -45);
const bar = { origin: [12, 17], opacity: 0, scale: 0.4, paused: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'stopwatch',
  title: 'Stopwatch',
  category: 'time',
  tier: 'free',
  tags: ['stopwatch', 'chronometer', 'lap', 'race', 'timing'],
  states: ['reset', 'running', 'paused'],
  duration: 520,
  parts: {
    face: { d: circle(12, 13.5, 8) },
    stem: { d: line(12, 2.5, 12, 5.5) },
    cap: { d: line(9.5, 2.5, 14.5, 2.5) },
    lap: { d: line(lx0, ly0, lx1, ly1) },
    hand: { d: line(12, 13.5, 12, 8.5), origin: C, running: { rotate: 0 }, paused: { rotate: 70 } },
    p1: { d: line(10.5, 15.8, 10.5, 18.3), ...bar },
    p2: { d: line(13.5, 15.8, 13.5, 18.3), ...bar },
  },
  loops: { running: (t) => ({ hand: { rotate: t * 0.36 } }) },
  timing: {
    hand: { ease: 'outBack' },
    p1: { delay: 0.3, span: 0.6, ease: 'outBack' },
    p2: { delay: 0.38, span: 0.6, ease: 'outBack' },
  },
  transitions: {
    'reset>running': { cap: { span: 0.4, hop: -1.2 }, stem: { span: 0.4, hop: -1.2 }, hand: { delay: 0.2, span: 0.8, ease: 'in' } },
    'running>paused': { cap: { span: 0.4, hop: -1.2 }, stem: { span: 0.4, hop: -1.2 } },
    'paused>reset': { p1: { delay: 0, span: 0.35, ease: 'in' }, p2: { delay: 0, span: 0.35, ease: 'in' }, lap: { span: 0.5, shake: 0.6 }, hand: { delay: 0.2, span: 0.8 } },
  },
}));
