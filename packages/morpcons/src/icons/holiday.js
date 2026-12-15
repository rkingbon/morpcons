/** @mc-source  Holiday: workday ↔ holiday — a star badge bursts onto the calendar day while the day dots fly out as confetti. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar, polygon, rect } from '../shapes.js';

const S = [12, 15.4];
const STAR = polygon(...Array.from({ length: 10 }, (_, i) => polar(S[0], S[1], i % 2 ? 1.6 : 3.7, -90 + i * 36)));
const mid = { origin: S, holiday: { opacity: 0, scale: 0.4 } };

export default registerMorpCon(defineMorpCon({
  name: 'holiday',
  title: 'Holiday',
  category: 'time',
  tier: 'paid',
  tags: ['holiday', 'day off', 'public holiday', 'celebration', 'leave'],
  states: ['workday', 'holiday'],
  duration: 620,
  parts: {
    page: { d: rect(3, 4.5, 18, 16.5, 2.5) },
    header: { d: line(3, 9.5, 21, 9.5) },
    ringL: { d: line(8, 2.5, 8, 6.5) },
    ringR: { d: line(16, 2.5, 16, 6.5) },
    c1: { d: circle(7.5, 13, 0.2), holiday: { x: -1.2, y: -0.6 } },
    c2: { d: circle(16.5, 13, 0.2), holiday: { x: 1.2, y: -0.6 } },
    c3: { d: circle(7.5, 17.8, 0.2), holiday: { x: -1.2, y: 0.6 } },
    c4: { d: circle(16.5, 17.8, 0.2), holiday: { x: 1.2, y: 0.6 } },
    m1: { d: circle(12, 13, 0.2), ...mid },
    m2: { d: circle(12, 17.8, 0.2), ...mid },
    star: { d: STAR, origin: S, opacity: 0, scale: 0.2, rotate: -72, holiday: { opacity: 1, scale: 1, rotate: 0 } },
  },
  timing: {
    m1: { span: 0.3 },
    m2: { span: 0.3 },
    star: { delay: 0.1, span: 0.8, ease: 'outBack' },
    c1: { delay: 0.15, span: 0.85, ease: 'outBack' },
    c2: { delay: 0.2, span: 0.8, ease: 'outBack' },
    c3: { delay: 0.2, span: 0.8, ease: 'outBack' },
    c4: { delay: 0.15, span: 0.85, ease: 'outBack' },
  },
  transitions: {
    'holiday>workday': { star: { delay: 0, span: 0.5, ease: 'in' }, m1: { delay: 0.4, span: 0.6 }, m2: { delay: 0.4, span: 0.6 }, c1: { delay: 0, span: 0.6 }, c2: { delay: 0, span: 0.6 }, c3: { delay: 0, span: 0.6 }, c4: { delay: 0, span: 0.6 } },
  },
}));
