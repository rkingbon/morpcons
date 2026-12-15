/** @mc-source  Week View: week ↔ day — the narrow day columns slide apart and merge into one wide day column where hour slots appear. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const XS = [6.6, 10.2, 13.8, 17.4];
const EDGE = [3, 3, 21, 21];
const cols = {};
const colT = {};
XS.forEach((x, i) => {
  cols[`v${i}`] = { d: line(x, 9, x, 21), day: { d: line(EDGE[i], 9, EDGE[i], 21), opacity: 0 } };
  colT[`v${i}`] = { delay: Math.abs(1.5 - i) < 1 ? 0.08 : 0, span: 0.6, ease: 'inOut' };
});

export default registerMorpCon(defineMorpCon({
  name: 'week-view',
  title: 'Week View',
  category: 'time',
  tier: 'free',
  tags: ['week', 'calendar', 'view', 'schedule', 'planner'],
  states: ['week', 'day'],
  duration: 600,
  parts: {
    frame: { d: rect(3, 4, 18, 17, 2.5) },
    header: { d: line(3, 9, 21, 9) },
    ...cols,
    e1: { d: line(7, 13, 7, 13), opacity: 0, day: { d: line(7, 13, 17, 13), opacity: 1 } },
    e2: { d: line(7, 17, 7, 17), opacity: 0, day: { d: line(7, 17, 13, 17), opacity: 1 } },
  },
  timing: {
    ...colT,
    e1: { delay: 0.45, span: 0.55, ease: 'out' },
    e2: { delay: 0.55, span: 0.45, ease: 'out' },
  },
  transitions: {
    'day>week': { e1: { delay: 0, span: 0.35 }, e2: { delay: 0, span: 0.35 }, v0: { delay: 0.3, span: 0.7, ease: 'outBack' }, v1: { delay: 0.35, span: 0.65, ease: 'outBack' }, v2: { delay: 0.35, span: 0.65, ease: 'outBack' }, v3: { delay: 0.3, span: 0.7, ease: 'outBack' } },
  },
}));
