/**
 * Vue 3 wrapper (Vue 3.3+).
 *
 *   <MorpCon name="copy" :state="copied ? 'done' : 'idle'" />
 */
import { defineComponent, h, onBeforeUnmount, onMounted, ref, toRaw, watch } from 'vue';
import { createMorpCon, toSVG } from './core.js';
import { createLoader, loaderSVG } from './loader.js';
import { createTextEffect, formatValue } from './text.js';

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

/**
 * Looping loader.
 *
 *   <MorpLoader name="ring" :size="20" />
 */
export const MorpLoader = defineComponent({
  name: 'MorpLoader',
  props: {
    name: { type: String, default: undefined },
    loader: { type: Object, default: undefined },
    size: { type: [Number, String], default: 24 },
    strokeWidth: { type: [Number, String], default: 2 },
    color: { type: String, default: undefined },
    speed: { type: [Number, String], default: 1 },
    paused: { type: Boolean, default: false },
    title: { type: String, default: undefined },
    reducedMotion: { type: String, default: 'slow' },
  },
  setup(props, { expose }) {
    const host = ref(null);
    let ctrl = null;
    const target = () => toRaw(props.loader) ?? props.name;
    const opts = () => ({
      size: Number(props.size), strokeWidth: Number(props.strokeWidth), color: props.color, speed: Number(props.speed),
      paused: props.paused, title: props.title, reducedMotion: props.reducedMotion,
    });
    const initial = loaderSVG(target(), opts());
    const mount = () => { ctrl = createLoader(host.value, { loader: target(), ...opts() }); };
    onMounted(mount);
    onBeforeUnmount(() => ctrl?.destroy());
    watch(() => [props.loader, props.name], () => { ctrl?.destroy(); mount(); });
    watch(() => [props.size, props.strokeWidth, props.color, props.speed, props.paused, props.title, props.reducedMotion], () => ctrl?.update(opts()));
    expose({ play: () => ctrl?.play(), pause: () => ctrl?.pause() });
    return () => h('span', { ref: host, style: 'display:inline-flex;line-height:0', innerHTML: initial });
  },
});

/**
 * Text & number effect.
 *
 *   <MorpText effect="roll" :value="total" />
 */
export const MorpText = defineComponent({
  name: 'MorpText',
  props: {
    effect: { type: String, required: true },
    value: { type: [String, Number], default: '' },
    duration: { type: Number, default: undefined },
    stagger: { type: Number, default: undefined },
    delay: { type: Number, default: undefined },
    format: { type: [Object, Function], default: undefined },
    locale: { type: String, default: undefined },
    reducedMotion: { type: String, default: 'instant' },
    appear: { type: Boolean, default: false },
  },
  setup(props, { expose }) {
    const host = ref(null);
    let ctrl = null;
    const initial = formatValue(props.value, { format: props.format, locale: props.locale });
    const mount = () => {
      ctrl = createTextEffect(host.value, {
        effect: props.effect, value: props.value, duration: props.duration, stagger: props.stagger, delay: props.delay,
        format: props.format, locale: props.locale, reducedMotion: props.reducedMotion, appear: props.appear,
      });
    };
    onMounted(mount);
    onBeforeUnmount(() => ctrl?.destroy());
    watch(() => props.effect, () => { ctrl?.destroy(); mount(); });
    watch(() => props.value, (val) => ctrl?.set(val));
    watch(() => [props.duration, props.stagger, props.delay, props.reducedMotion], () =>
      ctrl?.update({ duration: props.duration, stagger: props.stagger, delay: props.delay, reducedMotion: props.reducedMotion }));
    expose({ set: (val, o) => ctrl?.set(val, o) });
    return () => h('span', { ref: host, textContent: initial });
  },
});

export default MorpCon;
