/** @mc-source  Ticker: changed characters slide up (value rose) or down (fell) with a color flash. */
import { defineTextEffect, registerTextEffect, alignRight, chars } from '../text.js';

export default registerTextEffect(defineTextEffect({
  name: 'ticker',
  title: 'Stock ticker',
  category: 'numbers',
  tier: 'paid',
  tags: ['ticker', 'stock', 'price', 'change', 'up', 'down', 'trading'],
  duration: 500,
  stagger: 35,
  samples: [184.32, 186.05, 183.9, 185.27],
  css: `
.mc-tfx-ticker .c{display:inline-block;position:relative;overflow:hidden;vertical-align:bottom;line-height:1.2em;height:1.2em}
.mc-tfx-ticker .c>span{display:block}
.mc-tfx-ticker .c>.o{position:absolute;left:0;top:0}
`,
  set(ctx, { from, to, fromValue, toValue, animate }) {
    const [a, b] = alignRight(chars(from), chars(to));
    ctx.clear();
    const up = typeof toValue === 'number' && typeof fromValue === 'number' ? toValue >= fromValue : to >= from;
    const dir = up ? 1 : -1;
    let k = 0;
    b.forEach((ch, i) => {
      if (!ch) return;
      const c = ctx.el('span', 'c');
      const next = ctx.el('span', null, ch);
      c.appendChild(next);
      ctx.vis.appendChild(c);
      if (!animate || a[i] === ch) return;
      const o = { duration: ctx.duration(), delay: k++ * ctx.stagger(), easing: 'cubic-bezier(.2,.8,.2,1)' };
      if (a[i]) {
        const old = ctx.el('span', 'o', a[i]);
        c.appendChild(old);
        ctx.leave(old, [{ transform: 'translateY(0)', opacity: 1 }, { transform: `translateY(${-100 * dir}%)`, opacity: 0 }], o);
      }
      ctx.animate(next, [{ transform: `translateY(${100 * dir}%)`, opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], o);
    });
    if (animate && ctx.opts.flash !== false) {
      const base = ctx.color();
      if (base) {
        const tint = up ? (ctx.opts.upColor || '#16a34a') : (ctx.opts.downColor || '#dc2626');
        ctx.animate(ctx.vis, [{ color: tint }, { color: tint, offset: 0.5 }, { color: base }], { duration: ctx.duration() * 3, fill: 'none' });
      }
    }
  },
}));
