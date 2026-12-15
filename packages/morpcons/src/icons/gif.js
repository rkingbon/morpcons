/** @mc-source  GIF: idle ↔ playing — the letters lift as a playback bar slides in below, then bounce in turn while the playhead runs. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

const lift = { y: -2.5 };
export default registerMorpCon(defineMorpCon({
  name: 'gif',
  title: 'GIF',
  category: 'messaging',
  tier: 'paid',
  tags: ['gif', 'animated', 'meme', 'reaction', 'chat', 'media'],
  states: ['idle', 'playing'],
  duration: 520,
  parts: {
    g: { d: arc(6, 12, 3.75, 0, 315), playing: lift },
    gBar: { d: line(9.75, 12, 7.25, 12), playing: lift },
    i: { d: line(13.75, 8.25, 13.75, 15.75), playing: lift },
    fStem: { d: line(17.75, 8.25, 17.75, 15.75), playing: lift },
    fTop: { d: line(17.75, 8.25, 21.5, 8.25), playing: lift },
    fMid: { d: line(17.75, 12, 20.75, 12), playing: lift },
    bar: { d: line(3, 19.5, 21, 19.5), draw: 0, playing: { draw: 1 } },
  },
  transitions: {
    'idle>playing': {
      g: { span: 0.6, ease: 'outBack' }, gBar: { span: 0.6, ease: 'outBack' },
      i: { delay: 0.1, span: 0.6, ease: 'outBack' },
      fStem: { delay: 0.2, span: 0.6, ease: 'outBack' }, fTop: { delay: 0.2, span: 0.6, ease: 'outBack' }, fMid: { delay: 0.2, span: 0.6, ease: 'outBack' },
      bar: { delay: 0.3, span: 0.7, ease: 'out' },
    },
    'playing>idle': { bar: { span: 0.5 }, g: { delay: 0.2, span: 0.8 }, gBar: { delay: 0.2, span: 0.8 }, i: { delay: 0.2, span: 0.8 }, fStem: { delay: 0.2, span: 0.8 }, fTop: { delay: 0.2, span: 0.8 }, fMid: { delay: 0.2, span: 0.8 } },
  },
  loops: {
    playing: (t) => {
      const hop = (k) => -1 * Math.max(0, Math.sin(t / 170 - k * 1.2));
      return {
        g: { y: hop(0) }, gBar: { y: hop(0) },
        i: { y: hop(1) },
        fStem: { y: hop(2) }, fTop: { y: hop(2) }, fMid: { y: hop(2) },
      };
    },
  },
}));
