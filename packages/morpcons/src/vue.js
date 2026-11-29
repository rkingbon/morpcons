/**
 * Vue 3 wrapper (Vue 3.3+).
 *
 *   <MorpCon name="copy" :state="copied ? 'done' : 'idle'" />
 */
import { defineComponent, h, onBeforeUnmount, onMounted, ref, toRaw, watch } from 'vue';
import { createMorpCon, toSVG } from './core.js';

export const MorpCon = defineComponent({
  name: 'MorpCon',
  props: {
    name: { type: String, default: undefined },
    icon: { type: Object, default: undefined },
    state: { type: String, default: undefined },
    trigger: { type: String, default: 'none' },
    size: { type: [Number, String], default: 24 },
    strokeWidth: { type: [Number, String], default: 2 },
    color: { type: String, default: undefined },
    duration: { type: Number, default: undefined },
    title: { type: String, default: undefined },
    reducedMotion: { type: String, default: 'instant' },
  },
  emits: ['change'],
  setup(props, { emit, expose }) {
    const host = ref(null);
    let ctrl = null;
    const target = () => toRaw(props.icon) ?? props.name;
    const initial = toSVG(target(), { state: props.state, size: props.size, strokeWidth: props.strokeWidth, color: props.color, title: props.title });
    const opts = () => ({
      trigger: props.trigger, size: Number(props.size), strokeWidth: Number(props.strokeWidth),
      color: props.color, duration: props.duration, title: props.title, reducedMotion: props.reducedMotion,
    });
    const mount = () => {
      ctrl = createMorpCon(host.value, { icon: target(), state: props.state, ...opts(), onChange: (e) => emit('change', e) });
    };
    onMounted(mount);
    onBeforeUnmount(() => ctrl?.destroy());
    watch(() => [props.icon, props.name], () => { ctrl?.destroy(); mount(); });
    watch(() => props.state, (s) => s != null && ctrl?.setState(s));
    watch(() => [props.trigger, props.size, props.strokeWidth, props.color, props.duration, props.title, props.reducedMotion], () => ctrl?.update(opts()));
    expose({ setState: (s, o) => ctrl?.setState(s, o), next: () => ctrl?.next(), state: () => ctrl?.state ?? null });
    return () => h('span', { ref: host, style: 'display:inline-flex;line-height:0', innerHTML: initial });
  },
});

export default MorpCon;
