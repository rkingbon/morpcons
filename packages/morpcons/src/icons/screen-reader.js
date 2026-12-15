/** @mc-source  Screen Reader: off ↔ reading — sound waves ripple out of the monitor's corner while its text lines are read one after another. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, rect } from '../shapes.js';

const S = [12.5, 9.5];

export default registerMorpCon(defineMorpCon({
  name: 'screen-reader',
  title: 'Screen Reader',
  category: 'inclusive',
  tier: 'free',
  tags: ['screen reader', 'voiceover', 'narrator', 'blind', 'assistive', 'talkback'],
  states: ['off', 'reading'],
  duration: 520,
  parts: {
    frame: { d: rect(2, 3, 20, 13, 2) },
    stand: { d: line(12, 16, 12, 20) },
    base: { d: line(8, 20.5, 16, 20.5) },
    line1: { d: line(5.5, 7, 11, 7), reading: { d: line(5.5, 7, 10, 7) } },
    line2: { d: line(5.5, 9.5, 13, 9.5), reading: { d: line(5.5, 9.5, 10, 9.5) } },
    line3: { d: line(5.5, 12, 9, 12), reading: { d: line(5.5, 12, 8, 12) } },
    wave1: { d: arc(S[0], S[1], 2.6, -50, 50), origin: S, draw: 0, opacity: 0, reading: { draw: 1, opacity: 1 } },
    wave2: { d: arc(S[0], S[1], 5.2, -45, 45), origin: S, draw: 0, opacity: 0, reading: { draw: 1, opacity: 1 } },
  },
  transitions: {
    'off>reading': {
      line1: { span: 0.4 }, line2: { span: 0.4 }, line3: { span: 0.4 },
      wave1: { delay: 0.3, span: 0.45, ease: 'out' }, wave2: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'reading>off': { wave2: { span: 0.4 }, wave1: { delay: 0.1, span: 0.4 }, line1: { delay: 0.4, span: 0.6 }, line2: { delay: 0.4, span: 0.6 }, line3: { delay: 0.4, span: 0.6 } },
  },
  loops: {
    reading: (t) => {
      const step = Math.floor(t / 420) % 3;
      const on = (i) => (i === step ? 1 : 0.4);
      return {
        line1: { opacity: on(0) }, line2: { opacity: on(1) }, line3: { opacity: on(2) },
        wave1: { opacity: 0.65 + 0.35 * Math.cos(t / 210) }, wave2: { opacity: 0.65 + 0.35 * Math.cos(t / 210 - 1.2) },
      };
    },
  },
}));
