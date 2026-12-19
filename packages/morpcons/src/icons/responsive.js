/** @mc-source  Responsive: desktop → tablet → mobile — the wide screen narrows into a tablet, then a phone, while its content lines reflow into one column. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const stand = `${line(12, 17, 12, 20.5)} ${line(8.5, 20.5, 15.5, 20.5)}`;

export default registerMorpCon(defineMorpCon({
  name: 'responsive',
  title: 'Responsive',
  category: 'layout',
  tier: 'paid',
  tags: ['responsive', 'breakpoints', 'mobile', 'device', 'adaptive', 'preview'],
  states: ['desktop', 'tablet', 'mobile'],
  duration: 620,
  parts: {
    screen: { d: rect(2, 3.5, 20, 13.5, 2), tablet: { d: rect(5, 3, 14, 18, 2.5) }, mobile: { d: rect(7.5, 3, 9, 18, 2.5) } },
    stand: { d: stand, tablet: { opacity: 0, y: -2 }, mobile: { opacity: 0, y: -2 } },
    l1: { d: line(5.5, 7.5, 18.5, 7.5), tablet: { d: line(8.5, 7.5, 15.5, 7.5) }, mobile: { d: line(10.5, 7.5, 13.5, 7.5) } },
    l2: { d: line(5.5, 11.5, 10.5, 11.5), tablet: { d: line(8.5, 11.5, 15.5, 11.5) }, mobile: { d: line(10.5, 11.5, 13.5, 11.5) } },
    l3: { d: line(13.5, 11.5, 18.5, 11.5), tablet: { d: line(8.5, 15.5, 13, 15.5) }, mobile: { d: line(10.5, 15.5, 13.5, 15.5) } },
  },
  timing: {
    screen: { span: 0.6, ease: 'inOut' },
    stand: { span: 0.35, ease: 'in' },
    l1: { delay: 0.25, span: 0.6, ease: 'outBack' },
    l2: { delay: 0.32, span: 0.6, ease: 'outBack' },
    l3: { delay: 0.4, span: 0.6, ease: 'outBack' },
  },
  transitions: {
    'mobile>desktop': { stand: { delay: 0.5, span: 0.5, ease: 'out' } },
    'tablet>desktop': { stand: { delay: 0.5, span: 0.5, ease: 'out' } },
  },
}));
