/** @mc-source  Segment: a seven-segment display whose segments fade on and off between digits. */
import { defineTextEffect, registerTextEffect, alignRight, chars } from '../text.js';

const NS = 'http://www.w3.org/2000/svg';
// Segment lines on a 12×20 cell: a b c d e f g (+ dot, colon top, colon bottom)
const SEG = {
  a: [2.6, 1.6, 9.4, 1.6],
  b: [10.4, 2.6, 10.4, 8.9],
  c: [10.4, 11.1, 10.4, 17.4],
  d: [2.6, 18.4, 9.4, 18.4],
  e: [1.6, 11.1, 1.6, 17.4],
  f: [1.6, 2.6, 1.6, 8.9],
  g: [2.6, 10, 9.4, 10],
};
const MAP = {
  0: 'abcdef', 1: 'bc', 2: 'abdeg', 3: 'abcdg', 4: 'bcfg', 5: 'acdfg', 6: 'acdefg', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg',
  '-': 'g', '−': 'g', ' ': '', _: 'd',
  A: 'abcefg', b: 'cdefg', C: 'adef', d: 'bcdeg', E: 'adefg', F: 'aefg', H: 'bcefg', L: 'def', o: 'cdeg', P: 'abefg', r: 'eg', U: 'bcdef',
};
const OFF = 0.09;
const lit = (ch) => (ch in MAP ? MAP[ch] : ch && ch.toUpperCase() in MAP ? MAP[ch.toUpperCase()] : null);

function digitSVG(ctx, ch) {
  const svg = ctx.doc.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 12 20');
  svg.setAttribute('class', 'd');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  const on = lit(ch) ?? '';
  const nodes = {};
  for (const [k, [x1, y1, x2, y2]] of Object.entries(SEG)) {
    const l = ctx.doc.createElementNS(NS, 'line');
    l.setAttribute('x1', x1); l.setAttribute('y1', y1); l.setAttribute('x2', x2); l.setAttribute('y2', y2);
    l.setAttribute('opacity', on.includes(k) ? 1 : OFF);
    svg.appendChild(l);
    nodes[k] = l;
  }
  return { svg, nodes };
}

export default registerTextEffect(defineTextEffect({
  name: 'segment',
  title: 'Seven segment',
  category: 'numbers',
  tier: 'paid',
  tags: ['seven segment', 'lcd', 'digital', 'clock', 'timer', 'display', 'retro'],
  duration: 420,
  stagger: 18,
  samples: ['12:45', '12:46', '09:30', '23:59'],
  css: `
.mc-tfx-segment .mc-tfx-vis{display:inline-flex;align-items:center;gap:.08em;height:1em;vertical-align:-.12em}
.mc-tfx-segment .d{width:.6em;height:1em;overflow:visible}
.mc-tfx-segment .colon{display:inline-flex;flex-direction:column;justify-content:center;gap:.28em;height:1em;padding:0 .02em}
.mc-tfx-segment .colon i,.mc-tfx-segment .dot{display:block;width:.12em;height:.12em;border-radius:50%;background:currentColor}
.mc-tfx-segment .dot{align-self:flex-end}
`,
  set(ctx, { from, to, animate }) {
    const [a, b] = alignRight(chars(from), chars(to));
    ctx.clear();
    b.forEach((ch, i) => {
      if (!ch) return;
      if (ch === ':') {
        const c = ctx.el('span', 'colon');
        c.appendChild(ctx.el('i'));
        c.appendChild(ctx.el('i'));
        ctx.vis.appendChild(c);
        if (animate && ctx.opts.blink) ctx.animate(c, [{ opacity: 1 }, { opacity: 0.25 }, { opacity: 1 }], { duration: ctx.duration() * 2, fill: 'none' });
        return;
      }
      if (ch === '.' || ch === ',') {
        ctx.vis.appendChild(ctx.el('span', 'dot'));
        return;
      }
      if (lit(ch) == null) {
        ctx.vis.appendChild(ctx.el('span', 'mc-tfx-ch', ch));
        return;
      }
      const { svg, nodes } = digitSVG(ctx, ch);
      ctx.vis.appendChild(svg);
      if (!animate || a[i] === ch) return;
      const was = lit(a[i]) ?? '';
      const now = lit(ch);
      Object.keys(SEG).forEach((k, j) => {
        const o0 = was.includes(k) ? 1 : OFF;
        const o1 = now.includes(k) ? 1 : OFF;
        if (o0 !== o1) ctx.animate(nodes[k], [{ opacity: o0 }, { opacity: o1 }], { duration: ctx.duration(), delay: j * ctx.stagger(), easing: 'ease-in-out' });
      });
    });
  },
}));
