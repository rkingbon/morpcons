/** @mc-source  Draft → Published: the page unfolds its corner and rounds into a globe; a text line stretches into the equator. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, ellipsePts, line, poly, resample } from '../shapes.js';

// Page with a folded top-right corner. Resampled to 12 points to match the globe.
// Added points sit on straight edges, so they can stay smooth (k 1) like the globe's.
const corners = [[5, 2.5, 0], [14, 2.5, 0], [19, 7.5, 0], [19, 21.5, 0], [5, 21.5, 0]];
const page = resample(corners, 12).map(([x, y, k]) => [x, y, corners.some((c) => c[0] === x && c[1] === y) ? 0 : 1]);
const globe = align(ellipsePts(12, 12, 9.5, 9.5, 12, -90).map((p) => [...p, 1]), page);

export default registerMorpCon(defineMorpCon({
  name: 'draft-publish',
  title: 'Draft to Publish',
  category: 'work',
  tier: 'paid',
  tags: ['draft', 'page', 'document', 'globe', 'publish', 'web', 'online', 'live', 'world'],
  states: ['draft', 'published'],
  duration: 680,
  parts: {
    body: { d: blob(page), published: { d: blob(globe) } },
    fold: { d: poly([14, 2.5], [14, 7.5], [19, 7.5]), published: { draw: 0, opacity: 0 } },
    line1: { d: line(8.5, 8.5, 11.5, 8.5), published: { draw: 0 } },
    line2: { d: line(8.5, 12.5, 15.5, 12.5), published: { d: line(2.5, 12, 21.5, 12) } },
    line3: { d: line(8.5, 16.5, 15.5, 16.5), published: { draw: 0 } },
    meridian: { d: blob(ellipsePts(12, 12, 4.2, 9.5, 12)), draw: 0, published: { draw: 1 } },
  },
  transitions: {
    'draft>published': {
      fold: { span: 0.3 },
      line1: { span: 0.3 },
      line3: { span: 0.3 },
      body: { delay: 0.1, span: 0.7, ease: 'inOut' },
      line2: { delay: 0.25, span: 0.6, ease: 'out' },
      meridian: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'published>draft': {
      meridian: { span: 0.3 },
      line2: { delay: 0.1, span: 0.55 },
      body: { delay: 0.15, span: 0.7, ease: 'inOut' },
      fold: { delay: 0.65, span: 0.35 },
      line1: { delay: 0.65, span: 0.35 },
      line3: { delay: 0.7, span: 0.3 },
    },
  },
  loops: {
    published: (t) => ({ meridian: { x: Math.sin(t / 700) * 0.5 } }),
  },
}));
