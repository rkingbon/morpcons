/** @mc-source  Temperature Unit: celsius ↔ fahrenheit — the degree ring stays while the C straightens into the stem and top bar of an F and its middle bar draws in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

// same two cubic segments in both states: a round C, and an F with a sharp corner at the top left
const C = 'M 20 7.5 C 18.5 4.6 11 4.4 11 12.5 C 11 20.6 18.5 20.4 20 17.5';
const F = 'M 20 5 C 20 5 11 5 11 5 C 11 5 11 20 11 20';

export default registerMorpCon(defineMorpCon({
  name: 'temperature-unit',
  title: 'Temperature Unit',
  category: 'sky',
  tier: 'paid',
  tags: ['temperature', 'celsius', 'fahrenheit', 'unit', 'degrees'],
  states: ['celsius', 'fahrenheit'],
  duration: 560,
  parts: {
    degree: { d: circle(5.5, 6.5, 2.2) },
    letter: { d: C, fahrenheit: { d: F } },
    bar: { d: line(11, 12.5, 11, 12.5), opacity: 0, fahrenheit: { d: line(11, 12.5, 17.5, 12.5), opacity: 1 } },
  },
  timing: { letter: { ease: 'inOut' } },
  transitions: {
    'celsius>fahrenheit': { letter: { span: 0.75 }, bar: { delay: 0.5, span: 0.5, ease: 'out' } },
    'fahrenheit>celsius': { bar: { span: 0.35 }, letter: { delay: 0.15, span: 0.85, ease: 'outBack' } },
  },
}));
