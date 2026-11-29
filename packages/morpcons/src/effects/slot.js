/** @mc-source  Slot: changed digits spin like a slot machine and land left to right. */
import { defineTextEffect, registerTextEffect, alignRight, chars, isDigit } from '../text.js';

const H = 1.2;

export default registerTextEffect(defineTextEffect({
  name: 'slot',
  title: 'Slot machine',
  category: 'numbers',
  tier: 'paid',
  tags: ['slot machine', 'spin', 'jackpot', 'random', 'digits', 'reveal'],
  duration: 1100,
  stagger: 120,
  samples: [7777, 1402, 3958, 8016],
  css: `
.mc-tfx-slot .mc-tfx-vis{line-height:${H}em;height:${H}em;vertical-align:bottom}
.mc-tfx-slot .c{display:inline-block;height:${H}em;overflow:hidden;vertical-align:top}
.mc-tfx-slot .s{display:block}
.mc-tfx-slot .s>span{display:block;height:${H}em;text-align:center}
`,
  set(ctx, { from, to, animate }) {
    const [a, b] = alignRight(chars(from), chars(to));
    ctx.clear();
    let k = 0;
    b.forEach((ch, i) => {
      if (!ch) return;
      if (!animate || !isDigit(ch) || a[i] === ch) {
        ctx.vis.appendChild(ctx.el('span', 'mc-tfx-ch', ch));
        return;
      }
      const col = ctx.el('span', 'c');
      const strip = ctx.el('span', 's');
      const spins = 8 + k * 3;
      const seq = [isDigit(a[i]) ? a[i] : ' '];
      for (let s = 0; s < spins; s++) seq.push(String(Math.floor(Math.random() * 10)));
      seq.push(ch);
      for (const c of seq) strip.appendChild(ctx.el('span', null, c));
      col.appendChild(strip);
      ctx.vis.appendChild(col);
      const end = `translateY(${-(seq.length - 1) * H}em)`;
      strip.style.transform = end;
      ctx.animate(strip, [{ transform: 'translateY(0em)', filter: 'blur(0)' }, { filter: 'blur(.04em)', offset: 0.3 }, { transform: end, filter: 'blur(0)' }], {
        duration: ctx.duration() + k * ctx.stagger(),
        easing: 'cubic-bezier(.15,.7,.2,1)',
      });
      k++;
    });
  },
}));
