/** @mc-source  Forecast: actual ↔ forecast — the history line pulls back to make room, a shaded range cone fans open past it and a dashed projection runs through. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, polygon } from '../shapes.js';

// Apex of the cone = last point of the history, in each state.
const A0 = [17, 9]; // actual: history runs most of the way across
const A1 = [12.5, 11.5]; // forecast: history pulled back
const U = [20, 4.5];
const L = [20, 18];
const M = [20, 10.5];
const toward = (p, t) => [A1[0] + (p[0] - A1[0]) * t, A1[1] + (p[1] - A1[1]) * t];

const dash1 = [toward(M, 0.5), toward(M, 0.64)];
const dash2 = [toward(M, 0.82), toward(M, 0.96)];

export default registerMorpCon(defineMorpCon({
  name: 'chart-forecast',
  title: 'Forecast',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['forecast', 'prediction', 'projection', 'future', 'estimate'],
  states: ['actual', 'forecast'],
  duration: 620,
  parts: {
    axis: { d: 'M 3 3 L 3 19 A 2 2 0 0 0 5 21 L 21 21' },
    history: {
      d: poly([6.5, 17], [10, 12.5], [13, 14.5], A0),
      forecast: { d: poly([6.5, 17], [8.5, 14], [10.5, 15], A1) },
    },
    cone: { d: polygon(A0, A0, A0), opacity: 0, forecast: { d: polygon(A1, U, L), opacity: 1, fill: 0.15 } },
    dash1: { d: line(...A0, ...A0), opacity: 0, forecast: { d: line(...dash1[0], ...dash1[1]), opacity: 1 } },
    dash2: { d: line(...A0, ...A0), opacity: 0, forecast: { d: line(...dash2[0], ...dash2[1]), opacity: 1 } },
  },
  transitions: {
    'actual>forecast': {
      history: { span: 0.6, ease: 'inOut' },
      cone: { delay: 0.15, span: 0.7, ease: 'outBack' },
      dash1: { delay: 0.4, span: 0.55, ease: 'out' },
      dash2: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'forecast>actual': {
      dash2: { span: 0.45 }, dash1: { span: 0.5 },
      cone: { delay: 0.1, span: 0.6 },
      history: { delay: 0.3, span: 0.7, ease: 'inOut' },
    },
  },
}));
