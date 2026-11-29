<script setup>
import { ref } from 'vue';
import { MotiveScene } from 'motivegrids/vue';
import appointmentBooking from 'motivegrids/scenes/appointment-booking';

// Live check: rendered by the motivegrids/vue wrapper.
const scene = ref(null);
const slots = ref(6);
const done = ref(0);
</script>

<template>
  <div class="fw-demo">
    <MotiveScene ref="scene" :scene="appointmentBooking" theme="auto" :data="{ slots, clinician: 'Dr. Amara Okafor' }" :loop="false" @complete="done++" />
    <div class="fw-row">
      <span class="badge">Vue wrapper</span>
      <button class="btn btn-sm" type="button" @click="slots = slots >= 8 ? 4 : slots + 1">Slots: {{ slots }}</button>
      <button class="btn btn-sm" type="button" @click="scene?.replay()">Replay</button>
      <span class="hint" aria-live="polite">@complete fired {{ done }}×</span>
    </div>
  </div>
</template>
