/** @mc-source  Character Limit: under → near → over — the ring fills clockwise, closes at the limit and the caret turns into a warning. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

const R = 9;
const meter = arc(12, 12, R, -90, 269.9);
const out = { delay: 0.4, span: 0.6 };

export default registerMorpCon(defineMorpCon({
  name: 'char-limit',
  title: 'Character Limit',
  category: 'type',
  tier: 'paid',
  tags: ['character limit', 'count', 'max length', 'limit', 'tweet', 'input'],
  states: ['under', 'near', 'over'],
  duration: 520,
  parts: {
    track: { d: circle(12, 12, R), opacity: 0.25 },
    meter: { d: meter, draw: 0.3, near: { draw: 0.85 }, over: { draw: 1 } },
    stem: { d: line(12, 8, 12, 16), near: { d: line(12, 8, 12, 16) }, over: { d: line(12, 7, 12, 13) } },
    top: { d: line(10, 8, 14, 8), near: { d: line(10, 8, 14, 8) }, over: { d: line(12, 7, 12, 7), opacity: 0 } },
    bot: { d: line(10, 16, 14, 16), near: { d: line(10, 16, 14, 16) }, over: { d: line(12, 16.5, 12, 16.5), opacity: 0 } },
    dot: { d: line(12, 16.5, 12, 16.6), opacity: 0, near: { opacity: 0 }, over: { opacity: 1 } },
  },
  timing: {
    meter: { span: 0.8 },
  },
  transitions: {
    'under>near': { meter: { span: 1 } },
    'near>under': { meter: { span: 1 } },
    'near>over': { meter: { span: 0.6 }, stem: { delay: 0.3, span: 0.7 }, top: { span: 0.5 }, bot: { span: 0.5 }, dot: { delay: 0.5, span: 0.5, ease: 'outBack' }, track: { shake: 0.6 } },
    'under>over': { meter: { span: 0.8 }, stem: { delay: 0.3, span: 0.7 }, dot: { delay: 0.5, span: 0.5, ease: 'outBack' }, top: { span: 0.5 }, bot: { span: 0.5 } },
    'over>near': { meter: { span: 0.7 }, stem: { span: 0.7 }, dot: { span: 0.4 }, top: out, bot: out },
    'over>under': { meter: { span: 0.8 }, stem: { span: 0.7 }, dot: { span: 0.4 }, top: out, bot: out },
  },
}));
