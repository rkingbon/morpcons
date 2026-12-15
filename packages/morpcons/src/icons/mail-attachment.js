/** @mc-source  Email Attachment: idle ↔ attached — a paperclip slides down and clips onto the envelope's top edge. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

const CLIP = 'M 15.5 7.5 L 15.5 3.5 A 1.5 1.5 0 0 1 18.5 3.5 L 18.5 8 A 2.5 2.5 0 0 1 13.5 8 L 13.5 4.5';
const slide = { opacity: 0, y: -5, attached: { opacity: 1, y: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'mail-attachment',
  title: 'Email Attachment',
  category: 'inbox',
  tier: 'free',
  tags: ['attachment', 'email attachment', 'paperclip', 'file', 'attach', 'mail'],
  states: ['idle', 'attached'],
  duration: 560,
  parts: {
    m: { role: 'mask', d: CLIP, maskWidth: 2.6, ...slide },
    body: { d: rect(2, 6, 20, 14, 2), mask: 'm', attached: { y: 0.6 } },
    flap: { d: poly([2, 9], [12, 14.5], [22, 9]), mask: 'm', attached: { y: 0.6 } },
    clip: { d: CLIP, ...slide },
  },
  transitions: {
    'idle>attached': {
      m: { span: 0.6, ease: 'out' },
      clip: { span: 0.6, ease: 'out' },
      body: { delay: 0.55, span: 0.45, ease: 'outBack' },
      flap: { delay: 0.55, span: 0.45, ease: 'outBack' },
    },
  },
}));
