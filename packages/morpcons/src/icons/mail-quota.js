/** @mc-source  Mailbox Storage: low ↔ full — the bar under the envelope fills to the end and a warning mark pops up at its tip. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const warn = { origin: [20.5, 13], opacity: 0, scale: 0.3, full: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'mail-quota',
  title: 'Mailbox Storage',
  category: 'inbox',
  tier: 'paid',
  tags: ['storage', 'quota', 'mailbox full', 'space', 'limit', 'email'],
  states: ['low', 'full'],
  duration: 640,
  parts: {
    body: { d: rect(2, 3, 15, 11, 2) },
    flap: { d: poly([2, 5.5], [9.5, 10], [17, 5.5]) },
    track: { d: line(3, 19.5, 21, 19.5), opacity: 0.3 },
    fill: { d: line(3, 19.5, 8, 19.5), full: { d: line(3, 19.5, 21, 19.5) } },
    bang: { d: line(20.5, 4, 20.5, 10.5), ...warn },
    dot: { d: circle(20.5, 14, 0.2), ...warn },
  },
  timing: {
    fill: { span: 0.6, ease: 'inOut' },
    bang: { delay: 0.5, span: 0.5, ease: 'outBack' },
    dot: { delay: 0.6, span: 0.4, ease: 'outBack' },
  },
}));
