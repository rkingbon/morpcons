/** @mc-source  Saved → Synced — the floppy disk puffs up into a cloud and its label bends into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, poly, resample } from '../shapes.js';

// Cloud: three bumps over a flat bottom, 12 points clockwise from the left.
const cloud = [
  [3.4, 15.4], [4.8, 12.2], [7.6, 11.4, 0.4], [9, 7.6], [12.5, 5.4], [16.3, 7], [17.6, 10.2, 0.4],
  [20.4, 12.2], [20.8, 15.8], [18, 19, 0.4], [12, 19, 0], [6.4, 19, 0.4],
].map(([x, y, k]) => [12 + (x - 12.1) * 1.04, 12.6 + (y - 12.2) * 1.1, k ?? 1]); // a touch bigger to match the source's weight
// Floppy disk: square with the top-right corner cut, resampled to 12 points and lined up with the cloud.
const floppy = align(resample([[3, 3, 0.3], [16, 3, 0.15], [21, 8, 0.15], [21, 21, 0.3], [3, 21, 0.3]], 12), cloud);

export default registerMorpCon(defineMorpCon({
  name: 'floppy-cloud',
  title: 'Floppy to Cloud',
  category: 'tech',
  tier: 'paid',
  tags: ['save', 'floppy', 'disk', 'cloud', 'sync', 'synced', 'backup', 'autosave', 'saved'],
  states: ['saved', 'synced'],
  duration: 660,
  parts: {
    body: { d: blob(floppy), synced: { d: blob(cloud) } },
    // Label → check (4 points; the check doubles its corner).
    label: { d: poly([7, 21], [7, 14], [17, 14], [17, 21]), synced: { d: poly([8.6, 14.2], [11, 16.4], [11, 16.4], [15.6, 11.8]) } },
    shutter: { d: poly([7.5, 3], [7.5, 7.5], [15, 7.5]), synced: { draw: 0, opacity: 0 } },
  },
  transitions: {
    'saved>synced': {
      shutter: { span: 0.3 },
      body: { delay: 0.1, span: 0.75, ease: 'inOut' },
      label: { delay: 0.25, span: 0.75, ease: 'outBack', pop: 0.15 },
    },
    'synced>saved': {
      label: { span: 0.7, ease: 'inOut' },
      body: { delay: 0.05, span: 0.75, ease: 'inOut' },
      shutter: { delay: 0.65, span: 0.35 },
    },
  },
}));
