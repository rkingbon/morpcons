/** @mc-source  Forecast: today ↔ week — the single sun card shrinks to the middle of a row as two more weather cards fan out on either side. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const big = rect(6, 3, 12, 18, 2.2);
const card = (x) => rect(x, 7, 5.4, 10, 1.4);
const hide = { opacity: 0 };

export default registerMorpCon(defineMorpCon({
  name: 'forecast',
  title: 'Forecast',
  category: 'sky',
  tier: 'free',
  tags: ['forecast', 'weather', 'week', 'outlook', 'daily'],
  states: ['today', 'week'],
  duration: 650,
  parts: {
    left: { d: big, ...hide, week: { d: card(2), opacity: 1 } },
    right: { d: big, ...hide, week: { d: card(16.6), opacity: 1 } },
    mid: { d: big, week: { d: card(9.3) } },
    sun: { d: circle(12, 9.5, 3), week: { d: circle(12, 12, 1.2) } },
    temp: { d: line(9.5, 16.5, 14.5, 16.5), week: { d: line(12, 13.8, 12, 13.8), opacity: 0 } },
    dotL: { d: circle(12, 9.5, 3), ...hide, week: { d: circle(4.7, 12, 1.2), opacity: 1 } },
    tempL: { d: line(9.5, 16.5, 14.5, 16.5), ...hide, week: { d: line(4.7, 13.8, 4.7, 13.8) } },
    dotR: { d: circle(12, 9.5, 3), ...hide, week: { d: circle(19.3, 12, 1.2), opacity: 1 } },
    tempR: { d: line(9.5, 16.5, 14.5, 16.5), ...hide, week: { d: line(19.3, 13.8, 19.3, 13.8) } },
  },
  transitions: {
    'today>week': {
      mid: { span: 0.6 }, sun: { span: 0.6 }, temp: { span: 0.6 },
      ...Object.fromEntries(['left', 'right', 'dotL', 'tempL', 'dotR', 'tempR'].map((k) => [k, { delay: 0.25, span: 0.75, ease: 'outBack' }])),
    },
    'week>today': {
      ...Object.fromEntries(['left', 'right', 'dotL', 'tempL', 'dotR', 'tempR'].map((k) => [k, { span: 0.6, ease: 'in' }])),
      mid: { delay: 0.3, span: 0.7, ease: 'outBack' }, sun: { delay: 0.3, span: 0.7, ease: 'outBack' }, temp: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
  },
}));
