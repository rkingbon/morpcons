/** @mc-source  Quiz: unanswered → correct | wrong — the question mark spins away on the card and a check or an X draws in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const gone = { draw: 0, rotate: 180, scale: 0.4 };

export default registerMorpCon(defineMorpCon({
  name: 'quiz',
  title: 'Quiz',
  category: 'learning',
  tier: 'free',
  tags: ['quiz', 'test', 'question', 'trivia', 'assessment'],
  states: ['unanswered', 'correct', 'wrong'],
  duration: 520,
  parts: {
    card: { d: rect(4, 3, 16, 18, 2.5) },
    hook: {
      d: 'M 9.5 9.5 A 2.6 2.6 0 1 1 13.2 11.9 C 12.4 12.4 12 13 12 14',
      origin: [12, 12],
      correct: gone,
      wrong: gone,
    },
    dot: { d: circle(12, 17, 0.9), fill: 1, origin: [12, 17], correct: { scale: 0 }, wrong: { scale: 0 } },
    check: { d: poly([8.2, 12.3], [11, 15.1], [16, 9.6]), draw: 0, correct: { draw: 1 } },
    x1: { d: line(9, 9, 15, 15), draw: 0, wrong: { draw: 1 } },
    x2: { d: line(15, 9, 9, 15), draw: 0, wrong: { draw: 1 } },
  },
  transitions: {
    'unanswered>correct': {
      hook: { span: 0.45, ease: 'in' },
      dot: { span: 0.3 },
      check: { delay: 0.35, span: 0.65, ease: 'out' },
      card: { delay: 0.4, span: 0.6, hop: 1.2 },
    },
    'unanswered>wrong': {
      hook: { span: 0.45, ease: 'in' },
      dot: { span: 0.3 },
      x1: { delay: 0.35, span: 0.35, ease: 'out' },
      x2: { delay: 0.55, span: 0.35, ease: 'out' },
      card: { delay: 0.3, span: 0.7, shake: 1.4 },
    },
    'correct>wrong': {
      check: { span: 0.4 },
      x1: { delay: 0.3, span: 0.35, ease: 'out' },
      x2: { delay: 0.5, span: 0.4, ease: 'out' },
      card: { delay: 0.3, span: 0.7, shake: 1.4 },
    },
    'wrong>correct': {
      x1: { span: 0.35 },
      x2: { span: 0.35 },
      check: { delay: 0.3, span: 0.7, ease: 'out' },
      card: { delay: 0.35, span: 0.65, hop: 1.2 },
    },
    'correct>unanswered': { check: { span: 0.4 }, hook: { delay: 0.3, span: 0.7, ease: 'out' }, dot: { delay: 0.55, span: 0.45, ease: 'outBack' } },
    'wrong>unanswered': { x1: { span: 0.4 }, x2: { span: 0.4 }, hook: { delay: 0.3, span: 0.7, ease: 'out' }, dot: { delay: 0.55, span: 0.45, ease: 'outBack' } },
  },
}));
