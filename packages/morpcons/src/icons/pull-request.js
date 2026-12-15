/** @mc-source  Pull Request: open → merged / closed — the arrowed link swings round into a merge curve, or shrinks back under a cross. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'pull-request',
  title: 'Pull Request',
  category: 'developer',
  tier: 'free',
  tags: ['pull request', 'pr', 'merge request', 'review', 'git', 'branch'],
  states: ['open', 'merged', 'closed'],
  cycle: ['open', 'merged', 'open', 'closed'],
  duration: 580,
  parts: {
    top: { d: circle(6, 6, 3) },
    trunk: { d: line(6, 9, 6, 15), merged: { d: line(6, 9, 6, 21) }, closed: { d: line(6, 9, 6, 15) } },
    bottom: { d: circle(6, 18, 3), origin: [6, 18], merged: { scale: 0, opacity: 0 } },
    head: { d: circle(18, 18, 3) },
    link: {
      d: 'M 18 15 L 18 9 C 18 7.3 16.7 6 15 6 L 12 6',
      merged: { d: 'M 15 18 L 14.5 18 C 10 18 6 14 6 9.5 L 6 9' },
      closed: { d: 'M 18 15 L 18 12.5 C 18 12.5 18 12.5 18 12.5 L 18 12.5' },
    },
    arrow: {
      d: poly([14.5, 3.5], [12, 6], [14.5, 8.5]), origin: [12, 6],
      merged: { opacity: 0, scale: 0 }, closed: { opacity: 0, scale: 0 },
    },
    x0: { d: line(15.5, 3.5, 20.5, 8.5), draw: 0, closed: { draw: 1 } },
    x1: { d: line(20.5, 3.5, 15.5, 8.5), draw: 0, closed: { draw: 1 } },
  },
  transitions: {
    'open>merged': { arrow: { span: 0.35, ease: 'in' }, link: { delay: 0.1, span: 0.9 }, trunk: { delay: 0.3, span: 0.7 }, bottom: { delay: 0.2, span: 0.5, ease: 'in' } },
    'merged>open': { trunk: { span: 0.6 }, bottom: { delay: 0.3, span: 0.6, ease: 'outBack' }, link: { span: 0.8 }, arrow: { delay: 0.6, span: 0.4, ease: 'outBack' } },
    'open>closed': { arrow: { span: 0.35, ease: 'in' }, link: { delay: 0.15, span: 0.6 }, x0: { delay: 0.45, span: 0.35, ease: 'out' }, x1: { delay: 0.65, span: 0.35, ease: 'out' } },
    'closed>open': { x0: { span: 0.35 }, x1: { span: 0.35 }, link: { delay: 0.25, span: 0.6 }, arrow: { delay: 0.6, span: 0.4, ease: 'outBack' } },
  },
}));
