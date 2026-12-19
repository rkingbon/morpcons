/** @mc-source  Kanban: idle ↔ moved — on the board, a card lifts out of the first column and drops into the second. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const X = [7.5, 12, 16.5];
const card = (col, y) => line(X[col], y, X[col], y + 2.5);

export default registerMorpCon(defineMorpCon({
  name: 'kanban',
  title: 'Kanban',
  category: 'layout',
  tier: 'paid',
  tags: ['kanban', 'board', 'columns', 'cards', 'trello', 'workflow'],
  states: ['idle', 'moved'],
  duration: 640,
  parts: {
    frame: { d: rect(3, 4, 18, 16, 2) },
    cards: { d: `${card(0, 7.5)} ${card(1, 7.5)} ${card(2, 7.5)} ${card(2, 13)}` },
    mover: { d: card(0, 13), moved: { d: card(1, 13) } },
  },
  timing: { mover: { span: 1, ease: 'inOut', hop: 1.5 } },
}));
