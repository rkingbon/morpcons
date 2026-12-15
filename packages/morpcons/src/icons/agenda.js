/** @mc-source  Agenda: idle ↔ next — the highlight box slides down the timed list onto the next row. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const row = (y) => ({
  dot: { d: circle(5.5, y, 0.9), fill: 1 },
  text: { d: line(9.5, y, 18.5, y) },
});
const r1 = row(5), r2 = row(12), r3 = row(19);

export default registerMorpCon(defineMorpCon({
  name: 'agenda',
  title: 'Agenda',
  category: 'time',
  tier: 'paid',
  tags: ['agenda', 'itinerary', 'plan', 'day plan', 'events'],
  states: ['idle', 'next'],
  duration: 600,
  parts: {
    box: { d: rect(2.5, 1.8, 19, 6.4, 2), next: { y: 7 } },
    dot1: { ...r1.dot, next: { opacity: 0.45 } },
    text1: { ...r1.text, next: { opacity: 0.45 } },
    dot2: r2.dot,
    text2: { ...r2.text, d: line(9.5, 12, 16, 12), next: { d: line(9.5, 12, 18.5, 12) } },
    dot3: r3.dot,
    text3: { ...r3.text, d: line(9.5, 19, 15, 19) },
  },
  timing: {
    box: { span: 0.8, ease: 'outBack' },
    text2: { delay: 0.35, span: 0.65, ease: 'out' },
  },
}));
