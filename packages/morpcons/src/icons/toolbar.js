/** @mc-source  Toolbar: collapsed ↔ expanded — the bar of three tools lifts and its overflow dots open a dropdown holding two more tool slots. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const tool = (cx, cy) => rect(cx - 1, cy - 1, 2, 2, 0.4);
const tools = (cy) => [6.25, 10.75, 15.25].map((x) => tool(x, cy)).join(' ');
const dots = (cy) => [-2.4, 0, 2.4].map((o) => circle(18.75, cy + o, 0.01)).join(' ');

export default registerMorpCon(defineMorpCon({
  name: 'toolbar',
  title: 'Toolbar',
  category: 'layout',
  tier: 'paid',
  tags: ['toolbar', 'actions', 'controls', 'bar', 'tools', 'overflow'],
  states: ['collapsed', 'expanded'],
  duration: 560,
  parts: {
    bar: { d: rect(3, 7, 18, 10, 2.5), expanded: { d: rect(3, 3, 18, 10, 2.5) } },
    tools: { d: tools(12), fill: 1, expanded: { d: tools(8) } },
    dots: { d: dots(12), expanded: { d: dots(8) } },
    menu: { d: rect(11, 12, 10, 4, 2), opacity: 0, expanded: { d: rect(11, 14, 10, 7, 2), opacity: 1 } },
    more: { d: `${tool(13.75, 14)} ${tool(18.25, 14)}`, fill: 1, opacity: 0, expanded: { d: `${tool(13.75, 17.5)} ${tool(18.25, 17.5)}`, opacity: 1 } },
  },
  transitions: {
    'collapsed>expanded': {
      bar: { span: 0.55 }, tools: { span: 0.55 }, dots: { span: 0.55 },
      menu: { delay: 0.35, span: 0.65, ease: 'outBack' },
      more: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
    'expanded>collapsed': {
      more: { span: 0.35 }, menu: { span: 0.45 },
      bar: { delay: 0.3, span: 0.7 }, tools: { delay: 0.3, span: 0.7 }, dots: { delay: 0.3, span: 0.7 },
    },
  },
}));
