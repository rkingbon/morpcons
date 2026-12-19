/** @mc-source  Chapters: collapsed ↔ expanded — the player's progress bar breaks into separate chapter segments. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

const Y = 20;

export default registerMorpCon(defineMorpCon({
  name: 'chapters',
  title: 'Chapters',
  category: 'audio-video',
  tier: 'paid',
  tags: ['chapters', 'sections', 'segments', 'video'],
  states: ['collapsed', 'expanded'],
  duration: 560,
  parts: {
    screen: { d: rect(2, 3, 20, 13, 2) },
    play: { d: polygon([10.5, 7.2], [14, 9.5], [10.5, 11.8]) },
    s1: { d: line(3, Y, 9, Y), expanded: { d: line(2.5, Y, 6.5, Y) } },
    s2: { d: line(9, Y, 15, Y), expanded: { d: line(10, Y, 14, Y) } },
    s3: { d: line(15, Y, 21, Y), expanded: { d: line(17.5, Y, 21.5, Y) } },
  },
  timing: { s1: { span: 0.7, ease: 'outBack' }, s2: { delay: 0.1, span: 0.7, ease: 'outBack' }, s3: { delay: 0.2, span: 0.7, ease: 'outBack' } },
}));
