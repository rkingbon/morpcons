/** @mc-source  Slideshow: paused ↔ playing — the row of frames slides left one slide and the play triangle fills. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon, rect } from '../shapes.js';

const OFF_L = rect(-2, 7.5, 2.5, 9, 1);
const LEFT = rect(2, 7.5, 2.5, 9, 1);
const MID = rect(7, 4.5, 10, 15, 2);
const RIGHT = rect(19.5, 7.5, 2.5, 9, 1);
const OFF_R = rect(23.5, 7.5, 2.5, 9, 1);
const slide = { span: 0.75, ease: 'inOut' };

export default registerMorpCon(defineMorpCon({
  name: 'slideshow',
  title: 'Slideshow',
  category: 'camera',
  tier: 'paid',
  tags: ['slideshow', 'photos', 'presentation', 'play'],
  states: ['paused', 'playing'],
  duration: 700,
  parts: {
    a: { d: LEFT, playing: { d: OFF_L, opacity: 0 } },
    b: { d: MID, playing: { d: LEFT } },
    c: { d: RIGHT, playing: { d: MID } },
    e: { d: OFF_R, opacity: 0, playing: { d: RIGHT, opacity: 1 } },
    play: { d: polygon([10.5, 9], [14.5, 12], [10.5, 15]), origin: [12, 12], playing: { fill: 1 } },
  },
  timing: { a: slide, b: slide, c: slide, e: { delay: 0.15, span: 0.75 }, play: { delay: 0.5, span: 0.5, pop: 0.25 } },
  transitions: { 'playing>paused': { play: { delay: 0, span: 0.4, pop: 0 } } },
}));
