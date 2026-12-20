/** @mc-source  Work → Vacation: the briefcase settles into a sandy island and its handle grows into a palm tree. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, line, resample } from '../shapes.js';

// Island: a low sandy mound, flat bottom. 10 points.
const island = [
  [3, 20, 0], [5.6, 18.2], [8.8, 16.9], [12, 16.5], [15.2, 16.9], [18.4, 18.2], [21, 20, 0],
  [15.7, 20, 0], [12, 20, 0], [8.3, 20, 0],
];
// Briefcase body: a wide rounded box, resampled to 10 points and lined up with the island.
const caseBody = align(resample([[3, 7.5, 0], [21, 7.5, 0], [21, 20, 0], [3, 20, 0]], 10), island);

const frond = (pts) => blob(pts, { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'briefcase-palm',
  title: 'Briefcase to Palm',
  category: 'work',
  tier: 'paid',
  tags: ['briefcase', 'work', 'job', 'palm', 'vacation', 'holiday', 'beach', 'time off', 'leave', 'island'],
  states: ['work', 'vacation'],
  duration: 700,
  parts: {
    body: { d: blob(caseBody), vacation: { d: blob(island) } },
    // Handle (an upside-down U on the lid) grows up into the curved trunk.
    handle: {
      d: blob([[9, 7.5], [9.2, 4.6], [14.8, 4.6], [15, 7.5]], { closed: false }),
      vacation: { d: blob([[11.6, 16.5], [12, 13], [12.8, 9.6], [14, 7]], { closed: false }) },
    },
    stripe: { d: line(3, 12.5, 21, 12.5), vacation: { draw: 0, opacity: 0 } },
    frondL: { d: frond([[14, 7], [10.4, 4.6], [6.4, 6.8]]), origin: [14, 7], draw: 0, vacation: { draw: 1 } },
    frondR: { d: frond([[14, 7], [17.6, 4.3], [20.8, 6.4]]), origin: [14, 7], draw: 0, vacation: { draw: 1 } },
    frondT: { d: frond([[14, 7], [13.2, 3.8], [9.8, 2.6]]), origin: [14, 7], draw: 0, vacation: { draw: 1 } },
  },
  transitions: {
    'work>vacation': {
      stripe: { span: 0.3 },
      body: { delay: 0.1, span: 0.65, ease: 'inOut' },
      handle: { delay: 0.2, span: 0.6, ease: 'out' },
      frondL: { delay: 0.65, span: 0.35, ease: 'out' },
      frondR: { delay: 0.7, span: 0.3, ease: 'out' },
      frondT: { delay: 0.6, span: 0.35, ease: 'out' },
    },
    'vacation>work': {
      frondL: { span: 0.3 },
      frondR: { span: 0.3 },
      frondT: { span: 0.3 },
      handle: { delay: 0.15, span: 0.6 },
      body: { delay: 0.2, span: 0.65, ease: 'inOut' },
      stripe: { delay: 0.65, span: 0.35 },
    },
  },
  loops: {
    vacation: (t) => {
      const sway = Math.sin(t / 600) * 3;
      return { frondL: { rotate: sway }, frondR: { rotate: sway }, frondT: { rotate: sway } };
    },
  },
}));
