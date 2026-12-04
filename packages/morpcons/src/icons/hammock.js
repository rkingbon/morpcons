/** @mc-source  Hammock: still ↔ swinging — the cloth slung on its ropes between two posts rocks side to side. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

const O = [12, 5]; // rocking pivot: ropes meet the posts at this height, so they only slide along the posts
const cloth = blob([[7, 11, 0], [12, 12.6], [17, 11, 0], [12, 17.5]]);
const swing = { rotate: 6, origin: O };

export default registerMorpCon(defineMorpCon({
  name: 'hammock',
  title: 'Hammock',
  category: 'outdoors',
  tier: 'paid',
  tags: ['hammock', 'relax', 'rest', 'backyard', 'vacation'],
  states: ['still', 'swinging'],
  duration: 560,
  parts: {
    postL: { d: line(3.5, 3, 3.5, 21) },
    postR: { d: line(20.5, 3, 20.5, 21) },
    ropeL: { d: line(3.5, 5, 7, 11), origin: O, swinging: { rotate: 6 } },
    ropeR: { d: line(20.5, 5, 17, 11), origin: O, swinging: { rotate: 6 } },
    cloth: { d: cloth, origin: O, swinging: { rotate: 6 } },
  },
  loops: {
    swinging: (t) => {
      const r = Math.sin((t / 1500) * Math.PI * 2) * 6;
      return { ropeL: { rotate: r }, ropeR: { rotate: r }, cloth: { rotate: r } };
    },
  },
  transitions: {
    'still>swinging': { ropeL: { span: 0.8, ease: 'spring' }, ropeR: { span: 0.8, ease: 'spring' }, cloth: { span: 0.8, ease: 'spring' } },
    'swinging>still': { ropeL: { span: 0.8, ease: 'spring' }, ropeR: { span: 0.8, ease: 'spring' }, cloth: { span: 0.8, ease: 'spring' } },
  },
}));
