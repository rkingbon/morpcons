/** @mc-source  Rotate: the word rolls up and out, the next rolls in, and the width eases to fit. */
import { defineTextEffect, registerTextEffect } from '../text.js';

export default registerTextEffect(defineTextEffect({
  name: 'rotate',
  title: 'Word rotator',
  category: 'text',
  tier: 'paid',
  tags: ['rotate', 'word', 'carousel', 'headline', 'rolling', 'cycle'],
  duration: 600,
  samples: ['designers', 'developers', 'founders', 'teams'],
  css: `
.mc-tfx-rotate .mc-tfx-vis{overflow:hidden;vertical-align:bottom;line-height:1.2em;padding-bottom:.08em;margin-bottom:-.08em}
.mc-tfx-rotate .w{display:inline-block;white-space:pre}
`,
  set(ctx, { from, to, animate }) {
    const v = ctx.vis;
    const before = animate ? v.offsetWidth : 0;
    ctx.clear();
    const next = ctx.el('span', 'w', to);
    v.appendChild(next);
    if (!animate) return;
    const d = ctx.duration();
    const ease = 'cubic-bezier(.7,0,.2,1)';
    const after = v.offsetWidth;
    if (before && after && before !== after) ctx.animate(v, [{ width: `${before}px` }, { width: `${after}px` }], { duration: d, easing: ease, fill: 'none' });
    ctx.ghost(from, [{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(-110%)', opacity: 0 }], { duration: d, easing: ease });
    ctx.animate(next, [{ transform: 'translateY(110%)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], { duration: d, easing: ease });
  },
}));
