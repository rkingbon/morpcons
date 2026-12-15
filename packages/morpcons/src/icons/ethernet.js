/** @mc-source  Ethernet: unplugged → connected — the contacts click down and the link lights come on. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon } from '../shapes.js';

const jack = polygon([4, 4], [20, 4], [20, 15], [16, 15], [16, 19], [8, 19], [8, 15], [4, 15]);

export default registerMorpCon(defineMorpCon({
  name: 'ethernet',
  title: 'Ethernet',
  category: 'networks',
  tier: 'free',
  tags: ['ethernet', 'lan', 'cable', 'wired', 'port', 'network'],
  states: ['unplugged', 'connected'],
  duration: 480,
  parts: {
    jack: { d: jack, origin: [12, 12] },
    p1: { d: line(9, 7, 9, 9.5), connected: { d: line(9, 8, 9, 10) } },
    p2: { d: line(12, 7, 12, 9.5), connected: { d: line(12, 8, 12, 10) } },
    p3: { d: line(15, 7, 15, 9.5), connected: { d: line(15, 8, 15, 10) } },
    led1: { d: circle(6.8, 12, 0.6), fill: 1, origin: [6.8, 12], opacity: 0, scale: 0.3, connected: { opacity: 1, scale: 1 } },
    led2: { d: circle(17.2, 12, 0.6), fill: 1, origin: [17.2, 12], opacity: 0, scale: 0.3, connected: { opacity: 1, scale: 1 } },
  },
  transitions: {
    'unplugged>connected': {
      p1: { span: 0.4, ease: 'in' },
      p2: { span: 0.4, ease: 'in' },
      p3: { span: 0.4, ease: 'in' },
      jack: { delay: 0.3, span: 0.4, pop: 0.05 },
      led1: { delay: 0.5, span: 0.5, ease: 'outBack' },
      led2: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
    'connected>unplugged': { led1: { span: 0.4 }, led2: { span: 0.4 }, p1: { delay: 0.3, span: 0.7, ease: 'outBack' }, p2: { delay: 0.3, span: 0.7, ease: 'outBack' }, p3: { delay: 0.3, span: 0.7, ease: 'outBack' } },
  },
}));
