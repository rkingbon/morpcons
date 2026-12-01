/** @mc-source  Tree: still ↔ swaying — the round canopy leans on its trunk and two leaves drift off in the wind. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

// Canopy: a cloud of five round lobes with soft valleys and a flat underside where the trunk meets it.
// Swaying leans the top to the right (more lean the higher the point).
const crown = [
  [9.6, 15.5, 0.6], [6.2, 14.6], [4.6, 11.8], [5.6, 8.6, 0.3], [6.6, 5.4], [9.6, 3.6], [12, 4.2, 0.3],
  [14.4, 3.6], [17.4, 5.4], [18.4, 8.6, 0.3], [19.4, 11.8], [17.8, 14.6], [14.4, 15.5, 0.6],
];
const lean = (pts, k) => pts.map(([x, y, ...p]) => [x + (15.5 - y) * k, y, ...p]);

// Small pointed leaf from (x, y) along (dx, dy).
const leaf = (x, y, dx, dy) => {
  const nx = -dy * 0.28, ny = dx * 0.28;
  return blob([[x, y, 0], [x + dx / 2 + nx, y + dy / 2 + ny], [x + dx, y + dy, 0], [x + dx / 2 - nx, y + dy / 2 - ny]]);
};

export default registerMorpCon(defineMorpCon({
  name: 'tree',
  title: 'Tree',
  category: 'outdoors',
  tier: 'free',
  tags: ['tree', 'nature', 'park', 'forest', 'plant'],
  states: ['still', 'swaying'],
  duration: 560,
  parts: {
    crown: { d: blob(crown), origin: [12, 21], swaying: { d: blob(lean(crown, 0.16)) } },
    trunk: { d: line(12, 15.5, 12, 21.5), swaying: { d: line(12.2, 15.5, 12, 21.5) } },
    l1: { d: leaf(17.5, 14.5, 1.6, 0.8), origin: [19.9, 17.2], opacity: 0, scale: 0.3, swaying: { d: leaf(18.6, 16.6, 2.6, 1.3), opacity: 1, scale: 1 } },
    l2: { d: leaf(15, 14.8, 1.6, 0.8), origin: [16.7, 20.2], opacity: 0, scale: 0.3, swaying: { d: leaf(15.4, 19.6, 2.6, 1.3), opacity: 1, scale: 1 } },
  },
  loops: {
    swaying: (t) => {
      const s = Math.sin((t / 1400) * Math.PI * 2);
      const out = { crown: { rotate: s * 3 }, trunk: { rotate: 0 } };
      ['l1', 'l2'].forEach((k, i) => {
        const p = ((t / 2200) + i * 0.5) % 1;
        out[k] = { x: p * 2.5 - 1, y: p * 2.5 - 1.2 + Math.sin(p * Math.PI * 3) * 0.4, rotate: p * 40 - 20, opacity: Math.sin(p * Math.PI) };
      });
      return out;
    },
  },
  transitions: {
    'still>swaying': {
      crown: { span: 0.7, ease: 'spring' },
      trunk: { span: 0.7, ease: 'spring' },
      l1: { delay: 0.35, span: 0.65, ease: 'out' },
      l2: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'swaying>still': {
      l1: { span: 0.4 },
      l2: { span: 0.4 },
      crown: { delay: 0.15, span: 0.85, ease: 'spring' },
      trunk: { delay: 0.15, span: 0.85, ease: 'spring' },
    },
  },
}));
