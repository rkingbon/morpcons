/** @mc-source  Roll: odometer — each digit column rolls to its new digit. */
import { defineTextEffect, registerTextEffect, alignRight, chars, isDigit } from '../text.js';

const H = 1.2; // em per digit row

export default registerTextEffect(defineTextEffect({
  name: 'roll',
  title: 'Odometer roll',
  category: 'numbers',
  tier: 'free',
  tags: ['odometer', 'roll', 'counter', 'digits', 'number', 'price'],
  duration: 800,
  stagger: 45,
  samples: [1284, 1302, 987, 25031],
  css: `
.mc-tfx-roll .mc-tfx-vis{line-height:${H}em;height:${H}em;vertical-align:bottom}
.mc-tfx-roll .c{display:inline-block;height:${H}em;overflow:hidden;vertical-align:top}
.mc-tfx-roll .s{display:block}
.mc-tfx-roll .s>span{display:block;height:${H}em;text-align:center}
`,
  set(ctx, { from, to, animate }) {
    const [a, b] = alignRight(chars(from), chars(to));
    ctx.clear();
    const n = b.length;
    b.forEach((ch, i) => {
      if (!ch) return;
      const fromRight = n - 1 - i;
      if (!isDigit(ch)) {
        const s = ctx.el('span', 'mc-tfx-ch', ch);
        ctx.vis.appendChild(s);
        if (animate && a[i] !== ch) ctx.animate(s, [{ opacity: 0 }, { opacity: 1 }], { duration: ctx.duration() * 0.5 });
        return;
      }
      const col = ctx.el('span', 'c');
      const strip = ctx.el('span', 's');
      for (let d = 0; d <= 9; d++) strip.appendChild(ctx.el('span', null, String(d)));
      col.appendChild(strip);
      ctx.vis.appendChild(col);
      const target = `translateY(${-Number(ch) * H}em)`;
      strip.style.transform = target;
      if (!animate) return;
      const old = a[i];
      const opts = { duration: ctx.duration(), delay: fromRight * ctx.stagger(), easing: 'cubic-bezier(.2,.8,.2,1)' };
      if (isDigit(old)) {
        if (old !== ch) ctx.animate(strip, [{ transform: `translateY(${-Number(old) * H}em)` }, { transform: target }], opts);
      } else {
        // A new digit column (the number got longer): roll in from 0.
        ctx.animate(strip, [{ transform: 'translateY(0em)' }, { transform: target }], opts);
        ctx.animate(col, [{ opacity: 0 }, { opacity: 1 }], { duration: opts.duration * 0.4, delay: opts.delay });
      }
    });
  },
}));
