<script setup>
import { ref } from 'vue';
import { MorpCon } from 'morpcons/vue';
import 'morpcons/icons/play-pause';
import 'morpcons/icons/radio';

// Live check: rendered by the morpcons/vue wrapper (controlled state).
const playing = ref(false);
const muted = ref(false);
</script>

<template>
  <div class="fw-demo">
    <button class="btn" type="button" :aria-label="playing ? 'Pause' : 'Play'" @click="playing = !playing">
      <MorpCon name="play-pause" :state="playing ? 'pause' : 'play'" :size="20" /> {{ playing ? 'Pause' : 'Play' }}
    </button>
    <button class="btn" type="button" :aria-pressed="muted" @click="muted = !muted">
      <MorpCon name="radio" :state="muted ? 'off' : 'on'" :size="20" /> {{ muted ? 'Unmute' : 'Mute' }}
    </button>
    <span class="badge">Vue wrapper</span>
  </div>
</template>
