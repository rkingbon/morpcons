/** @mc-source  Flip: split-flap tiles — changed characters flip over to the new one. */
import { defineTextEffect, registerTextEffect, alignRight, chars } from '../text.js';

export default registerTextEffect(defineTextEffect({
  name: 'flip',
  title: 'Split flap',
  category: 'numbers',
  tier: 'paid',
  tags: ['flip', 'split flap', 'departure board', 'clock', 'countdown', 'tiles'],
  duration: 600,
  stagger: 60,
  samples: [1284, 1302, 987, 2503],
  css: `
.mc-tfx-flip .mc-tfx-vis{perspective:600px}
.mc-tfx-flip .t{display:inline-block;position:relative;min-width:.66em;margin:0 .05em;padding:.06em .08em;text-align:center;border-radius:.14em;background:color-mix(in srgb,currentColor 10%,transparent);box-shadow:inset 0 -.04em 0 color-mix(in srgb,currentColor 14%,transparent);transform-style:preserve-3d}
.mc-tfx-flip .t.sp{background:none;box-shadow:none;min-width:.3em}
.mc-tfx-flip .t::after{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:color-mix(in srgb,currentColor 12%,transparent)}
.mc-tfx-flip .t.sp::after{display:none}
.mc-tfx-flip .t>span{display:block;backface-visibility:hidden}
.mc-tfx-flip .t>.o{position:absolute;left:0;right:0;top:.06em}
`,
  set(ctx, { from, to, animate }) {
    const [a, b] = alignRight(chars(from), chars(to));
    ctx.clear();
    const d = ctx.duration();
    let k = 0;
    b.forEach((ch, i) => {
      if (!ch) return;
      const tile = ctx.el('span', ch === ' ' ? 't sp' : 't');
      const next = ctx.el('span', null, ch);
      tile.appendChild(next);
      ctx.vis.appendChild(tile);
      if (!animate || a[i] === ch) return;
      const delay = k++ * ctx.stagger();
      if (a[i]) {
        const old = ctx.el('span', 'o', a[i]);
        tile.appendChild(old);
        ctx.leave(old, [{ transform: 'rotateX(0deg)', opacity: 1 }, { transform: 'rotateX(-90deg)', opacity: 0.4 }], { duration: d / 2, delay, easing: 'cubic-bezier(.5,0,.9,.6)' });
      }
      ctx.animate(next, [{ transform: 'rotateX(90deg)', opacity: 0.4 }, { transform: 'rotateX(0deg)', opacity: 1 }], { duration: d / 2, delay: delay + d / 2, easing: 'cubic-bezier(.2,.9,.3,1.3)' });
    });
  },
}));
