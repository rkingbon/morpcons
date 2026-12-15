/** @mc-source  Heading: h1 → h2 → h3 — the H holds still while the small number beside it rolls up from 1 to 2 to 3. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const STATES = ['h1', 'h2', 'h3'];
const D = 6; // roll distance
// a digit that sits in place in its own state, below before it and above after it
const digit = (d, own) => {
  const i = STATES.indexOf(own);
  const at = (s) => {
    const j = STATES.indexOf(s);
    return j === i ? { y: 0, opacity: 1 } : { y: j < i ? D : -D, opacity: 0 };
  };
  return { d, origin: [19, 14], ...at('h1'), h2: at('h2'), h3: at('h3') };
};

export default registerMorpCon(defineMorpCon({
  name: 'heading',
  title: 'Heading',
  category: 'text',
  tier: 'free',
  tags: ['heading', 'title', 'h1', 'h2', 'h3', 'header'],
  states: STATES,
  duration: 520,
  parts: {
    left: { d: line(4, 6, 4, 18) },
    right: { d: line(12, 6, 12, 18) },
    bar: { d: line(4, 12, 12, 12) },
    one: digit('M 17 12 L 20 10 L 20 18', 'h1'),
    two: digit('M 21 18 H 17 C 17 14 21 15 21 12 C 21 10.5 19 9.5 17 11', 'h2'),
    three: digit('M 17.5 10.5 C 19.2 9.5 21 10.5 21 12 A 2 2 0 0 1 19 14 M 17 17.5 C 19 19 21 17.8 21 16 A 2 2 0 0 0 19 14', 'h3'),
  },
  timing: {
    one: { ease: 'outBack' },
    two: { ease: 'outBack' },
    three: { ease: 'outBack' },
  },
}));
