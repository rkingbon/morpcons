/** @mc-source  Link Preview: collapsed ↔ expanded — the link's underline unfolds upward into a card, an image block grows inside and the link text settles as its title. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'link-preview',
  title: 'Link Preview',
  category: 'text',
  tier: 'paid',
  tags: ['link preview', 'unfurl', 'embed', 'card', 'url', 'rich link'],
  states: ['collapsed', 'expanded'],
  duration: 640,
  parts: {
    card: { d: rect(3, 15, 13, 0, 0), expanded: { d: rect(3, 3, 18, 18, 2.5) } },
    title: { d: line(3, 11, 16, 11), expanded: { d: line(7, 17, 15, 17) } },
    img: { d: rect(7, 7, 10, 6, 1), origin: [12, 10], opacity: 0, scale: 0.2, expanded: { opacity: 1, scale: 1 } },
    ext: { d: 'M 18.5 9.5 L 21 7 M 18 7 H 21 V 10', opacity: 1, expanded: { opacity: 0, x: 2, y: -2 } },
  },
  transitions: {
    'collapsed>expanded': {
      ext: { span: 0.35 },
      card: { span: 0.65, ease: 'outBack' },
      title: { delay: 0.1, span: 0.65, ease: 'outBack' },
      img: { delay: 0.4, span: 0.6, ease: 'outBack' },
    },
    'expanded>collapsed': { img: { span: 0.4 }, card: { delay: 0.2, span: 0.6 }, title: { delay: 0.2, span: 0.6 }, ext: { delay: 0.6, span: 0.4 } },
  },
}));
