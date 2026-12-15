/** @mc-source  Linked Account: unlinked ↔ linked — beside the avatar two chain halves slide together and the middle bar joins them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const top = (y) => `M 16 ${y} L 16 ${y - 3} A 2.75 2.75 0 0 1 21.5 ${y - 3} L 21.5 ${y}`;
const bot = (y) => `M 16 ${y} L 16 ${y + 3} A 2.75 2.75 0 0 0 21.5 ${y + 3} L 21.5 ${y}`;

export default registerMorpCon(defineMorpCon({
  name: 'account-link',
  title: 'Linked Account',
  category: 'identity',
  tier: 'paid',
  tags: ['link account', 'connected accounts', 'social login', 'oauth', 'connect', 'linked'],
  states: ['unlinked', 'linked'],
  duration: 540,
  parts: {
    head: { d: circle(8, 8, 3.5) },
    body: { d: 'M 2 21 L 2 19 A 3.5 3.5 0 0 1 5.5 15.5 L 10.5 15.5 A 3.5 3.5 0 0 1 14 19 L 14 21' },
    upper: { d: top(9), linked: { d: top(10.5) } },
    lower: { d: bot(15), linked: { d: bot(13.5) } },
    bar: { d: line(18.75, 9.5, 18.75, 14.5), origin: [18.75, 12], draw: 0, scale: 0.4, linked: { draw: 1, scale: 1 } },
  },
  transitions: {
    'unlinked>linked': {
      upper: { span: 0.6, ease: 'inOut' },
      lower: { span: 0.6, ease: 'inOut' },
      bar: { delay: 0.45, span: 0.55, ease: 'outBack', pop: 0.25 },
    },
    'linked>unlinked': {
      bar: { span: 0.35 },
      upper: { delay: 0.2, span: 0.8, ease: 'outBack' },
      lower: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
  },
}));
