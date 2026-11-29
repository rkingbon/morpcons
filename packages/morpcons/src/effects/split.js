/** @mc-source  Split: each character slides up out of a mask while the new one slides in below it. */
import { defineTextEffect, registerTextEffect, alignLeft, chars } from '../text.js';

export default registerTextEffect(defineTextEffect({
  name: 'split',
  title: 'Split reveal',
  category: 'text',
  tier: 'paid',
  tags: ['split', 'mask', 'slide', 'reveal', 'headline', 'per character'],
  duration: 650,
  stagger: 22,
  samples: ['Launch', 'Explore', 'Create', 'Discover'],
  css: `
.mc-tfx-split .m{display:inline-block;position:relative;overflow:hidden;vertical-align:bottom;line-height:1.2em;padding-bottom:.08em;margin-bottom:-.08em}
.mc-tfx-split .m>span{display:block;white-space:pre}
.mc-tfx-split .m>.o{position:absolute;left:0;top:0}
`,
  set(ctx, { from, to, animate }) {
    const [a, b] = alignLeft(chars(from), chars(to));
    ctx.clear();
    const d = ctx.duration();
    b.forEach((ch, i) => {
      if (!ch && !animate) return;
      const m = ctx.el('span', 'm');
      const next = ctx.el('span', null, ch);
      m.appendChild(next);
      ctx.vis.appendChild(m);
      if (!animate) return;
      const o = { duration: d, delay: i * ctx.stagger(), easing: 'cubic-bezier(.7,0,.2,1)' };
      if (a[i] && a[i] !== ' ') {
        const old = ctx.el('span', 'o', a[i]);
        m.appendChild(old);
        ctx.leave(old, [{ transform: 'translateY(0)' }, { transform: 'translateY(-110%)' }], o);
      }
      if (ch) ctx.animate(next, [{ transform: 'translateY(110%)' }, { transform: 'translateY(0)' }], o);
      // Positions past the end of the new text collapse once their old letter has left.
      if (!ch) ctx.leave(m, [{ opacity: 1 }, { opacity: 1 }], o);
    });
  },
}));
