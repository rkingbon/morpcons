/** @mc-source  Hide IP: exposed ↔ masked — a domino mask pops over the IP label's corner while its letters scramble and dim. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line, rect } from '../shapes.js';

const C = [16.2, 17.3];
const MASK = blob([[11, 15.1, 0.5], [13.6, 14.2], [16.2, 15.2, 0.6], [18.8, 14.2], [21.4, 15.1, 0.5], [21, 18.5], [18.6, 20.3], [16.2, 19, 0.6], [13.8, 20.3], [11.4, 18.5]]);
const pop = { origin: C, opacity: 0, scale: 0.4, rotate: -20, masked: { opacity: 1, scale: 1, rotate: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'ip-mask',
  title: 'Hide IP',
  category: 'privacy',
  tier: 'paid',
  tags: ['hide ip', 'ip address', 'mask', 'anonymous', 'network privacy', 'proxy'],
  states: ['exposed', 'masked'],
  duration: 600,
  parts: {
    m: { role: 'mask', d: MASK, fill: 1, maskWidth: 2.6, ...pop },
    eyes: { role: 'mask', d: circle(13.9, 17.2, 1.1) + ' ' + circle(18.5, 17.2, 1.1), fill: 1, maskWidth: 0.1 },
    label: { d: rect(2, 3.5, 17, 11, 2.5), mask: 'm' },
    i: { d: line(6.5, 6.5, 6.5, 11.5), origin: [6.5, 9], mask: 'm', masked: { opacity: 0.35, y: 0.8, rotate: -15 } },
    p: { d: 'M 10 11.5 L 10 6.5 L 12.2 6.5 C 14.6 6.5 14.6 9.9 12.2 9.9 L 10 9.9', origin: [12, 9], mask: 'm', masked: { opacity: 0.35, y: -0.6, rotate: 18 } },
    domino: { d: MASK, fill: 1, mask: 'eyes', ...pop },
  },
  timing: { m: { delay: 0.3, span: 0.7, ease: 'outBack' }, domino: { delay: 0.3, span: 0.7, ease: 'outBack' }, i: { span: 0.5, ease: 'spring' }, p: { span: 0.5, ease: 'spring' } },
}));
