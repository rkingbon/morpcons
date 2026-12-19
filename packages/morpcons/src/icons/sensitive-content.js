/** @mc-source  Sensitive Content: hidden ↔ revealed — the frosted cover with its eye-slash lifts off the frame, revealing the picture. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const lift = { revealed: { y: -5, opacity: 0 } };
const show = { opacity: 0, revealed: { opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'sensitive-content',
  title: 'Sensitive Content',
  category: 'privacy',
  tier: 'paid',
  tags: ['sensitive content', 'nsfw', 'content warning', 'blur media', 'spoiler', 'mature'],
  states: ['hidden', 'revealed'],
  duration: 700,
  parts: {
    frame: { d: rect(2, 4, 20, 16, 2) },
    cover: { d: rect(2, 4, 20, 16, 2), fill: 0.18, ...lift },
    hill: { d: poly([2, 17], [8, 11], [13, 16], [16, 13], [22, 18]), ...show, draw: 0, revealed: { opacity: 1, draw: 1 } },
    sun: { d: circle(16, 8.5, 1.5), origin: [16, 8.5], ...show, scale: 0.3, revealed: { opacity: 1, scale: 1 } },
    eye: { d: 'M 6.5 12 Q 12 6 17.5 12 Q 12 18 6.5 12 Z', ...lift },
    pupil: { d: circle(12, 12, 1.5), ...lift },
    slash: { d: line(7.5, 16.5, 16.5, 7.5), ...lift },
  },
  transitions: {
    'hidden>revealed': {
      cover: { span: 0.55, ease: 'in' },
      eye: { span: 0.5, ease: 'in' },
      pupil: { span: 0.5, ease: 'in' },
      slash: { span: 0.45, ease: 'in' },
      hill: { delay: 0.35, span: 0.65, ease: 'out' },
      sun: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
    'revealed>hidden': {
      hill: { span: 0.4 },
      sun: { span: 0.4 },
      cover: { delay: 0.3, span: 0.6, ease: 'out' },
      eye: { delay: 0.3, span: 0.6, ease: 'out' },
      pupil: { delay: 0.3, span: 0.6, ease: 'out' },
      slash: { delay: 0.4, span: 0.6, ease: 'out' },
    },
  },
}));
