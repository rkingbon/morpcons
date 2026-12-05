/** @mc-source  Spirit Level: tilted ↔ level — the bar rights itself and the bubble slides into the centre marks. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const TILT = -9;
const tilt = (d, levelD) => ({ d, rotate: TILT, level: { d: levelD ?? d, rotate: 0 } });

export default registerMorpCon(defineMorpCon({
  name: 'spirit-level',
  title: 'Spirit Level',
  category: 'workshop',
  tier: 'paid',
  tags: ['level', 'bubble', 'straight', 'align'],
  states: ['tilted', 'level'],
  duration: 600,
  parts: {
    bar: tilt(rect(3, 8.5, 18, 7, 2)),
    markL: tilt(line(8.5, 10.5, 8.5, 13.5)),
    markR: tilt(line(15.5, 10.5, 15.5, 13.5)),
    bubble: tilt(line(17.6, 12, 18.4, 12), line(11.2, 12, 12.8, 12)),
  },
  transitions: {
    'tilted>level': {
      bar: { span: 0.7, ease: 'outBack' },
      markL: { span: 0.7, ease: 'outBack' },
      markR: { span: 0.7, ease: 'outBack' },
      bubble: { delay: 0.15, span: 0.85, ease: 'spring' },
    },
    'level>tilted': {
      bar: { span: 0.7 },
      markL: { span: 0.7 },
      markR: { span: 0.7 },
      bubble: { delay: 0.2, span: 0.8, ease: 'out' },
    },
  },
}));
