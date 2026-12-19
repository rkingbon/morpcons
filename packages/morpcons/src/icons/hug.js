/** @mc-source  Hug: apart ↔ hugging — two people step together and their arms wrap around each other. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const torso = (cx) => `M ${cx - 3.5} 21 L ${cx - 3.5} 15.5 A 3.5 3.5 0 0 1 ${cx + 3.5} 15.5 L ${cx + 3.5} 21`;
const LH = circle(6.5, 6.5, 2.8);
const show = { opacity: 0, draw: 0, hugging: { opacity: 1, draw: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'hug',
  title: 'Hug',
  category: 'people',
  tier: 'paid',
  tags: ['hug', 'embrace', 'care', 'support', 'friendship', 'comfort'],
  states: ['apart', 'hugging'],
  duration: 680,
  parts: {
    // the left person stands in front and knocks out the right one where they overlap
    m: { role: 'mask', d: `${LH} ${torso(6.5)} Z`, fill: 1, maskWidth: 2.4, hugging: { d: `${circle(9.5, 6.5, 2.8)} ${torso(9.5)} Z` } },
    headR: { d: circle(17.5, 6.5, 2.8), mask: 'm', hugging: { d: circle(14.5, 7, 2.8) } },
    bodyR: { d: torso(17.5), mask: 'm', hugging: { d: torso(14.5) } },
    headL: { d: LH, hugging: { d: circle(9.5, 6.5, 2.8) } },
    bodyL: { d: torso(6.5), hugging: { d: torso(9.5) } },
    // arms wrap across the other's back
    armL: { d: 'M 11 15 C 13 13.5 16.5 13.5 19.5 15.5', ...show },
    armR: { d: 'M 13 17.5 C 10.5 16.5 7 16.5 4.5 18', ...show },
  },
  timing: {
    m: { span: 0.55, ease: 'inOut' },
    headL: { span: 0.55, ease: 'inOut' }, bodyL: { span: 0.55, ease: 'inOut' },
    headR: { span: 0.55, ease: 'inOut' }, bodyR: { span: 0.55, ease: 'inOut' },
    armL: { delay: 0.45, span: 0.55, ease: 'out' },
    armR: { delay: 0.55, span: 0.45, ease: 'out' },
  },
  transitions: {
    'hugging>apart': {
      armL: { delay: 0, span: 0.35 }, armR: { delay: 0, span: 0.35 },
      m: { delay: 0.3, span: 0.7 }, headL: { delay: 0.3, span: 0.7 }, bodyL: { delay: 0.3, span: 0.7 }, headR: { delay: 0.3, span: 0.7 }, bodyR: { delay: 0.3, span: 0.7 },
    },
  },
}));
