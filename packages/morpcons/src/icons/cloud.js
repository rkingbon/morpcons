/** @mc-source  Cloud: synced → syncing → offline — the check becomes a spinning arrow, a slash cuts it when offline. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, line, poly } from '../shapes.js';

const slash = line(3.5, 3.5, 20.5, 20.5);
const cloud = 'M 17.5 19 L 9 19 A 7 7 0 1 1 15.71 10 L 17.5 10 A 4.5 4.5 0 1 1 17.5 19 Z';
const C = [11.75, 14];
const R = 2.6;
const spin = { origin: C, draw: 0, opacity: 0, syncing: { draw: 1, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'cloud',
  title: 'Cloud Sync',
  category: 'networks',
  tier: 'paid',
  tags: ['cloud', 'sync', 'synced', 'syncing', 'offline', 'backup', 'storage', 'upload'],
  states: ['synced', 'syncing', 'offline'],
  duration: 480,
  parts: {
    gap: { role: 'mask', d: slash, maskWidth: 2.6, draw: 0, offline: { draw: 1 } },
    cloud: { d: cloud, mask: 'gap' },
    check: { d: poly([9, 14.2], [11, 16.2], [14.5, 12.7]), syncing: { draw: 0 }, offline: { draw: 0 } },
    arcA: { d: arc(C[0], C[1], R, -80, 190), ...spin },
    headA: { d: arcHead(C[0], C[1], R, 190, 1.7), ...spin },
    slash: { d: slash, draw: 0, offline: { draw: 1 } },
  },
  loops: {
    syncing: (t) => {
      const r = t * 0.4;
      return { arcA: { rotate: r }, headA: { rotate: r } };
    },
  },
  transitions: {
    'synced>syncing': {
      check: { span: 0.4 },
      arcA: { delay: 0.3, span: 0.7, ease: 'out' },
      headA: { delay: 0.6, span: 0.4 },
    },
    'syncing>offline': {
      arcA: { span: 0.4 },
      headA: { span: 0.3 },
      slash: { delay: 0.3, span: 0.7, ease: 'out' },
      gap: { delay: 0.3, span: 0.7, ease: 'out' },
    },
    'offline>synced': {
      slash: { span: 0.45 },
      gap: { span: 0.45 },
      cloud: { delay: 0.3, span: 0.7, pop: 0.06 },
      check: { delay: 0.4, span: 0.6, ease: 'out', pop: 0.15 },
    },
  },
}));
