/** @mc-source  Exposure: low ↔ high — the diagonal split slides across the frame and the plus and minus swap brightness. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const PLUS = 'M 6 8.5 L 11 8.5 M 8.5 6 L 8.5 11';
const MINUS = line(13, 15.5, 18, 15.5);
const dim = { opacity: 0.35, scale: 0.8 };
const lit = { opacity: 1, scale: 1.1 };

export default registerMorpCon(defineMorpCon({
  name: 'exposure',
  title: 'Exposure',
  category: 'camera',
  tier: 'paid',
  tags: ['exposure', 'brightness', 'ev', 'compensation'],
  states: ['low', 'high'],
  duration: 560,
  parts: {
    frame: { d: rect(3, 3, 18, 18, 3) },
    split: { d: line(19, 5, 5, 19), high: { d: line(19.5, 4.5, 4.5, 19.5) } },
    plus: { d: PLUS, origin: [8.5, 8.5], ...dim, high: lit },
    minus: { d: MINUS, origin: [15.5, 15.5], ...lit, high: dim },
  },
  timing: { plus: { span: 0.7, ease: 'outBack' }, minus: { span: 0.7, ease: 'outBack' } },
}));
