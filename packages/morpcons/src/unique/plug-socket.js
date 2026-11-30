/** @mc-source  Unplugged → Connected — the plug and its socket slide together on the diagonal, the prongs sink in and power sparks at the joint. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, rect } from '../shapes.js';

// Drawn on a horizontal axis, then every part is turned −45° around the centre.
const R = -45;
const O = [12, 12];
const part = (d, connected, more = {}) => ({ d, rotate: R, origin: O, ...more, connected: { d: connected, ...more.connected } });

// Socket: a cup that opens to the left, toward the plug.
const cup = (x) => blob([[x, 8.2, 0], [x + 5.2, 8.2, 0.35], [x + 5.2, 15.8, 0.35], [x, 15.8, 0]], { closed: false });

// Spark: three short rays on each side of the joint.
const ray = (x1, y1, x2, y2) => ({ d: line(x1, y1, x2, y2), rotate: R, origin: O, draw: 0, connected: { draw: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'plug-socket',
  title: 'Plug to Socket',
  category: 'tech',
  tier: 'paid',
  tags: ['plug', 'socket', 'connect', 'connected', 'power', 'integration', 'unplug', 'cable', 'online'],
  states: ['unplugged', 'connected'],
  duration: 620,
  parts: {
    cordL: part(line(1.6, 12, 3.4, 12), line(1.6, 12, 5.6, 12)),
    plug: part(rect(3.4, 8.2, 5.2, 7.6, 1.8), rect(5.6, 8.2, 5.2, 7.6, 1.8)),
    prongA: part(line(8.6, 10.4, 11, 10.4), line(10.8, 10.4, 13.2, 10.4), { connected: { opacity: 0 } }),
    prongB: part(line(8.6, 13.6, 11, 13.6), line(10.8, 13.6, 13.2, 13.6), { connected: { opacity: 0 } }),
    socket: part(cup(15.2), cup(12.6)),
    cordR: part(line(20.4, 12, 22.4, 12), line(17.8, 12, 22.4, 12)),
    s2: ray(10.4, 5.2, 9.4, 3.4), s3: ray(13.4, 5.2, 14.4, 3.4),
    s5: ray(10.4, 18.8, 9.4, 20.6), s6: ray(13.4, 18.8, 14.4, 20.6),
  },
  timing: {
    s2: { span: 0.3 }, s3: { span: 0.3 }, s5: { span: 0.3 }, s6: { span: 0.3 },
  },
  transitions: {
    'unplugged>connected': {
      cordL: { span: 0.6, ease: 'inOut' },
      plug: { span: 0.6, ease: 'inOut' },
      prongA: { span: 0.6, ease: 'in' },
      prongB: { span: 0.6, ease: 'in' },
      socket: { span: 0.6, ease: 'inOut' },
      cordR: { span: 0.6, ease: 'inOut' },
      s2: { delay: 0.6, span: 0.4, ease: 'out' },
      s3: { delay: 0.6, span: 0.4, ease: 'out' },
      s5: { delay: 0.6, span: 0.4, ease: 'out' },
      s6: { delay: 0.6, span: 0.4, ease: 'out' },
    },
    'connected>unplugged': {
      cordL: { delay: 0.2, span: 0.7, ease: 'outBack' },
      plug: { delay: 0.2, span: 0.7, ease: 'outBack' },
      prongA: { delay: 0.2, span: 0.5, ease: 'out' },
      prongB: { delay: 0.2, span: 0.5, ease: 'out' },
      socket: { delay: 0.2, span: 0.7, ease: 'outBack' },
      cordR: { delay: 0.2, span: 0.7, ease: 'outBack' },
    },
  },
}));
