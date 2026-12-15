/** @mc-source  Update Available: idle ↔ available ↔ updating — a dot pops onto the download ring, then the ring opens into a spinning circular arrow. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, circle, line, poly } from '../shapes.js';

const O = [12, 12];
const D = [18.4, 5.6];
const dotPop = { origin: D, opacity: 0, scale: 0, available: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'update',
  title: 'Update Available',
  category: 'alerts',
  tier: 'free',
  tags: ['update', 'software update', 'new version', 'upgrade', 'install', 'download'],
  states: ['idle', 'available', 'updating'],
  duration: 620,
  parts: {
    m: { role: 'mask', d: circle(D[0], D[1], 2.6), fill: 1, maskWidth: 2.4, origin: D, scale: 0, available: { scale: 1 } },
    ring: { d: arc(12, 12, 9, -90, 270), origin: O, mask: 'm', updating: { d: arc(12, 12, 9, -50, 250) } },
    head: { d: arcHead(12, 12, 9, 250, 3), origin: O, opacity: 0, draw: 0, updating: { opacity: 1, draw: 1 } },
    stem: { d: line(12, 7.5, 12, 16), updating: { d: line(12, 8.5, 12, 15) } },
    tip: { d: poly([8.5, 12.5], [12, 16], [15.5, 12.5]), updating: { d: poly([9.2, 12.2], [12, 15], [14.8, 12.2]) } },
    dot: { d: circle(D[0], D[1], 2.6), fill: 1, ...dotPop },
  },
  loops: { updating: (t) => ({ ring: { rotate: t * 0.3 }, head: { rotate: t * 0.3 } }) },
  timing: {
    m: { span: 0.6, ease: 'outBack' },
    dot: { span: 0.6, ease: 'outBack' },
    ring: { span: 0.6, ease: 'inOut' },
    head: { delay: 0.35, span: 0.55, ease: 'out' },
  },
  transitions: {
    'idle>available': { stem: { pop: 0.08 }, tip: { pop: 0.08 } },
  },
}));
