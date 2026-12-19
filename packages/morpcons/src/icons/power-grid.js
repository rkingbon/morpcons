/** @mc-source  Power Grid: online ↔ outage — the wire between the two pylons breaks into dashes and a small cross appears above. */
import { defineMorpCon, registerMorpCon } from '../core.js';

const wire = (g) => `M 8.2 10 L ${10 - g} 10 M ${10 + g} 10 L ${14 - g} 10 M ${14 + g} 10 L 15.8 10`;

export default registerMorpCon(defineMorpCon({
  name: 'power-grid',
  title: 'Power Grid',
  category: 'ecology',
  tier: 'paid',
  tags: ['grid', 'pylon', 'power', 'outage', 'electricity'],
  states: ['online', 'outage'],
  duration: 560,
  parts: {
    pylonL: { d: 'M 2.5 21 L 5.5 7 L 8.5 21 M 2.5 10 L 8.5 10' },
    pylonR: { d: 'M 15.5 21 L 18.5 7 L 21.5 21 M 15.5 10 L 21.5 10' },
    wire: { d: wire(0), outage: { d: wire(1.4) } },
    cross: { d: 'M 10.3 2.8 L 13.7 6.2 M 13.7 2.8 L 10.3 6.2', origin: [12, 4.5], opacity: 0, scale: 0.3, outage: { opacity: 1, scale: 1 } },
  },
  timing: { wire: { span: 0.6, ease: 'out' }, cross: { delay: 0.35, span: 0.65, ease: 'outBack' } },
  transitions: { 'outage>online': { cross: { delay: 0, span: 0.5 }, wire: { delay: 0.3, span: 0.7 } } },
}));
