/** @mc-source  Edit Profile: idle ↔ editing — the person steps aside, a pencil swings in over the shoulder and keeps scribbling while editing. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon } from '../shapes.js';

// pencil along a 45° axis, tip at the bottom left
const T = [13.5, 21];
const u = [Math.SQRT1_2, -Math.SQRT1_2];
const n = [Math.SQRT1_2, Math.SQRT1_2];
const h = 1.6;
const along = (d, s = 0) => [T[0] + u[0] * d + n[0] * s, T[1] + u[1] * d + n[1] * s];
const pencil = polygon(T, along(2.8, h), along(9, h), along(9, -h), along(2.8, -h));
const band = line(...along(6.6, h), ...along(6.6, -h));

export default registerMorpCon(defineMorpCon({
  name: 'profile-edit',
  title: 'Edit Profile',
  category: 'identity',
  tier: 'paid',
  tags: ['edit profile', 'profile', 'account settings', 'user', 'change', 'bio'],
  states: ['idle', 'editing'],
  duration: 600,
  parts: {
    head: { d: circle(12, 7, 4), editing: { x: -2.5 } },
    body: { d: 'M 5 21 L 5 19 A 4 4 0 0 1 9 15 L 15 15 A 4 4 0 0 1 19 19 L 19 21', editing: { x: -2.5, draw: 0.5 } },
    pencil: { d: pencil, origin: T, rotate: 70, opacity: 0, editing: { rotate: 0, opacity: 1 } },
    band: { d: band, origin: T, rotate: 70, opacity: 0, editing: { rotate: 0, opacity: 1 } },
  },
  transitions: {
    'idle>editing': {
      head: { span: 0.45 },
      body: { span: 0.45 },
      pencil: { delay: 0.25, span: 0.75, ease: 'outBack' },
      band: { delay: 0.25, span: 0.75, ease: 'outBack' },
    },
    'editing>idle': {
      pencil: { span: 0.5, ease: 'in' },
      band: { span: 0.5, ease: 'in' },
      head: { delay: 0.35, span: 0.65, ease: 'out' },
      body: { delay: 0.35, span: 0.65, ease: 'out' },
    },
  },
  loops: {
    // small writing strokes while editing
    editing: (t) => {
      const p = t % 1400;
      const w = p < 700 ? Math.sin((p / 700) * Math.PI * 3) * Math.sin((p / 700) * Math.PI) : 0;
      return { pencil: { x: 0.6 * w, y: -0.3 * w }, band: { x: 0.6 * w, y: -0.3 * w } };
    },
  },
}));
