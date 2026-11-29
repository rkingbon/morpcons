/** @mc-source  Sort none → ascending → descending — the active arrow grows tall while the other shrinks and dims. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const upHead = (y) => poly([3.5, y + 3.5], [7, y], [10.5, y + 3.5]);
const downHead = (y) => poly([13.5, y - 3.5], [17, y], [20.5, y - 3.5]);
const dim = 0.35;

export default registerMorpCon(defineMorpCon({
  name: 'sort',
  title: 'Sort',
  category: 'navigation',
  tier: 'free',
  tags: ['sort', 'order', 'ascending', 'descending', 'asc', 'desc', 'arrows', 'table'],
  states: ['none', 'asc', 'desc'],
  duration: 440,
  parts: {
    upHead: { d: upHead(5.5), asc: { d: upHead(3) }, desc: { d: upHead(9), opacity: dim } },
    upShaft: { d: line(7, 5.5, 7, 18.5), asc: { d: line(7, 3, 7, 21) }, desc: { d: line(7, 9, 7, 15), opacity: dim } },
    downHead: { d: downHead(18.5), asc: { d: downHead(15), opacity: dim }, desc: { d: downHead(21) } },
    downShaft: { d: line(17, 5.5, 17, 18.5), asc: { d: line(17, 9, 17, 15), opacity: dim }, desc: { d: line(17, 3, 17, 21) } },
  },
  timing: {
    upHead: { ease: 'outBack' },
    upShaft: { ease: 'outBack' },
    downHead: { ease: 'outBack' },
    downShaft: { ease: 'outBack' },
  },
}));
