/** @mc-source  Hanger: empty ↔ hanging — a shirt drops onto the hanger's shoulders and the hanger swings on its hook. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const P = [12, 2.6];
const hook = 'M 12 9.5 L 12 7.8 C 12 6.8 14 6.4 14 4.6 A 2 2 0 0 0 10 4.6';
const shirt = 'M 9.5 11.17 L 3 15.5 L 4.6 19 L 7 18 L 7 21.5 L 17 21.5 L 17 18 L 19.4 19 L 21 15.5 L 14.5 11.17 Q 12 13.6 9.5 11.17 Z';
const swing = { span: 1, wiggle: 8 };

export default registerMorpCon(defineMorpCon({
  name: 'hanger',
  title: 'Hanger',
  category: 'retail',
  tier: 'paid',
  tags: ['hanger', 'clothes', 'wardrobe', 'fashion', 'apparel'],
  states: ['empty', 'hanging'],
  duration: 800,
  parts: {
    hook: { d: hook, origin: P },
    shoulders: { d: poly([3, 15.5], [12, 9.5], [21, 15.5]), origin: P },
    bar: { d: line(3, 15.5, 21, 15.5), origin: P, hanging: { opacity: 0 } },
    shirt: { d: shirt, origin: P, opacity: 0, y: -5, hanging: { opacity: 1, y: 0 } },
  },
  transitions: {
    'empty>hanging': {
      shirt: { span: 0.45, ease: 'in' },
      bar: { delay: 0.3, span: 0.2 },
      hook: { delay: 0.4, span: 0.6, wiggle: 8 },
      shoulders: { delay: 0.4, span: 0.6, wiggle: 8 },
    },
    'hanging>empty': { shirt: { span: 0.5, ease: 'out' }, bar: { span: 0.4 }, hook: swing, shoulders: swing },
  },
}));
