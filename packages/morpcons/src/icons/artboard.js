/** @mc-source  Artboard: empty ↔ framed — the frame-tool guides draw in to close a frame, and its name label slides in above. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'artboard',
  title: 'Artboard',
  category: 'creative',
  tier: 'paid',
  tags: ['artboard', 'frame', 'canvas', 'page'],
  states: ['empty', 'framed'],
  duration: 560,
  parts: {
    top: { d: line(2.5, 7, 21.5, 7), framed: { d: line(4, 8.5, 20, 8.5) } },
    bottom: { d: line(2.5, 17, 21.5, 17), framed: { d: line(4, 20, 20, 20) } },
    left: { d: line(7, 2.5, 7, 21.5), framed: { d: line(4, 8.5, 4, 20) } },
    right: { d: line(17, 2.5, 17, 21.5), framed: { d: line(20, 8.5, 20, 20) } },
    label: { d: line(4, 4.5, 10.5, 4.5), draw: 0, framed: { draw: 1 } },
  },
  transitions: {
    'empty>framed': {
      top: { span: 0.75, ease: 'inOut' },
      bottom: { delay: 0.05, span: 0.75, ease: 'inOut' },
      left: { delay: 0.1, span: 0.75, ease: 'inOut' },
      right: { delay: 0.15, span: 0.75, ease: 'inOut' },
      label: { delay: 0.6, span: 0.4, ease: 'out' },
    },
    'framed>empty': {
      label: { span: 0.35 },
      top: { delay: 0.2, span: 0.8, ease: 'outBack' },
      bottom: { delay: 0.2, span: 0.8, ease: 'outBack' },
      left: { delay: 0.2, span: 0.8, ease: 'outBack' },
      right: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
  },
}));
