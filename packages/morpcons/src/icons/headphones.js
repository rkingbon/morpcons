/** @mc-source  Headphones off ↔ on — the band clamps in and sound waves appear beside the cups. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, rect } from '../shapes.js';

const band = (x1, x2) => `M ${x1} 15 L ${x1} 12.5 A ${(x2 - x1) / 2} ${(x2 - x1) / 2} 0 0 1 ${x2} 12.5 L ${x2} 15`;

export default registerMorpCon(defineMorpCon({
  name: 'headphones',
  title: 'Headphones',
  category: 'audio-video',
  tier: 'paid',
  tags: ['headphones', 'headset', 'audio', 'music', 'listen', 'sound', 'on', 'off'],
  states: ['off', 'on'],
  duration: 500,
  parts: {
    band: { d: band(4, 20), on: { d: band(6, 18) } },
    cupL: { d: rect(4, 13.5, 4, 7, 1.5), on: { d: rect(6, 13.5, 4, 7, 1.5), fill: 1 } },
    cupR: { d: rect(16, 13.5, 4, 7, 1.5), on: { d: rect(14, 13.5, 4, 7, 1.5), fill: 1 } },
    waveL: { d: arc(7.5, 17, 5, 145, 215), origin: [7.5, 17], draw: 0, opacity: 0, on: { draw: 1, opacity: 1 } },
    waveR: { d: arc(16.5, 17, 5, -35, 35), origin: [16.5, 17], draw: 0, opacity: 0, on: { draw: 1, opacity: 1 } },
  },
  timing: {
    band: { ease: 'outBack', span: 0.7 },
    cupL: { ease: 'outBack', span: 0.7 },
    cupR: { ease: 'outBack', span: 0.7 },
    waveL: { delay: 0.4, span: 0.6, ease: 'out' },
    waveR: { delay: 0.4, span: 0.6, ease: 'out' },
  },
  transitions: {
    'on>off': {
      waveL: { span: 0.4 },
      waveR: { span: 0.4 },
      band: { delay: 0.25, span: 0.75 },
      cupL: { delay: 0.25, span: 0.75 },
      cupR: { delay: 0.25, span: 0.75 },
    },
  },
}));
