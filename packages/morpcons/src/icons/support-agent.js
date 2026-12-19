/** @mc-source  Support Agent: idle ↔ talking — the headset band arcs over the head and the mic boom swings down to the mouth. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc as arcPath, circle, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'support-agent',
  title: 'Support Agent',
  category: 'people',
  tier: 'free',
  tags: ['support', 'agent', 'customer service', 'help desk', 'headset', 'call center'],
  states: ['idle', 'talking'],
  duration: 600,
  parts: {
    head: { d: circle(12, 9, 4) },
    body: { d: 'M 4 21 L 4 20.5 A 3.5 3.5 0 0 1 7.5 17 L 16.5 17 A 3.5 3.5 0 0 1 20 20.5 L 20 21' },
    band: { d: arcPath(12, 9, 6.5, 180, 360), talking: { d: arcPath(12, 8.6, 6.8, 180, 360) } },
    cupL: { d: rect(4, 8, 2.5, 4.5, 1.2) },
    cupR: { d: rect(17.5, 8, 2.5, 4.5, 1.2) },
    boom: { d: 'M 18.8 12.5 Q 20.5 14 21 16.5', talking: { d: 'M 18.8 12.5 Q 18.5 15 14.5 14.8' } },
  },
  timing: {
    band: { span: 0.5, ease: 'outBack' },
    boom: { delay: 0.2, span: 0.7, ease: 'outBack' },
  },
}));
