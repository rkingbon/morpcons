/** @mc-source  Type Tool: idle ↔ active — the T steps aside and a text caret grows beside its stem and blinks. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'type-tool',
  title: 'Type Tool',
  category: 'type',
  tier: 'free',
  tags: ['type tool', 'text tool', 't', 'add text', 'typography', 'insert'],
  states: ['idle', 'active'],
  duration: 480,
  parts: {
    top: { d: poly([5, 7.5], [5, 4.5], [19, 4.5], [19, 7.5]), active: { d: poly([3, 7], [3, 4.5], [15, 4.5], [15, 7]) } },
    stem: { d: line(12, 4.5, 12, 19.5), active: { d: line(9, 4.5, 9, 19.5) } },
    foot: { d: line(9.5, 19.5, 14.5, 19.5), active: { d: line(7, 19.5, 11, 19.5) } },
    caret: { d: line(19.5, 14, 19.5, 14), opacity: 0, active: { d: line(19.5, 8.5, 19.5, 19.5), opacity: 1 } },
  },
  timing: {
    top: { span: 0.7 },
    stem: { span: 0.7 },
    foot: { span: 0.7 },
    caret: { delay: 0.35, span: 0.65, ease: 'outBack' },
  },
  transitions: {
    'active>idle': { caret: { span: 0.4 }, top: { delay: 0.2, span: 0.8 }, stem: { delay: 0.2, span: 0.8 }, foot: { delay: 0.2, span: 0.8 } },
  },
  loops: {
    active: (t) => ({ caret: { opacity: Math.floor(t / 530) % 2 ? 0.15 : 1 } }),
  },
}));
