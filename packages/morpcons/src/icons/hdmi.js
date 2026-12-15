/** @mc-source  HDMI: unplugged ↔ connected — the trapezoid plug slides up into the screen's port, the cable follows and the screen lights. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

const head = polygon([7.5, 10.5], [16.5, 10.5], [16.5, 12], [15, 13.5], [9, 13.5], [7.5, 12]);
const out = { y: 3.5 };

export default registerMorpCon(defineMorpCon({
  name: 'hdmi',
  title: 'HDMI',
  category: 'hardware',
  tier: 'paid',
  tags: ['hdmi', 'display cable', 'video out', 'port', 'connect', 'monitor'],
  states: ['unplugged', 'connected'],
  duration: 560,
  parts: {
    screen: { d: rect(3, 2.5, 18, 8, 2) },
    panel: { d: rect(11, 6, 2, 1, 0.5), fill: 1, opacity: 0, connected: { d: rect(6, 5, 12, 3, 0.75), opacity: 1 } },
    plug: { d: head, ...out, connected: { y: 0 } },
    grip: { d: rect(9.5, 13.5, 5, 2.5, 1), ...out, connected: { y: 0 } },
    cable: { d: line(12, 19.5, 12, 21.5), connected: { d: line(12, 16, 12, 21.5) } },
  },
  transitions: {
    'unplugged>connected': {
      plug: { span: 0.5, ease: 'in' },
      grip: { span: 0.5, ease: 'in' },
      cable: { span: 0.5, ease: 'in' },
      screen: { delay: 0.45, span: 0.3, pop: 0.03 },
      panel: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'connected>unplugged': {
      panel: { span: 0.4, ease: 'in' },
      plug: { delay: 0.25, span: 0.75, ease: 'outBack' },
      grip: { delay: 0.25, span: 0.75, ease: 'outBack' },
      cable: { delay: 0.25, span: 0.75, ease: 'outBack' },
    },
  },
}));
