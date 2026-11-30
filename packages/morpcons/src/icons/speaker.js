/** @mc-source  Speaker off ↔ on — the woofer starts to thump and sound waves pulse out of the box. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, rect } from '../shapes.js';

const W = [12, 14.5];
const wave = { origin: W, draw: 0, opacity: 0, on: { draw: 1, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'speaker',
  title: 'Speaker',
  category: 'audio-video',
  tier: 'paid',
  tags: ['speaker', 'audio', 'sound', 'music', 'woofer', 'stereo', 'loudspeaker', 'on', 'off'],
  states: ['off', 'on'],
  duration: 460,
  parts: {
    box: { d: rect(7, 2.5, 10, 19, 2.5) },
    tweeter: { d: circle(12, 7, 0.5), fill: 1, origin: [12, 7] },
    woofer: { d: circle(W[0], W[1], 3), origin: W },
    waveL: { d: arc(W[0], W[1], 8.5, 150, 210), ...wave },
    waveR: { d: arc(W[0], W[1], 8.5, -30, 30), ...wave },
  },
  timing: { waveL: { delay: 0.3, span: 0.7, ease: 'out' }, waveR: { delay: 0.3, span: 0.7, ease: 'out' } },
  loops: {
    on: (t) => {
      const beat = Math.max(0, Math.sin(t / 95));
      return {
        woofer: { scale: 1 + 0.12 * beat },
        waveL: { opacity: 0.55 + 0.45 * beat },
        waveR: { opacity: 0.55 + 0.45 * beat },
      };
    },
  },
  transitions: {
    'off>on': { woofer: { pop: 0.2, span: 0.5 }, tweeter: { pop: 0.5, span: 0.4 } },
    'on>off': { waveL: { span: 0.5 }, waveR: { span: 0.5 } },
  },
}));
