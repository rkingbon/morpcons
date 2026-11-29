<script setup>
import { ref } from 'vue';
import { MotiveScene } from 'motivegrids/vue';
import appointmentBooking from 'motivegrids/scenes/appointment-booking';
import pondHealth from 'motivegrids/scenes/pond-health';

const booking = ref(null);
const theme = ref('light');
const slots = ref(6);
const events = ref([]);
const log = (name) => (e) => (events.value = [`${name} #${e.iteration}`, ...events.value].slice(0, 4));
</script>

<template>
  <main style="max-width: 960px; margin: 0 auto; padding: 24px; font-family: system-ui; display: grid; gap: 24px">
    <h1>MotiveGrids · Vue</h1>

    <section>
      <MotiveScene
        ref="booking"
        :scene="appointmentBooking"
        :theme="theme"
        :data="{ clinician: 'Dr. Amara Okafor', specialty: 'Dermatology', slots }"
        :loop="false"
        @play="log('play')($event)"
        @complete="log('complete')($event)"
      />
      <div style="display: flex; gap: 8px; margin-top: 8px; flex-wrap: wrap">
        <button @click="booking.replay()">Replay</button>
        <button @click="slots = slots >= 8 ? 4 : slots + 1">Slots: {{ slots }}</button>
        <button @click="theme = theme === 'light' ? 'dark' : 'light'">Toggle theme</button>
        <span>{{ events.join(' · ') }}</span>
      </div>
    </section>

    <section>
      <MotiveScene :scene="pondHealth" :theme="theme" :colors="{ accent: '#0b7a75' }" :data="{ oxygen: 7.2 }" />
    </section>
  </main>
</template>
