/** @mc-source  Wave: letters pop up one after another with a springy overshoot. */
import { defineTextEffect, registerTextEffect, chars } from '../text.js';

export default registerTextEffect(defineTextEffect({
  name: 'wave',
  title: 'Letter wave',
  category: 'text',
  tier: 'paid',
  tags: ['wave', 'bounce', 'letters', 'playful', 'spring', 'celebrate'],
  duration: 650,
  stagger: 28,
  samples: ['Hooray!', 'Level up', 'You did it', 'Nice work'],
  set(ctx, { from, to, animate }) {
    ctx.clear();
    const letters = chars(to).map((c) => {
      const s = ctx.el('span', 'mc-tfx-ch', c);
      ctx.vis.appendChild(s);
      return s;
    });
    if (!animate) return;
    const d = ctx.duration();
    ctx.ghost(from, [{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(-.3em)' }], { duration: d * 0.35, easing: 'ease-in' });
    letters.forEach((s, i) =>
      ctx.animate(s, [
        { opacity: 0, transform: 'translateY(.7em) scale(.6)' },
        { opacity: 1, transform: 'translateY(-.18em) scale(1.08)', offset: 0.55 },
        { transform: 'translateY(.04em) scale(.98)', offset: 0.8 },
        { opacity: 1, transform: 'translateY(0) scale(1)' },
      ], { duration: d, delay: d * 0.15 + i * ctx.stagger(), easing: 'ease-out' }),
    );
  },
}));
