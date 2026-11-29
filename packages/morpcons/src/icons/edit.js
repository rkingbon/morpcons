/** @mc-source  Edit → Done — the pencil's sides and tip fold into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'edit',
  title: 'Edit',
  category: 'actions',
  tier: 'free',
  tags: ['edit', 'pencil', 'write', 'rename', 'compose', 'modify', 'done', 'check'],
  states: ['idle', 'done'],
  revert: { done: 1600 },
  duration: 500,
  parts: {
    sideA: { d: line(4.5, 16.5, 15.5, 5.5), done: { d: line(9.5, 17, 19, 7.5) } },
    sideB: { d: line(7.5, 19.5, 18.5, 8.5), done: { d: line(9.5, 17, 19, 7.5), opacity: 0 } },
    cap: {
      d: 'M 15.5 5.5 C 16.3 4.7 17.7 4.7 18.5 5.5 C 19.3 6.3 19.3 7.7 18.5 8.5',
      done: { d: 'M 19 7.5 C 19 7.5 19 7.5 19 7.5 C 19 7.5 19 7.5 19 7.5', opacity: 0 },
    },
    band: { d: line(13.5, 7.5, 16.5, 10.5), done: { d: line(15.5, 10, 16.5, 11), draw: 0 } },
    tip: { d: poly([4.5, 16.5], [3.5, 20.5], [7.5, 19.5]), done: { d: poly([5, 12.5], [9.5, 17], [9.5, 17]) } },
  },
  timing: {
    sideA: { ease: 'inOut' },
    sideB: { ease: 'inOut' },
    tip: { delay: 0.1, span: 0.9, ease: 'outBack' },
    band: { span: 0.45 },
    cap: { span: 0.6 },
  },
  transitions: {
    'idle>done': { sideA: { pop: 0.08 } },
    'done>idle': { tip: { delay: 0, span: 0.8 }, band: { delay: 0.5, span: 0.5 }, cap: { delay: 0.3, span: 0.7 } },
  },
}));
