/** @mc-source  Typewriter: deletes back to the shared start, then types the new text, with a caret. */
import { defineTextEffect, registerTextEffect, chars } from '../text.js';

export default registerTextEffect(defineTextEffect({
  name: 'typewriter',
  title: 'Typewriter',
  category: 'text',
  tier: 'paid',
  tags: ['typewriter', 'typing', 'caret', 'cursor', 'terminal', 'hero'],
  duration: 700,
  samples: ['Build faster.', 'Build better.', 'Ship today.', 'Ship with joy.'],
  css: `
.mc-tfx-typewriter .k{display:inline-block;width:.07em;height:1.05em;margin-left:.05em;background:currentColor;vertical-align:-.15em;animation:mc-tfx-blink 1.05s steps(1) infinite}
@keyframes mc-tfx-blink{50%{opacity:0}}
@media (prefers-reduced-motion:reduce){.mc-tfx-typewriter .k{animation:none}}
`,
  set(ctx, { from, to, animate }) {
    ctx.clear();
    const text = ctx.el('span', null, to);
    const caret = ctx.el('span', 'k');
    ctx.vis.appendChild(text);
    if (ctx.opts.caret !== false) ctx.vis.appendChild(caret);
    if (!animate) return;
    const a = chars(from);
    const b = chars(to);
    let keep = 0;
    while (keep < a.length && keep < b.length && a[keep] === b[keep]) keep++;
    // Speeds scale with `duration` (default ≈ 28ms per deleted char, 55ms per typed char).
    const scale = ctx.duration() / 700;
    const del = 28 * scale;
    const typ = 55 * scale;
    const tDel = (a.length - keep) * del;
    const tTotal = tDel + (b.length - keep) * typ;
    text.textContent = from;
    ctx.loop((t) => {
      let shown;
      if (t < tDel) shown = a.slice(0, a.length - Math.floor(t / del));
      else shown = b.slice(0, Math.min(b.length, keep + Math.floor((t - tDel) / typ) + (t >= tTotal ? b.length : 0)));
      text.textContent = t >= tTotal ? to : shown.join('');
      return t < tTotal;
    });
  },
}));
