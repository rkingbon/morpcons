/** @mc-source  Cloud Download: idle → downloading → done — the arrow keeps falling, then folds into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const cloud = 'M 4 14.9 A 7 7 0 1 1 15.7 8 L 17.5 8 A 4.5 4.5 0 0 1 20 16.2';
const fall = (t) => {
  const p = (t / 900) % 1;
  return { y: -4 + 7 * p, opacity: Math.sin(p * Math.PI) };
};

export default registerMorpCon(defineMorpCon({
  name: 'cloud-download',
  title: 'Cloud Download',
  category: 'networks',
  tier: 'paid',
  tags: ['download', 'cloud', 'sync', 'restore', 'downloading', 'import', 'done', 'storage'],
  states: ['idle', 'downloading', 'done'],
  revert: { done: 1800 },
  duration: 480,
  parts: {
    cloud: { d: cloud, origin: [12, 12] },
    stem: { d: line(12, 12, 12, 20), downloading: { d: line(12, 14, 12, 20) }, done: { draw: 0 } },
    head: { d: poly([8, 16.5], [12, 20.5], [16, 16.5]), done: { d: poly([8.5, 16.5], [11, 19], [15.5, 14.5]) } },
  },
  loops: { downloading: (t) => ({ stem: fall(t), head: fall(t) }) },
  transitions: {
    'downloading>done': { stem: { span: 0.4 }, head: { delay: 0.15, span: 0.85, ease: 'outBack', pop: 0.15 }, cloud: { delay: 0.3, span: 0.7, pop: 0.04 } },
    'done>idle': { head: { ease: 'inOut' }, stem: { delay: 0.35, span: 0.65 } },
  },
}));
