#!/usr/bin/env node
/**
 * Builds the two release ZIPs:
 *
 *   release/motivegrids-free-<v>.zip          → also copied to public/downloads/ (public)
 *   release/private/motivegrids-full-<v>.zip  → served only by the gated /api/download/full route
 *
 * Each ZIP contains: an npm-installable tarball, the unpacked package, examples,
 * Markdown docs (including a generated scene reference), README and LICENSE.
 */
import { execSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { zipSync } from 'fflate';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkgDir = join(root, 'packages', 'motivegrids');
const pkg = JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8'));
const version = pkg.version;
const releaseDir = join(root, 'release');
const stageRoot = join(releaseDir, '.stage');

const { scenes } = await import(pathToFileURL(join(pkgDir, 'src', 'scenes', 'index.js')).href);
const camel = (id) => id.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

function log(msg) {
  process.stdout.write(`[release] ${msg}\n`);
}

function sceneIndexSource(list, edition) {
  const names = list.map((s) => camel(s.id));
  return `/**
 * Every scene in the ${edition} edition of MotiveGrids.
 * Import individual scenes (\`motivegrids/scenes/<id>\`) to keep bundles small.
 */
${list.map((s) => `import ${camel(s.id)} from './${s.id}.js';`).join('\n')}

export { ${names.join(', ')} };

export const scenes = [${names.join(', ')}];

export default scenes;
`;
}

function scenesDts(list) {
  return `import type { SceneDefinition } from './index';
export const scenes: SceneDefinition[];
export default scenes;
${list.map((s) => `export const ${camel(s.id)}: SceneDefinition;`).join('\n')}
`;
}

function sceneReferenceMd(list, edition) {
  const opt = (o) => (typeof o === 'object' ? o.value : o);
  const allowed = (f) =>
    f.type === 'number' ? `${f.min ?? ''} – ${f.max ?? ''}${f.step ? ` (step ${f.step})` : ''}`
    : f.type === 'select' ? (f.options || []).map((o) => `\`'${opt(o)}'\``).join(' \\| ')
    : f.type === 'text' ? 'string' : 'boolean';
  let md = `---\ntitle: Scene reference\ndescription: Data fields and labels for every scene in the ${edition} edition.\n---\n\n# Scene reference (${edition} edition)\n\n`;
  for (const s of list) {
    md += `## ${s.title} (\`${s.id}\`)\n\n${s.summary}\n\n- Import: \`import ${camel(s.id)} from 'motivegrids/scenes/${s.id}';\`\n- Duration: ${s.duration} ms · static frame: ${s.staticTime} ms\n\n`;
    md += `| Data key | Type | Default | Allowed |\n| --- | --- | --- | --- |\n`;
    for (const f of s.fields) md += `| \`${f.key}\` | ${f.type} | \`${JSON.stringify(f.default)}\` | ${allowed(f)} |\n`;
    md += `\n| Label key | Default |\n| --- | --- |\n`;
    for (const [k, v] of Object.entries(s.labels)) md += `| \`${k}\` | ${v} |\n`;
    md += '\n';
  }
  return md;
}

/** Turn site links (/docs/install#x) into links between the bundled Markdown files. */
function localizeDocLinks(md) {
  return md
    .replace(/\]\(\/docs\/([\w-]+)(#[\w-]+)?\)/g, (_, slug, hash = '') => `](./${slug}.md${hash})`)
    .replace(/\]\(\/docs(#[\w-]+)?\)/g, (_, hash = '') => `](./index.md${hash})`);
}

function readmeFor(edition, list) {
  return `# MotiveGrids ${version} (${edition} edition)

Animated, code-ready workflow scenes for real-world software.

## Contents

| Path | What |
| --- | --- |
| \`motivegrids-${version}.tgz\` | npm package: \`npm install ./motivegrids-${version}.tgz\` |
| \`package/\` | The same package, unpacked (readable source + types) |
| \`examples/vanilla\` | No-build example using an import map: serve this folder (\`npx serve .\`) and open \`/examples/vanilla/\` |
| \`examples/react-vite\` | \`cd examples/react-vite && npm install && npm run dev\` |
| \`examples/vue-vite\` | \`cd examples/vue-vite && npm install && npm run dev\` |
| \`docs/\` | Documentation (Markdown). Start with \`docs/index.md\` |
| \`LICENSE.md\` | License terms (draft) |

## Scenes in this edition (${list.length})

${list.map((s) => `- **${s.title}** (\`${s.id}\`): ${s.summary}`).join('\n')}

## Add a scene to your project

\`\`\`bash
npm install ./motivegrids-${version}.tgz
\`\`\`

\`\`\`js
import { createScene } from 'motivegrids';
import ${camel(list[0].id)} from 'motivegrids/scenes/${list[0].id}';

createScene('#my-scene', { scene: ${camel(list[0].id)}, theme: 'auto' });
\`\`\`

See \`docs/install.md\`, \`docs/javascript.md\`, \`docs/react.md\` and \`docs/vue.md\`.
`;
}

function collectFiles(dir) {
  const out = {};
  const walk = (d) => {
    for (const name of readdirSync(d)) {
      const p = join(d, name);
      if (statSync(p).isDirectory()) walk(p);
      else out[relative(dirname(dir), p).split(sep).join('/')] = new Uint8Array(readFileSync(p));
    }
  };
  walk(dir);
  return out;
}

function buildEdition(edition) {
  const list = edition === 'free' ? scenes.filter((s) => s.tier === 'free') : scenes;
  const name = `motivegrids-${edition}-${version}`;
  const base = join(stageRoot, name);
  const outPkg = join(base, 'package');
  rmSync(base, { recursive: true, force: true });
  mkdirSync(join(outPkg, 'src', 'scenes'), { recursive: true });

  // package/
  for (const f of ['core.js', 'anim.js', 'element.js', 'index.js', 'react.js', 'vue.js']) cpSync(join(pkgDir, 'src', f), join(outPkg, 'src', f));
  for (const s of list) cpSync(join(pkgDir, 'src', 'scenes', `${s.id}.js`), join(outPkg, 'src', 'scenes', `${s.id}.js`));
  writeFileSync(join(outPkg, 'src', 'scenes', 'index.js'), sceneIndexSource(list, edition));
  cpSync(join(pkgDir, 'types'), join(outPkg, 'types'), { recursive: true });
  writeFileSync(join(outPkg, 'types', 'scenes.d.ts'), scenesDts(list));
  for (const f of ['README.md', 'LICENSE.md', 'CHANGELOG.md']) cpSync(join(pkgDir, f), join(outPkg, f));
  const manifest = { ...pkg, description: `${pkg.description} (${edition} edition: ${list.length} scenes)` };
  writeFileSync(join(outPkg, 'package.json'), JSON.stringify(manifest, null, 2) + '\n');

  // tarball
  execSync(`npm pack --silent --pack-destination "${base}"`, { cwd: outPkg, stdio: ['ignore', 'pipe', 'inherit'], shell: true });
  if (!existsSync(join(base, `motivegrids-${version}.tgz`))) throw new Error('npm pack did not produce the tarball');

  // examples/
  for (const ex of ['vanilla', 'react-vite', 'vue-vite']) {
    cpSync(join(root, 'examples', ex), join(base, 'examples', ex), {
      recursive: true,
      filter: (src) => !src.includes(`${sep}node_modules`) && !src.includes(`${sep}dist`) && !src.endsWith('package-lock.json'),
    });
  }

  // docs/
  const docsSrc = join(root, 'src', 'content', 'docs');
  mkdirSync(join(base, 'docs'), { recursive: true });
  for (const f of readdirSync(docsSrc)) {
    if (!f.endsWith('.md') || f === 'polar-setup.md') continue; // polar-setup is for the site owner
    writeFileSync(join(base, 'docs', f), localizeDocLinks(readFileSync(join(docsSrc, f), 'utf8')));
  }
  writeFileSync(join(base, 'docs', 'scenes.md'), sceneReferenceMd(list, edition));

  cpSync(join(pkgDir, 'LICENSE.md'), join(base, 'LICENSE.md'));
  writeFileSync(join(base, 'README.md'), readmeFor(edition, list));

  const zip = zipSync(collectFiles(base), { level: 9 });
  return { name, zip, count: list.length };
}

rmSync(stageRoot, { recursive: true, force: true });
mkdirSync(join(releaseDir, 'private'), { recursive: true });

const free = buildEdition('free');
const freeZip = join(releaseDir, `${free.name}.zip`);
writeFileSync(freeZip, free.zip);
mkdirSync(join(root, 'public', 'downloads'), { recursive: true });
writeFileSync(join(root, 'public', 'downloads', `${free.name}.zip`), free.zip);
log(`free  → ${relative(root, freeZip)} (${free.count} scenes, ${(free.zip.length / 1024).toFixed(0)} KB) + public/downloads/`);

const full = buildEdition('full');
const fullZip = join(releaseDir, 'private', `${full.name}.zip`);
writeFileSync(fullZip, full.zip);
log(`full  → ${relative(root, fullZip)} (${full.count} scenes, ${(full.zip.length / 1024).toFixed(0)} KB), private`);

if (!process.argv.includes('--keep-stage')) rmSync(stageRoot, { recursive: true, force: true });
