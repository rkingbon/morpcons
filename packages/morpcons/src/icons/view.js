/** @mc-source  Grid ↔ List — tiles slide into rows: left tiles become bullets, right tiles stretch into lines. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'view',
  title: 'Grid / List',
  category: 'navigation',
  tier: 'free',
  tags: ['view', 'grid', 'list', 'layout', 'tiles', 'rows', 'gallery', 'display'],
  states: ['grid', 'list'],
  duration: 520,
  parts: {
    tl: { d: rect(3, 3, 7.5, 7.5, 1.5), list: { d: rect(3, 3, 4, 4, 1) } },
    bl: { d: rect(3, 13.5, 7.5, 7.5, 1.5), list: { d: rect(3, 17, 4, 4, 1) } },
    tr: { d: rect(13.5, 3, 7.5, 7.5, 1.5), list: { d: rect(11, 5, 10, 0, 0) } },
    br: { d: rect(13.5, 13.5, 7.5, 7.5, 1.5), list: { d: rect(11, 19, 10, 0, 0) } },
    ml: { d: rect(3, 10, 4, 4, 1), origin: [5, 12], scale: 0, opacity: 0, list: { scale: 1, opacity: 1 } },
    mr: { d: rect(11, 12, 10, 0, 0), draw: 0, list: { draw: 1 } },
  },
  timing: {
    tl: { ease: 'outBack', span: 0.8 },
    tr: { ease: 'outBack', span: 0.8 },
    bl: { delay: 0.08, span: 0.8, ease: 'outBack' },
    br: { delay: 0.08, span: 0.8, ease: 'outBack' },
  },
  transitions: {
    'grid>list': { ml: { delay: 0.35, span: 0.65, ease: 'outBack' }, mr: { delay: 0.45, span: 0.55, ease: 'out' } },
    'list>grid': { ml: { span: 0.35 }, mr: { span: 0.35 }, tl: { delay: 0.15, span: 0.85, ease: 'outBack' }, tr: { delay: 0.15, span: 0.85, ease: 'outBack' }, bl: { delay: 0.2, span: 0.8, ease: 'outBack' }, br: { delay: 0.2, span: 0.8, ease: 'outBack' } },
  },
}));
