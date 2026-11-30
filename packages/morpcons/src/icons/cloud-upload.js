/** @mc-source  Cloud Upload: idle → uploading → done — the arrow keeps rising, then folds into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const cloud = 'M 4 14.9 A 7 7 0 1 1 15.7 8 L 17.5 8 A 4.5 4.5 0 0 1 20 16.2';
const rise = (t) => {
  const p = (t / 900) % 1;
  return { y: 3 - 7 * p, opacity: Math.sin(p * Math.PI) };
};

export default registerMorpCon(defineMorpCon({
  name: 'cloud-upload',
  title: 'Cloud Upload',
  category: 'networks',
  tier: 'paid',
  tags: ['upload', 'cloud', 'sync', 'backup', 'uploading', 'save', 'done', 'storage'],
  states: ['idle', 'uploading', 'done'],
  revert: { done: 1800 },
  duration: 480,
  parts: {
    cloud: { d: cloud, origin: [12, 12] },
    stem: { d: line(12, 13, 12, 21), uploading: { d: line(12, 13, 12, 18) }, done: { draw: 0 } },
    head: { d: poly([8, 17], [12, 13], [16, 17]), done: { d: poly([8.5, 16.5], [11, 19], [15.5, 14.5]) } },
  },
  loops: { uploading: (t) => ({ stem: rise(t), head: rise(t) }) },
  transitions: {
    'uploading>done': { stem: { span: 0.4 }, head: { delay: 0.15, span: 0.85, ease: 'outBack', pop: 0.15 }, cloud: { delay: 0.3, span: 0.7, pop: 0.04 } },
    'done>idle': { head: { ease: 'inOut' }, stem: { delay: 0.35, span: 0.65 } },
  },
}));
