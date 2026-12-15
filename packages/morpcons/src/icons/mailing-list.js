/** @mc-source  Mailing List: idle ↔ added — a person slides in front of the envelope stack and the plus turns into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, rect } from '../shapes.js';

const HEAD = circle(17.5, 13, 2.2);
const SHOULDERS = 'M 13.5 21 A 4 4 0 0 1 21.5 21';
const slide = { x: 4, opacity: 0, added: { x: 0, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'mailing-list',
  title: 'Mailing List',
  category: 'inbox',
  tier: 'paid',
  tags: ['mailing list', 'subscribers', 'list', 'audience', 'email list', 'group'],
  states: ['idle', 'added'],
  duration: 600,
  parts: {
    m: { role: 'mask', d: `${HEAD} ${SHOULDERS} Z`, fill: 1, maskWidth: 2.4, ...slide },
    back: { d: 'M 4 9 L 4 7.8 A 1 1 0 0 1 5 6.8 L 14 6.8 A 1 1 0 0 1 15 7.8 L 15 9' },
    body: { d: rect(2, 9, 15, 10, 1.8), mask: 'm' },
    flap: { d: poly([2, 11.5], [9.5, 15.5], [17, 11.5]), mask: 'm' },
    head: { d: HEAD, ...slide },
    shoulders: { d: SHOULDERS, ...slide },
    mark: {
      d: 'M 19 2.5 L 19 7.5 M 16.5 5 L 21.5 5',
      added: { d: 'M 16.5 4.8 L 18.2 6.5 M 18.2 6.5 L 21.5 3' },
    },
  },
  timing: {
    m: { span: 0.7, ease: 'outBack' },
    head: { delay: 0.05, span: 0.7, ease: 'outBack' },
    shoulders: { span: 0.7, ease: 'outBack' },
    mark: { delay: 0.35, span: 0.65, ease: 'outBack' },
  },
}));
