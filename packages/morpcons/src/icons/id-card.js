/** @mc-source  ID card: idle → verified — the text lines fold into a check beside the portrait. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'id-card',
  title: 'ID Card',
  category: 'identity',
  tier: 'free',
  tags: ['id card', 'identity', 'license', 'kyc', 'badge', 'verification'],
  states: ['idle', 'verified'],
  revert: { verified: 1700 },
  duration: 520,
  parts: {
    card: { d: rect(2, 5, 20, 14, 2.5) },
    head: { d: circle(8, 10.5, 2) },
    shoulders: { d: arc(8, 16, 3, 180, 360) },
    l1: { d: poly([13.5, 10], [15.75, 10], [18, 10]), verified: { d: poly([13, 12.5], [15, 14.5], [18.5, 10]) } },
    l2: { d: line(13.5, 14, 16.5, 14), verified: { d: line(15, 14.5, 15, 14.5), opacity: 0 } },
  },
  transitions: {
    'idle>verified': { l2: { span: 0.45, ease: 'in' }, l1: { delay: 0.2, span: 0.8, ease: 'outBack' }, card: { delay: 0.55, span: 0.45, pop: 0.05 } },
    'verified>idle': { l1: { span: 0.7 }, l2: { delay: 0.35, span: 0.65, ease: 'out' } },
  },
}));
