/** @mc-source  USB Hub: idle ↔ connected — the hub's three port leads stretch out and their end ports light one after another. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const outs = [[9.5, 10, 5, 4.5], [12, 10, 12, 4], [14.5, 10, 19, 4.5]];
const leads = {};
const ports = {};
outs.forEach(([x1, y1, x2, y2], i) => {
  leads[`lead${i}`] = { d: line(x1, y1, x2, y2), draw: 0.35, connected: { draw: 1 } };
  ports[`port${i}`] = { d: circle(x2, y2 - 1.25, 1.25), origin: [x2, y2 - 1.25], scale: 0, opacity: 0, connected: { scale: 1, opacity: 1, fill: 1 } };
});
const leadKeys = Object.keys(leads);
const portKeys = Object.keys(ports);

export default registerMorpCon(defineMorpCon({
  name: 'usb-hub',
  title: 'USB Hub',
  category: 'hardware',
  tier: 'paid',
  tags: ['usb hub', 'ports', 'adapter', 'dongle', 'expand', 'connect'],
  states: ['idle', 'connected'],
  duration: 600,
  parts: {
    hub: { d: rect(7, 10, 10, 6.5, 2) },
    cable: { d: line(12, 16.5, 12, 21.5) },
    ...leads,
    ...ports,
  },
  transitions: {
    'idle>connected': {
      hub: { span: 0.3, pop: 0.04 },
      ...Object.fromEntries(leadKeys.map((k, i) => [k, { delay: 0.1 + i * 0.12, span: 0.4, ease: 'out' }])),
      ...Object.fromEntries(portKeys.map((k, i) => [k, { delay: 0.4 + i * 0.15, span: 0.3, ease: 'outBack' }])),
    },
    'connected>idle': {
      ...Object.fromEntries(portKeys.map((k, i) => [k, { delay: (2 - i) * 0.1, span: 0.35 }])),
      ...Object.fromEntries(leadKeys.map((k) => [k, { delay: 0.35, span: 0.5 }])),
    },
  },
}));
