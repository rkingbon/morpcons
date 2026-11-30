/** @mc-source  Database → Cloud — the cylinder puffs up into a cloud while its rim and band fold into an upload arrow. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob } from '../shapes.js';

// Cloud: three bumps over a flat bottom, 12 points clockwise from the left.
const cloud = [
  [3.4, 15.4], [4.8, 12.2], [7.6, 11.4, 0.4], [9, 7.6], [12.5, 5.4], [16.3, 7], [17.6, 10.2, 0.4],
  [20.4, 12.2], [20.8, 15.8], [18, 19, 0.4], [12, 19, 0], [6.4, 19, 0.4],
].map(([x, y, k]) => [12 + (x - 12.1) * 1.04, 12.6 + (y - 12.2) * 1.1, k ?? 1]); // a touch bigger to match the source's weight
// Cylinder silhouette: top half of the lid ellipse, straight sides, rounded bottom. Same 12 points.
const cylinder = align([
  [5, 5.5, 0.6], [7.2, 3.6], [12, 3], [16.8, 3.6], [19, 5.5, 0.6], [19, 12, 0], [19, 18.5, 0.6],
  [16.8, 20.4], [12, 21], [7.2, 20.4], [5, 18.5, 0.6], [5, 12, 0],
], cloud);

const open = (pts) => blob(pts, { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'database-cloud',
  title: 'Database to Cloud',
  category: 'tech',
  tier: 'paid',
  tags: ['database', 'cloud', 'storage', 'upload', 'sync', 'server', 'backup', 'migrate', 'data'],
  states: ['local', 'cloud'],
  duration: 680,
  parts: {
    body: { d: blob(cylinder), cloud: { d: blob(cloud) } },
    // Front edge of the lid → arrow stem.
    rim: { d: open([[5, 5.5], [12, 8], [19, 5.5]]), cloud: { d: open([[12, 17, 0], [12, 14.4, 0], [12, 11.6, 0]]) } },
    // Middle band → arrowhead.
    band: { d: open([[5, 12], [12, 14.5], [19, 12]]), cloud: { d: open([[9.4, 14.2, 0], [12, 11.6, 0], [14.6, 14.2, 0]]) } },
  },
  transitions: {
    'local>cloud': {
      body: { span: 0.8, ease: 'inOut' },
      rim: { span: 0.8, ease: 'inOut' },
      band: { delay: 0.05, span: 0.9, ease: 'inOut', hop: 1.2 },
    },
    'cloud>local': {
      rim: { span: 0.85, ease: 'inOut' },
      band: { span: 0.85, ease: 'inOut' },
      body: { delay: 0.05, span: 0.9, ease: 'inOut' },
    },
  },
}));
