/** @mc-source  Ringer: ring ↔ vibrate ↔ silent — the shaking bell morphs into a phone buzzing between zigzags, then a slash cuts across it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, poly } from '../shapes.js';

const BELL = blob([[4.5, 18, 0], [6, 16.5, 0.4], [6.4, 10, 1], [12, 4.5, 1], [17.6, 10, 1], [18, 16.5, 0.4], [19.5, 18, 0]]);
const PHONE = blob([[7, 21, 0], [7, 12, 0], [7, 3, 0], [12, 3, 0], [17, 3, 0], [17, 12, 0], [17, 21, 0]]);
const phone = { vibrate: { d: PHONE }, silent: { d: PHONE } };
const zig = (x, dx) => ({ d: poly([x, 8], [x - dx, 10], [x, 12], [x - dx, 14], [x, 16]), opacity: 0, draw: 0, vibrate: { opacity: 1, draw: 1 } });
const SLASH = line(3, 3, 21, 21);

export default registerMorpCon(defineMorpCon({
  name: 'ringer',
  title: 'Ringer',
  category: 'alerts',
  tier: 'paid',
  tags: ['ringer', 'ring mode', 'vibrate', 'silent', 'sound mode', 'phone'],
  states: ['ring', 'vibrate', 'silent'],
  duration: 660,
  parts: {
    m: { role: 'mask', d: SLASH, maskWidth: 2.4, draw: 0, silent: { draw: 1 } },
    body: { d: BELL, origin: [12, 4], mask: 'm', ...phone },
    clapper: { d: 'M 10.2 20.5 A 2 2 0 0 0 13.8 20.5', origin: [12, 4], mask: 'm', vibrate: { d: 'M 10.5 18.5 A 30 30 0 0 0 13.5 18.5' }, silent: { d: 'M 10.5 18.5 A 30 30 0 0 0 13.5 18.5' } },
    zl: zig(4, 1.6),
    zr: zig(20, -1.6),
    slash: { d: SLASH, draw: 0, opacity: 0, silent: { draw: 1, opacity: 1 } },
  },
  loops: {
    ring: (t) => {
      const r = { rotate: Math.sin(t / 70) * 10 * Math.max(0, Math.sin(t / 600)) ** 2 };
      return { body: r, clapper: { rotate: r.rotate * 1.4 } };
    },
    vibrate: (t) => {
      const x = Math.sin(t / 25) * 0.5 * (Math.sin(t / 400) > 0 ? 1 : 0);
      return { body: { x }, clapper: { x }, zl: { opacity: 0.6 + 0.4 * Math.abs(Math.sin(t / 200)) }, zr: { opacity: 0.6 + 0.4 * Math.abs(Math.sin(t / 200)) } };
    },
  },
  timing: {
    body: { span: 0.65, ease: 'inOut' },
    clapper: { span: 0.65, ease: 'inOut' },
    zl: { delay: 0.45, span: 0.5, ease: 'out' },
    zr: { delay: 0.45, span: 0.5, ease: 'out' },
    m: { span: 0.6, ease: 'out' },
    slash: { span: 0.6, ease: 'out' },
  },
  transitions: {
    'vibrate>silent': { zl: { delay: 0, span: 0.35, ease: 'in' }, zr: { delay: 0, span: 0.35, ease: 'in' }, m: { delay: 0.25, span: 0.6 }, slash: { delay: 0.25, span: 0.6 } },
    'ring>silent': { m: { delay: 0.4, span: 0.6 }, slash: { delay: 0.4, span: 0.6 } },
    'silent>vibrate': { m: { delay: 0, span: 0.4, ease: 'in' }, slash: { delay: 0, span: 0.4, ease: 'in' } },
    'vibrate>ring': { zl: { delay: 0, span: 0.35, ease: 'in' }, zr: { delay: 0, span: 0.35, ease: 'in' }, body: { delay: 0.2, span: 0.65 }, clapper: { delay: 0.2, span: 0.65 } },
  },
}));
