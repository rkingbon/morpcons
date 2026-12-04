/** @mc-source  Locker: closed ↔ open — the tall door swings out on its left hinge (vents and handle ride along) and reveals a shelf. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

// Door corners: hinge-top, free-top, free-bottom, hinge-bottom. Closed it matches the frame.
const X0 = 8, X1 = 20, Y0 = 2, Y1 = 22;
const OPEN = { top: [3.5, 4], bottom: [3.5, 20] };
const corners = (open) => (open
  ? [[X0, Y0], OPEN.top, OPEN.bottom, [X0, Y1]]
  : [[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]]);
const box = (pts) => blob(pts.map(([x, y]) => [x, y, 0.2]));
// Map a point drawn on the closed door onto the swung-open door.
const map = (x, y, open) => {
  if (!open) return [x, y];
  const u = (x - X0) / (X1 - X0), v = (y - Y0) / (Y1 - Y0);
  const hx = X0, hy = Y0 + (Y1 - Y0) * v;
  const fx = OPEN.top[0], fy = OPEN.top[1] + (OPEN.bottom[1] - OPEN.top[1]) * v;
  return [hx + (fx - hx) * u, hy + (fy - hy) * u];
};
const seg = (x1, y1, x2, y2, open) => line(...map(x1, y1, open), ...map(x2, y2, open));
const onDoor = (x1, y1, x2, y2) => ({ d: seg(x1, y1, x2, y2, false), open: { d: seg(x1, y1, x2, y2, true) } });

export default registerMorpCon(defineMorpCon({
  name: 'locker',
  title: 'Locker',
  category: 'learning',
  tier: 'paid',
  tags: ['locker', 'school', 'gym', 'storage', 'cubby'],
  states: ['closed', 'open'],
  duration: 560,
  parts: {
    frame: { d: box(corners(false)) },
    shelf: { d: line(11, 8, 17, 8), draw: 0, open: { draw: 1 } },
    door: { d: box(corners(false)), open: { d: box(corners(true)) } },
    v1: onDoor(11.5, 5.5, 16.5, 5.5),
    v2: onDoor(11.5, 8.5, 16.5, 8.5),
    handle: onDoor(17, 12, 17, 15),
  },
  transitions: {
    'closed>open': {
      door: { ease: 'outBack' },
      v1: { ease: 'outBack' },
      v2: { ease: 'outBack' },
      handle: { ease: 'outBack' },
      shelf: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'open>closed': {
      shelf: { span: 0.35 },
      door: { delay: 0.1, span: 0.9, ease: 'in' },
      v1: { delay: 0.1, span: 0.9, ease: 'in' },
      v2: { delay: 0.1, span: 0.9, ease: 'in' },
      handle: { delay: 0.1, span: 0.9, ease: 'in' },
    },
  },
}));
