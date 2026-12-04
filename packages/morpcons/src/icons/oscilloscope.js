/** @mc-source  Oscilloscope: flat ↔ wave — the flat line on the screen rises into a sine wave. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, rect } from '../shapes.js';

const wave = (amp) => blob(Array.from({ length: 9 }, (_, k) => [6 + k * 1.5, 10 - amp * Math.sin((k * Math.PI) / 4)]), { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'oscilloscope',
  title: 'Oscilloscope',
  category: 'lab',
  tier: 'paid',
  tags: ['oscilloscope', 'signal', 'waveform', 'frequency', 'electronics'],
  states: ['flat', 'wave'],
  duration: 560,
  parts: {
    screen: { d: rect(2.5, 3.5, 19, 13.5, 2.5) },
    stem: { d: line(12, 17, 12, 20.5) },
    foot: { d: line(8, 20.5, 16, 20.5) },
    trace: { d: wave(0), wave: { d: wave(3.2) } },
  },
  transitions: {
    'flat>wave': { trace: { span: 0.8, ease: 'outBack' } },
    'wave>flat': { trace: { span: 0.7, ease: 'inOut' } },
  },
}));
