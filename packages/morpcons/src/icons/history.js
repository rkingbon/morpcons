/** @mc-source  History: idle ↔ rewinding — a second chevron joins the arrow circling counterclockwise around the clock while its hands spin backward. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, poly, polar } from '../shapes.js';

const C = [12, 12];
// Open V arrowhead at angle `deg` on the r=9 ring, pointing counterclockwise.
const ccwHead = (deg, s = 3) => {
  const [x, y] = polar(12, 12, 9, deg);
  const a = (deg * Math.PI) / 180;
  const tx = Math.sin(a), ty = -Math.cos(a); // ccw tangent
  const nx = Math.cos(a), ny = Math.sin(a);
  const bx = x - tx * s, by = y - ty * s;
  return poly([bx + nx * s * 0.85, by + ny * s * 0.85], [x, y], [bx - nx * s * 0.85, by - ny * s * 0.85]);
};
const spin = { origin: C };

export default registerMorpCon(defineMorpCon({
  name: 'history',
  title: 'History',
  category: 'time',
  tier: 'free',
  tags: ['history', 'past', 'recent', 'log', 'activity'],
  states: ['idle', 'rewinding'],
  duration: 600,
  parts: {
    ring: { d: arc(12, 12, 9, 220, 535), ...spin },
    head: { d: ccwHead(220), ...spin },
    head2: { d: ccwHead(220), ...spin, opacity: 0, rewinding: { d: ccwHead(250), opacity: 1 } },
    minute: { d: line(12, 12, 12, 7), ...spin, rewinding: { rotate: -60 } },
    hour: { d: line(12, 12, 15, 14), ...spin, rewinding: { rotate: -120 } },
  },
  loops: {
    rewinding: (t) => ({ ring: { rotate: -t * 0.12 }, head: { rotate: -t * 0.12 }, head2: { rotate: -t * 0.12 }, minute: { rotate: -t * 0.4 }, hour: { rotate: -t * 0.04 } }),
  },
  timing: {
    head2: { delay: 0.2, span: 0.8, ease: 'outBack' },
    minute: { ease: 'outBack' },
    hour: { delay: 0.1, span: 0.9, ease: 'outBack' },
  },
  transitions: {
    'idle>rewinding': { ring: { wiggle: -10 }, head: { wiggle: -10 } },
    'rewinding>idle': { head2: { delay: 0, span: 0.5 } },
  },
}));
