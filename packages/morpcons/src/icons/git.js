/** @mc-source  Git: branch ↔ merged — the branch tip swings down and its line curves back into the main line. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'git',
  title: 'Branch / Merge',
  category: 'developer',
  tier: 'paid',
  tags: ['git', 'branch', 'merge', 'merged', 'version control', 'pull request', 'commit', 'fork'],
  states: ['branch', 'merged'],
  duration: 620,
  parts: {
    main: { d: line(6, 3, 6, 15), merged: { d: line(6, 9, 6, 21) } },
    base: { d: circle(6, 18, 3), origin: [6, 18], merged: { scale: 0, opacity: 0 } },
    head: { d: circle(6, 6, 3), origin: [6, 6], scale: 0, opacity: 0, merged: { scale: 1, opacity: 1 } },
    tip: { d: circle(18, 6, 3), merged: { d: circle(18, 18, 3) } },
    curve: { d: 'M 18 9 C 18 14 14 18 9 18', merged: { d: 'M 6 9 C 6 14 10 18 15 18' } },
  },
  timing: {
    base: { span: 0.5, ease: 'in' },
    head: { delay: 0.3, span: 0.7, ease: 'outBack' },
    main: { span: 0.7 },
    tip: { delay: 0.1, span: 0.8, ease: 'outBack' },
    curve: { delay: 0.1, span: 0.8 },
  },
  transitions: {
    'merged>branch': {
      head: { span: 0.5, ease: 'in' },
      base: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
  },
}));
