---
title: Vue
description: The <MotiveScene> component for Vue 3.3+.
group: Use
order: 12
---

`motivegrids/vue` exports a `MotiveScene` component built on `createScene()`. It renders a `<div>` and mounts the scene in `onMounted`, so it works with SSR (Nuxt, Astro islands).

```vue
<script setup>
import { ref } from 'vue';
import { MotiveScene } from 'motivegrids/vue';
import appointmentBooking from 'motivegrids/scenes/appointment-booking';

const scene = ref(null);
const data = ref({ clinician: 'Dr. Amara Okafor', specialty: 'Dermatology', slots: 6 });
</script>

<template>
  <MotiveScene
    ref="scene"
    :scene="appointmentBooking"
    theme="auto"
    :data="data"
    :loop="false"
    @complete="(e) => console.log('booked', e)"
  />
  <button @click="scene.replay()">Replay</button>
</template>
```

## Props

| Prop | Type | Default |
| --- | --- | --- |
| `scene` | scene definition \| registered id | required |
| `data` | object | field defaults |
| `labels` | object | scene defaults |
| `theme` | `'light' \| 'dark' \| 'auto'` | `'light'` |
| `colors` | object | — |
| `size` | number \| string | `'100%'` |
| `autoplay` | boolean | `true` |
| `loop` | boolean | `true` |
| `speed` | number | `1` |
| `reducedMotion` | `'static' \| 'ignore'` | `'static'` |
| `title` | string | scene title |

## Events

`ready`, `play`, `pause`, `complete`, `loop`. Each passes `{ scene, time, iteration }`.

## Exposed methods

Through a template ref: `play()`, `pause()`, `replay()`, `seek(ms)`, `showStatic()` and `state()`.

Deep changes to `data`, `labels` and `colors` are watched and applied in place.

## Nuxt

Use the component inside `<ClientOnly>` if you want to skip the empty server-rendered `div`. Otherwise it works as is.

## Live check

The preview below is rendered on this page by the `motivegrids/vue` wrapper, as a Vue island.
