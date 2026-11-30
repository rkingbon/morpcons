---
title: Unique icons
description: 88 icons that transform into a different object — egg to chick, seed to tree, envelope to paper plane.
group: Packs
order: 59
---

Regular MorpCons change **state**: copy becomes done, menu becomes close. Unique icons change **identity**: the outline of one object reshapes into another, telling a tiny story. Browse them all in the [unique icons library](/library/unique).

Use them where a moment deserves a little delight: a success screen, an empty state, onboarding, a launch, a reward.

| Category | A few examples |
| --- | --- |
| Nature | egg → chick, seed → sprout → tree, caterpillar → butterfly |
| Weather | rain → rainbow, ice → water drop, night → dawn → day |
| Communication | envelope → paper plane, speech bubble → idea, page → crumpled ball |
| Work | lightbulb → rocket, hourglass → check, checklist → trophy |
| Commerce | coin → piggy bank, gift → opened, rock → diamond |
| Tech | battery → charging → full, `</>` → rocket, bug → fixed |
| Lifestyle | die rolls, kernel → popcorn, cake candles blown out |
| Travel | suitcase → plane, rocket → moon landing, key → house |

## Use one

Unique icons work exactly like icons, with the same components, props and states. Import them from `morpcons/unique`:

### React

```jsx
import { MorpCon } from 'morpcons/react';
import 'morpcons/unique/egg-chick';

<MorpCon name="egg-chick" state={hatched ? 'chick' : 'egg'} />
```

### Vue

```vue
<script setup>
import { MorpCon } from 'morpcons/vue';
import 'morpcons/unique/envelope-plane';
</script>

<template>
  <MorpCon name="envelope-plane" :state="sent ? 'plane' : 'envelope'" />
</template>
```

### Web component

```html
<script type="module">
  import 'morpcons';
  import 'morpcons/unique/seed-tree';
</script>

<morp-con name="seed-tree" state="seed" trigger="click"></morp-con>
```

Many unique icons have three or more states (seed → sprout → tree, ice → melting → drop). Set any state directly; the icon morphs straight there. With `trigger="click"` each click moves to the next state.

## Size and timing

Transformations are a little longer than regular morphs (about 500–800 ms), because a whole shape changes. They read best at 32px and up; every state also stays recognizable at 20px. Use `duration` to speed one up:

```jsx
<MorpCon name="coin-piggy" state={saved ? 'saved' : 'coin'} duration={450} />
```

## Installing as source

Unique icons keep their plain names in the [CLI](/docs/cli) and the [shadcn registry](/docs/shadcn):

```bash
npx morpcons add egg-chick rain-rainbow
```

Ten unique icons are free. The rest are part of the Pro license, with the regular icons, loaders and text effects.
