/** @mc-source  Share Contact: idle ↔ shared — the contact card slides up-left and a share arrow curves off its corner. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

// card content offset by (dx, dy); w = card width
const card = (dx, dy, w) => ({
  frame: rect(2 + dx, 5 + dy, w, 14, 2),
  head: circle(7 + dx, 10 + dy, 2),
  sh: `M ${4 + dx} 16 A 3 3 0 0 1 ${10 + dx} 16`.replace(/ 16/g, ` ${16 + dy}`),
  l1: line(13 + dx, 10 + dy, w - 1 + dx, 10 + dy),
  l2: line(13 + dx, 14 + dy, w - 3 + dx, 14 + dy),
});
const A = card(0.5, 0, 19);
const B = card(0, -2, 17);
const ARROW = 'M 13 21 C 13 17.5 15 15.5 20 15.5';
const HEAD = poly([17.5, 13], [20, 15.5], [17.5, 18]);
const show = { draw: 0, shared: { draw: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'contact-share',
  title: 'Share Contact',
  category: 'people',
  tier: 'paid',
  tags: ['share contact', 'vcard', 'business card', 'send contact', 'card', 'details'],
  states: ['idle', 'shared'],
  duration: 680,
  parts: {
    m: { role: 'mask', d: `${ARROW} ${HEAD}`, fill: 0, maskWidth: 2.8, ...show },
    frame: { d: A.frame, mask: 'm', shared: { d: B.frame } },
    head: { d: A.head, mask: 'm', shared: { d: B.head } },
    sh: { d: A.sh, mask: 'm', shared: { d: B.sh } },
    l1: { d: A.l1, mask: 'm', shared: { d: B.l1 } },
    l2: { d: A.l2, mask: 'm', shared: { d: B.l2 } },
    arrow: { d: ARROW, ...show },
    tip: { d: HEAD, ...show },
  },
  timing: {
    frame: { span: 0.5 }, head: { span: 0.5 }, sh: { span: 0.5 }, l1: { span: 0.5 }, l2: { span: 0.5 },
    m: { delay: 0.35, span: 0.5, ease: 'out' },
    arrow: { delay: 0.35, span: 0.5, ease: 'out' },
    tip: { delay: 0.7, span: 0.3, ease: 'out' },
  },
  transitions: {
    'shared>idle': {
      tip: { delay: 0, span: 0.25 }, arrow: { delay: 0, span: 0.4 }, m: { delay: 0, span: 0.4 },
      frame: { delay: 0.4, span: 0.6 }, head: { delay: 0.4, span: 0.6 }, sh: { delay: 0.4, span: 0.6 }, l1: { delay: 0.4, span: 0.6 }, l2: { delay: 0.4, span: 0.6 },
    },
  },
}));
