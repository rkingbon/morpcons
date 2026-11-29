/**
 * Vue 3 wrapper for MotiveGrids. Requires Vue 3.3+.
 *
 *   <script setup>
 *   import { MotiveScene } from 'motivegrids/vue';
 *   import pondHealth from 'motivegrids/scenes/pond-health';
 *   </script>
 *   <template>
 *     <MotiveScene :scene="pondHealth" :data="{ oxygen: 6.2 }" @complete="done" />
 *   </template>
 */
import { defineComponent, h, onBeforeUnmount, onMounted, ref, toRaw, watch } from 'vue';
import { createScene } from './core.js';

const plain = (v) => (v == null ? v : JSON.parse(JSON.stringify(toRaw(v))));

export const MotiveScene = defineComponent({
  name: 'MotiveScene',
  props: {
    scene: { type: [Object, String], required: true },
    data: { type: Object, default: undefined },
    labels: { type: Object, default: undefined },
    theme: { type: String, default: 'light' },
    colors: { type: Object, default: undefined },
    size: { type: [Number, String], default: undefined },
    autoplay: { type: Boolean, default: true },
    loop: { type: Boolean, default: true },
    speed: { type: Number, default: 1 },
    reducedMotion: { type: String, default: 'static' },
    title: { type: String, default: undefined },
  },
  emits: ['ready', 'play', 'pause', 'complete', 'loop'],
  setup(props, { emit, expose }) {
    const host = ref(null);
    let ctrl = null;

    const mount = () => {
      ctrl = createScene(host.value, {
        scene: toRaw(props.scene),
        data: plain(props.data),
        labels: plain(props.labels),
        theme: props.theme,
        colors: plain(props.colors),
        size: props.size,
        autoplay: props.autoplay,
        loop: props.loop,
        speed: props.speed,
        reducedMotion: props.reducedMotion,
        title: props.title,
        onReady: (e) => emit('ready', e),
        onPlay: (e) => emit('play', e),
        onPause: (e) => emit('pause', e),
        onComplete: (e) => emit('complete', e),
        onLoop: (e) => emit('loop', e),
      });
    };

    onMounted(mount);
    onBeforeUnmount(() => ctrl?.destroy());

    watch(() => props.scene, () => {
      ctrl?.destroy();
      mount();
    });
    watch(() => [props.data, props.labels, props.title], () => {
      ctrl?.update({ data: plain(props.data), labels: plain(props.labels), title: props.title });
    }, { deep: true });
    watch(() => [props.theme, props.colors, props.size, props.loop, props.speed, props.reducedMotion], () => {
      ctrl?.update({
        theme: props.theme, colors: plain(props.colors), size: props.size,
        loop: props.loop, speed: props.speed, reducedMotion: props.reducedMotion,
      });
    }, { deep: true });

    expose({
      play: () => ctrl?.play(),
      pause: () => ctrl?.pause(),
      replay: () => ctrl?.replay(),
      seek: (ms) => ctrl?.seek(ms),
      showStatic: () => ctrl?.showStatic(),
      state: () => ctrl?.state ?? null,
    });

    return () => h('div', { ref: host });
  },
});

export default MotiveScene;
