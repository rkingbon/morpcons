/** @mc-source  Presenter: idle ↔ presenting — the person beside the board raises an arm to it and a chart line draws on. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'presenter',
  title: 'Presenter',
  category: 'people',
  tier: 'paid',
  tags: ['presenter', 'presentation', 'speaker', 'teacher', 'webinar', 'talk'],
  states: ['idle', 'presenting'],
  duration: 640,
  parts: {
    board: { d: rect(10, 3, 12, 10, 1.5) },
    chart: { d: poly([12.8, 10], [15.3, 7.5], [17.3, 9], [19.5, 6]), draw: 0, presenting: { draw: 1 } },
    head: { d: circle(5.5, 9, 2.6) },
    body: { d: 'M 2 21 L 2 19 A 3 3 0 0 1 5 16 L 6 16 A 3 3 0 0 1 9 19 L 9 21' },
    arm: { d: line(8, 16.5, 9, 18.5), draw: 0, presenting: { d: line(8, 16.5, 11.5, 13.5), draw: 1 } },
  },
  timing: {
    arm: { span: 0.55, ease: 'outBack' },
    chart: { delay: 0.35, span: 0.65, ease: 'out' },
  },
  transitions: { 'presenting>idle': { chart: { delay: 0, span: 0.45 }, arm: { delay: 0.25, span: 0.6 } } },
}));
