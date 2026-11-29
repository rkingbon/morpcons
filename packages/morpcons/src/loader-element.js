/**
 * <morp-loader> custom element.
 *
 *   <morp-loader name="ring"></morp-loader>
 *   <morp-loader name="dots-bounce" size="32" speed="1.5" label="Loading"></morp-loader>
 *
 * Loaders are looked up by name, so import them first: `import 'morpcons/loaders/ring'`.
 * An element whose loader isn't registered yet waits and mounts when it is.
 */
import { createLoader, getLoader, onLoaderRegister } from './loader.js';

const ATTRS = ['name', 'size', 'stroke-width', 'color', 'speed', 'paused', 'label', 'reduced-motion'];
const waiting = new Set();
onLoaderRegister(() => [...waiting].forEach((el) => el._mount()));

export function defineLoaderElement(tag = 'morp-loader') {
  if (typeof window === 'undefined' || !window.customElements || window.customElements.get(tag)) return;

  class MorpLoaderElement extends HTMLElement {
    static get observedAttributes() {
      return ATTRS;
    }
    connectedCallback() {
      if (!this.style.display) this.style.display = 'inline-flex';
      this.style.lineHeight = '0';
      this._mount();
    }
    disconnectedCallback() {
      waiting.delete(this);
      this._ctrl?.destroy();
      this._ctrl = null;
    }
    attributeChangedCallback(_name, oldValue, value) {
      if (!this.isConnected || oldValue === value) return;
      if (!this._ctrl) return this._mount();
      try {
        this._ctrl.update(this._options());
      } catch (err) {
        console.warn(err.message);
      }
    }
    _options() {
      const a = (n) => this.getAttribute(n);
      const num = (v, d) => (v != null && v !== '' && Number.isFinite(Number(v)) ? Number(v) : d);
      const rm = a('reduced-motion');
      return {
        name: a('name'),
        size: num(a('size'), 24),
        strokeWidth: num(a('stroke-width'), 2),
        color: a('color') || null,
        speed: num(a('speed'), 1),
        paused: this.hasAttribute('paused'),
        title: a('label') || null,
        reducedMotion: rm === 'static' || rm === 'ignore' ? rm : 'slow',
      };
    }
    _mount() {
      const name = this.getAttribute('name');
      if (!name || !getLoader(name)) {
        waiting.add(this);
        return;
      }
      waiting.delete(this);
      this._ctrl?.destroy();
      this._ctrl = createLoader(this, this._options());
    }
    get controller() {
      return this._ctrl;
    }
    play() {
      this.removeAttribute('paused');
    }
    pause() {
      this.setAttribute('paused', '');
    }
  }
  window.customElements.define(tag, MorpLoaderElement);
}
