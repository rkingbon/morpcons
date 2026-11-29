/**
 * <motive-scene> custom element — a declarative wrapper around createScene().
 *
 *   <motive-scene scene="pond-health" theme="dark" speed="1.25"
 *                 data='{"oxygen": 6.4}' loop="false"></motive-scene>
 *
 * `autoplay` and `loop` default to on; set them to "false" to turn them off.
 * Objects (data, labels, colors) can also be set as properties.
 */
import { createScene, getScene, onRegister } from './core.js';

const ATTRS = ['scene', 'theme', 'autoplay', 'loop', 'speed', 'size', 'data', 'labels', 'colors', 'reduced-motion', 'label'];

function parseJSON(value, name) {
  if (value == null || value === '') return undefined;
  try {
    return JSON.parse(value);
  } catch {
    console.warn(`[motivegrids] <motive-scene> ignored invalid JSON in "${name}".`);
    return undefined;
  }
}

const flag = (value, fallback) => (value == null ? fallback : value !== 'false');

// Elements whose scene id isn't registered yet; they mount as soon as it is.
const waiting = new Set();
onRegister(() => {
  for (const el of [...waiting]) el._mount();
});

export function defineElement(tag = 'motive-scene') {
  if (typeof window === 'undefined' || !window.customElements || window.customElements.get(tag)) return;

  class MotiveSceneElement extends HTMLElement {
    static get observedAttributes() {
      return ATTRS;
    }

    constructor() {
      super();
      this._ctrl = null;
      this._props = {};
    }

    connectedCallback() {
      this._mount();
    }

    disconnectedCallback() {
      waiting.delete(this);
      if (this._ctrl) this._ctrl.destroy();
      this._ctrl = null;
    }

    attributeChangedCallback() {
      if (!this.isConnected) return;
      if (!this._ctrl) return this._mount();
      try {
        this._ctrl.update(this._options());
      } catch (err) {
        console.warn(err.message);
      }
    }

    _options() {
      const a = (n) => this.getAttribute(n);
      const speed = Number(a('speed'));
      return {
        scene: this._props.scene ?? a('scene'),
        data: this._props.data ?? parseJSON(a('data'), 'data'),
        labels: this._props.labels ?? parseJSON(a('labels'), 'labels'),
        colors: this._props.colors ?? parseJSON(a('colors'), 'colors'),
        theme: a('theme') || 'light',
        size: a('size') ? (/^\d+$/.test(a('size')) ? Number(a('size')) : a('size')) : null,
        autoplay: flag(a('autoplay'), true),
        loop: flag(a('loop'), true),
        speed: Number.isFinite(speed) && speed > 0 ? speed : 1,
        reducedMotion: a('reduced-motion') === 'ignore' ? 'ignore' : 'static',
        title: a('label') || null,
      };
    }

    _mount() {
      if (this._ctrl) return;
      const options = this._options();
      if (!options.scene) return;
      if (typeof options.scene === 'string' && !getScene(options.scene)) {
        waiting.add(this); // registerScene() hasn't been called for this id yet
        return;
      }
      waiting.delete(this);
      try {
        this._ctrl = createScene(this, options);
      } catch (err) {
        console.warn(err.message);
      }
    }

    _setProp(key, value) {
      this._props[key] = value;
      if (this._ctrl) this._ctrl.update({ [key]: value });
      else if (this.isConnected) this._mount();
    }

    get scene() { return this._props.scene ?? this.getAttribute('scene'); }
    set scene(v) { this._setProp('scene', v); }
    get data() { return this._props.data; }
    set data(v) { this._setProp('data', v); }
    get labels() { return this._props.labels; }
    set labels(v) { this._setProp('labels', v); }
    get colors() { return this._props.colors; }
    set colors(v) { this._setProp('colors', v); }

    /** The underlying controller returned by createScene(). */
    get controller() { return this._ctrl; }
    get state() { return this._ctrl ? this._ctrl.state : null; }
    play() { this._ctrl?.play(); }
    pause() { this._ctrl?.pause(); }
    replay() { this._ctrl?.replay(); }
    seek(ms) { this._ctrl?.seek(ms); }
    showStatic() { this._ctrl?.showStatic(); }
  }

  window.customElements.define(tag, MotiveSceneElement);
}
