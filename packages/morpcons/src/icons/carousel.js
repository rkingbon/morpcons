/** @mc-source  Carousel: idle ↔ next — the cards slide left: the center card shrinks to a side peek and the right peek grows into the center. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const peek = (x) => rect(x, 8, 0, 8, 0);
const CENTER = rect(7, 5, 10, 14, 2);

export default registerMorpCon(defineMorpCon({
  name: 'carousel',
  title: 'Carousel',
  category: 'layout',
  tier: 'free',
  tags: ['carousel', 'slider', 'gallery', 'swipe', 'cards', 'slideshow'],
  states: ['idle', 'next'],
  duration: 640,
  parts: {
    out: { d: peek(3), next: { d: peek(0), opacity: 0 } },
    a: { d: CENTER, next: { d: peek(3) } },
    b: { d: peek(21), next: { d: CENTER } },
    in: { d: peek(24), opacity: 0, next: { d: peek(21), opacity: 1 } },
  },
  timing: {
    out: { span: 0.6, ease: 'out' },
    a: { span: 1, ease: 'inOut' },
    b: { span: 1, ease: 'inOut' },
    in: { delay: 0.35, span: 0.65, ease: 'out' },
  },
}));
