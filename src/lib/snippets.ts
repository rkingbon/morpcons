/**
 * Install/usage snippets generated from a scene definition, so every example
 * matches the real package API and the scene's real field keys.
 * Used at build time for free scenes and in the browser (after unlock) for paid ones.
 */
type Def = { id: string; title: string; fields: Array<{ key: string; default: unknown }> };

const camel = (id: string) => id.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const pascal = (id: string) => camel(id).replace(/^./, (c) => c.toUpperCase());

function dataLiteral(def: Def, data?: Record<string, unknown>, indent = '  ') {
  const d = data ?? Object.fromEntries(def.fields.map((f) => [f.key, f.default]));
  const entries = Object.entries(d).slice(0, 4);
  if (!entries.length) return '{}';
  return `{\n${entries.map(([k, v]) => `${indent}  ${k}: ${JSON.stringify(v)},`).join('\n')}\n${indent}}`;
}

export function snippets(def: Def, data?: Record<string, unknown>) {
  const name = camel(def.id);
  const short = Object.fromEntries(Object.entries(data ?? Object.fromEntries(def.fields.map((f) => [f.key, f.default]))).slice(0, 2));
  return {
    html: `<script type="module">
  import { registerScene } from 'motivegrids';
  import ${name} from 'motivegrids/scenes/${def.id}';
  registerScene(${name});
</script>

<motive-scene
  scene="${def.id}"
  theme="auto"
  data='${JSON.stringify(short)}'
></motive-scene>`,
    js: `import { createScene } from 'motivegrids';
import ${name} from 'motivegrids/scenes/${def.id}';

const scene = createScene('#${def.id}', {
  scene: ${name},
  theme: 'auto',
  data: ${dataLiteral(def, data, '  ').trimStart()},
});

scene.on('complete', () => console.log('${def.title} finished'));`,
    react: `import { MotiveScene } from 'motivegrids/react';
import ${name} from 'motivegrids/scenes/${def.id}';

export function ${pascal(def.id)}() {
  return (
    <MotiveScene
      scene={${name}}
      theme="auto"
      data={${dataLiteral(def, data, '      ').trimStart()}}
      onComplete={() => console.log('done')}
    />
  );
}`,
    vue: `<script setup>
import { MotiveScene } from 'motivegrids/vue';
import ${name} from 'motivegrids/scenes/${def.id}';

const data = ${dataLiteral(def, data, '').trimStart()};
</script>

<template>
  <MotiveScene :scene="${name}" theme="auto" :data="data" @complete="() => {}" />
</template>`,
  };
}

export const snippetTabs = [
  { id: 'html', label: 'HTML', lang: 'html', file: 'index.html' },
  { id: 'js', label: 'JavaScript', lang: 'js', file: 'main.js' },
  { id: 'react', label: 'React', lang: 'jsx', file: 'Scene.jsx' },
  { id: 'vue', label: 'Vue', lang: 'vue', file: 'Scene.vue' },
] as const;
