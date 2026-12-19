/** @mc-source  Lyrics: hidden ↔ shown — beside the music note, the lyric lines scroll up into place one after another. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const hid = (y) => ({ opacity: 0, y, shown: { opacity: 1, y: 0 } });

export default registerMorpCon(defineMorpCon({
  name: 'lyrics',
  title: 'Lyrics',
  category: 'audio-video',
  tier: 'paid',
  tags: ['lyrics', 'words', 'song', 'text'],
  states: ['hidden', 'shown'],
  duration: 620,
  parts: {
    head: { d: circle(6, 17.5, 2.5) },
    stem: { d: line(8.5, 17.5, 8.5, 4) },
    flag: { d: 'M 8.5 4 Q 11.5 4.5 11.5 8' },
    l1: { d: line(14.5, 6, 21, 6), ...hid(5.5) },
    l2: { d: line(14.5, 11.75, 21, 11.75), ...hid(5.75) },
    l3: { d: line(14.5, 17.5, 21, 17.5), hidden: { d: line(14.5, 17.5, 18, 17.5) }, shown: { d: line(14.5, 17.5, 19, 17.5) } },
  },
  timing: { l1: { delay: 0.25, span: 0.75, ease: 'out' }, l2: { delay: 0.1, span: 0.75, ease: 'out' }, l3: { span: 0.6 } },
  transitions: { 'shown>hidden': { l1: { delay: 0, span: 0.5 }, l2: { delay: 0.1, span: 0.5 } } },
}));
