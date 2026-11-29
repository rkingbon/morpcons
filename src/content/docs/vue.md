---
title: Vue
description: The MorpCon component for Vue 3.3+ and Nuxt.
group: Build with
order: 11
---

## Basic use

```vue
<script setup>
import { ref } from 'vue';
import { MorpCon } from 'morpcons/vue';
import 'morpcons/icons/play-pause';

const playing = ref(false);
</script>

<template>
  <button @click="playing = !playing" :aria-label="playing ? 'Pause' : 'Play'">
    <MorpCon name="play-pause" :state="playing ? 'pause' : 'play'" />
  </button>
</template>
```

## Events and template refs

```vue
<MorpCon ref="sync" name="refresh" @change="(e) => console.log(e.from, e.to)" />
```

The component exposes `setState(state)`, `next()` and `state()` through a template ref.

## Nuxt

The first render is static SVG, so the component is safe in server-rendered pages. The animation starts after hydration.

## Props

Same as React: `name`, `icon`, `state`, `trigger`, `size`, `strokeWidth` (`stroke-width` in templates), `color`, `duration`, `title` and `reducedMotion`. State changes emit `change` with `{ icon, from, to }`.
