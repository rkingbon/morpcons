/** @mc-source  Bat: hanging ↔ flying — a closed bat hangs upside down from a branch, then its wings open into the flying silhouette. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

const flying = [
  [9.8, 4.6, 0], [12, 6.8, 0.5], [14.2, 4.6, 0], [15, 8.8, 0.5], [21.8, 6.8, 0], [19, 15.2, 0], [16.2, 12.4, 0], [12, 18, 0],
  [7.8, 12.4, 0], [5, 15.2, 0], [2.2, 6.8, 0], [9, 8.8, 0.5],
];
// Closed, upside down: narrow end at the branch, ear points at the bottom.
// Wings wrapped round the body: wide at the shoulders, tapering to the head, ears pointing down.
const hang = blob([
  [12, 5.4, 0], [15.6, 7.8], [16.6, 11.6], [15.2, 15.6], [15.6, 20, 0], [13.4, 17.8, 0], [10.6, 17.8, 0],
  [8.4, 20, 0], [8.8, 15.6], [7.4, 11.6], [8.4, 7.8],
]);
const IN = { opacity: 0, scale: 0.5 };
const fold = () => line(12, 8.6, 12, 14.2);

export default registerMorpCon(defineMorpCon({
  name: 'bat',
  title: 'Bat',
  category: 'creatures',
  tier: 'paid',
  tags: ['bat', 'night', 'halloween', 'cave', 'wings'],
  states: ['hanging', 'flying'],
  duration: 600,
  parts: {
    branch: { d: line(6, 3, 18, 3), draw: 1, flying: { draw: 0 } },
    feet: { d: `${line(10.8, 3, 11.2, 5.4)} ${line(13.2, 3, 12.8, 5.4)}`, draw: 1, flying: { draw: 0 } },
    hang: { d: hang, origin: [12, 12], opacity: 1, scale: 1, flying: IN },
    fold: { d: fold(), draw: 1, flying: { draw: 0 } },
    fly: { d: blob(flying), origin: [12, 12], opacity: 0, scale: 0.5, flying: { opacity: 1, scale: 1 } },
  },
  transitions: {
    'hanging>flying': {
      branch: { span: 0.4 },
      feet: { span: 0.3 },
      fold: { span: 0.3 },
      hang: { span: 0.5, ease: 'in' },
      fly: { delay: 0.3, span: 0.7, ease: 'outBack', hop: 1.5 },
    },
    'flying>hanging': {
      fly: { span: 0.5, ease: 'in' },
      hang: { delay: 0.3, span: 0.7, ease: 'outBack' },
      branch: { delay: 0.4, span: 0.4 },
      feet: { delay: 0.6, span: 0.3 },
      fold: { delay: 0.6, span: 0.4 },
    },
  },
  loops: {
    flying: (t) => ({ fly: { y: Math.sin(t / 220) * 0.8, scale: 1 + Math.sin(t / 110) * 0.03 } }),
  },
}));
