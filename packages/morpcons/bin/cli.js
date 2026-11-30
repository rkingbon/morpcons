/**
 * MorpCons CLI logic (no dependencies; Node 18+). The `morpcons` bin calls `main()`.
 *
 *   morpcons add <name…>        copy items into your project as source files
 *   morpcons list [kind]        list icons, loaders or effects
 *   morpcons search <words…>    find items by name, title or tag
 *   morpcons skill              install the agent skill (SKILL.md)
 *   morpcons mcp                run the MCP server on stdio
 *
 * Pro items read the license key from MORPCONS_LICENSE_KEY. The key is only ever sent in
 * an Authorization header to the registry, never printed, logged or written to disk.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';

// The production site. Set this before publishing; MORPCONS_REGISTRY or --registry override it.
export const DEFAULT_REGISTRY = '';

export const HELP = `MorpCons CLI

Usage
  npx morpcons add <name…>       Copy icons, unique icons, social icons (social-<name>), loaders (loader-<name>) or effects (effect-<name>)
                                 into your project as source files
  npx morpcons list [icons|unique|social|loaders|effects] [--free|--pro]
  npx morpcons search <words…>   Find items by name, title or tag
  npx morpcons skill             Install the agent skill to .claude/skills/morpcons/SKILL.md
  npx morpcons mcp               Run the MCP server (stdio) for coding agents

Options
  --dir <path>        Where add writes files (default: src/lib/morpcons, or lib/morpcons)
  --overwrite         Replace files that already exist
  --registry <url>    Registry site (default: MORPCONS_REGISTRY)
  -h, --help          Show this help

Pro items need your license key in MORPCONS_LICENSE_KEY.
`;

/** Parse argv into { cmd, args, flags }. */
export function parseArgs(argv) {
  const flags = {};
  const args = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '-h' || a === '--help') flags.help = true;
    else if (a === '--overwrite' || a === '--free' || a === '--pro') flags[a.slice(2)] = true;
    else if (a === '--dir' || a === '--registry') flags[a.slice(2)] = argv[++i];
    else if (a.startsWith('--dir=') || a.startsWith('--registry=')) { const [k, v] = a.slice(2).split(/=(.*)/s); flags[k] = v; }
    else if (a.startsWith('-')) throw new UsageError(`Unknown option ${a}`);
    else args.push(a);
  }
  return { cmd: args.shift(), args, flags };
}

export class UsageError extends Error {}

export function registryUrl(flags = {}, env = process.env) {
  const url = (flags.registry || env.MORPCONS_REGISTRY || DEFAULT_REGISTRY || '').trim().replace(/\/+$/, '');
  if (!url) throw new UsageError('No registry set. Pass --registry https://<morpcons site> or set MORPCONS_REGISTRY.');
  if (!/^https?:\/\/[^\s/]+/.test(url)) throw new UsageError(`Invalid registry URL "${url}".`);
  if (url.startsWith('http://') && !/^http:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(url)) {
    throw new UsageError('The registry must use https:// (http:// is only allowed for localhost).');
  }
  return url;
}

/** Small registry client shared by the CLI and the MCP server. */
export function createClient({ registry, key = '', fetch: f = globalThis.fetch }) {
  let index = null;
  async function get(path, auth) {
    const headers = { Accept: 'application/json', 'User-Agent': 'morpcons-cli' };
    if (auth && key) headers.Authorization = `Bearer ${key}`;
    let res;
    try {
      res = await f(`${registry}${path}`, { headers });
    } catch (e) {
      throw new Error(`Couldn't reach ${registry} (${e.cause?.code || e.message}).`);
    }
    let body = null;
    try { body = await res.json(); } catch { /* not JSON */ }
    return { status: res.status, body };
  }
  return {
    async index() {
      if (index) return index;
      const { status, body } = await get('/r/index.json', false);
      if (status !== 200 || !Array.isArray(body?.items)) throw new Error(`Couldn't load the registry index from ${registry} (HTTP ${status}).`);
      index = body.items.map((i) => ({ ...i.meta, name: i.name, title: i.title, description: i.description }));
      return index;
    },
    /** Fetch one item. Returns { item } or { error, status, message }. */
    async item(name) {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)) return { status: 400, error: 'bad_name', message: `"${name}" is not a valid item name.` };
      const { status, body } = await get(`/r/${name}.json`, true);
      if (status === 200 && body?.files) return { item: body };
      return { status, error: body?.error || 'http_error', message: body?.message || `HTTP ${status}` };
    },
    hasKey: Boolean(key),
  };
}

/** Find items whose name, title, category or tags match every word. */
export function search(items, query, { kind, tier } = {}) {
  const words = String(query || '').toLowerCase().split(/\s+/).filter(Boolean);
  return items.filter((i) => {
    if (kind && i.kind !== kind) return false;
    if (tier && i.tier !== tier) return false;
    const hay = [i.name, i.title, i.category, i.description, ...(i.tags || [])].join(' ').toLowerCase();
    return words.every((w) => hay.includes(w));
  });
}

/** Resolve a registry file path inside `dir`, refusing anything that would escape it. */
export function safeTarget(dir, filePath) {
  const rel = String(filePath).replace(/^lib\/morpcons\//, '');
  if (!/^(icons|unique|social|loaders|effects)\/[a-z0-9-]+\.js$/.test(rel)) throw new Error(`Refusing unexpected file path "${filePath}".`);
  const root = resolve(dir);
  const out = resolve(root, rel);
  if (!out.startsWith(root + sep)) throw new Error(`Refusing path outside ${dir}.`);
  return out;
}

export const defaultDir = (cwd) => (existsSync(join(cwd, 'src')) ? 'src/lib/morpcons' : 'lib/morpcons');

const line = (s = '') => process.stdout.write(s + '\n');
const fmt = (i) => `${i.name.padEnd(26)} ${String(i.kind).padEnd(7)} ${i.tier === 'pro' ? 'Pro ' : 'Free'}  ${i.title}${i.states ? `  (${i.states.join(' / ')})` : ''}`;

export async function main(argv = process.argv.slice(2), env = process.env, cwd = process.cwd()) {
  let parsed;
  try {
    parsed = parseArgs(argv);
  } catch (e) {
    process.stderr.write(`${e.message}\n\n${HELP}`);
    return 2;
  }
  const { cmd, args, flags } = parsed;
  if (!cmd || flags.help || cmd === 'help') {
    line(HELP);
    return 0;
  }
  try {
    if (cmd === 'mcp') {
      const { serveStdio } = await import('./mcp.js');
      await serveStdio({ registry: registryUrl(flags, env), key: env.MORPCONS_LICENSE_KEY || '', cwd });
      return 0;
    }
    const registry = registryUrl(flags, env);
    const client = createClient({ registry, key: (env.MORPCONS_LICENSE_KEY || '').trim() });

    if (cmd === 'list' || cmd === 'search') {
      const items = await client.index();
      const kinds = { icons: 'icon', unique: 'unique', social: 'social', loaders: 'loader', effects: 'effect', icon: 'icon', loader: 'loader', effect: 'effect' };
      let kind;
      let query = args.join(' ');
      if (cmd === 'list') {
        if (args[0] && !kinds[args[0]]) throw new UsageError(`Unknown kind "${args[0]}". Use icons, unique, social, loaders or effects.`);
        kind = kinds[args[0]];
        query = '';
      } else if (!query) throw new UsageError('Usage: morpcons search <words…>');
      const found = search(items, query, { kind, tier: flags.free ? 'free' : flags.pro ? 'pro' : undefined });
      found.forEach((i) => line(fmt(i)));
      line(`\n${found.length} item${found.length === 1 ? '' : 's'}. Add one with: npx morpcons add ${found[0]?.name ?? '<name>'}`);
      return 0;
    }

    if (cmd === 'add') {
      if (!args.length) throw new UsageError('Usage: morpcons add <name…>  (e.g. copy loader-ring effect-roll)');
      const dir = flags.dir || defaultDir(cwd);
      const written = [];
      let failed = 0;
      for (const name of [...new Set(args)]) {
        const res = await client.item(name);
        if (!res.item) {
          failed++;
          const hint = res.status === 404 ? ` Try: npx morpcons search ${name}` : '';
          process.stderr.write(`✗ ${name}: ${res.message}${hint}\n`);
          continue;
        }
        for (const file of res.item.files) {
          const out = safeTarget(resolve(cwd, dir), file.path);
          if (existsSync(out) && !flags.overwrite) {
            process.stderr.write(`• ${name}: ${relative(cwd, out).split(sep).join('/')} already exists (use --overwrite to replace it)\n`);
            continue;
          }
          mkdirSync(dirname(out), { recursive: true });
          writeFileSync(out, file.content);
          written.push(out);
          line(`✓ ${name} → ${relative(cwd, out).split(sep).join('/')}`);
        }
      }
      if (written.length) {
        line('\nImport each file once, then use it by name:');
        const first = relative(cwd, written[0]).split(sep).join('/').replace(/^src\//, '@/').replace(/\.js$/, '');
        line(`  import '${first.startsWith('@/') ? first : './' + first}';`);
        if (!hasDependency(cwd)) line('\nThese files use the morpcons engine. Install it with: npm install morpcons');
      }
      return failed ? 1 : 0;
    }

    if (cmd === 'skill') {
      const dir = flags.dir || '.claude/skills/morpcons';
      let res;
      try {
        res = await fetch(`${registry}/skill.md`, { headers: { 'User-Agent': 'morpcons-cli' } });
      } catch (e) {
        throw new Error(`Couldn't reach ${registry} (${e.cause?.code || e.message}).`);
      }
      if (!res.ok) throw new Error(`Couldn't download the skill (HTTP ${res.status}).`);
      const text = await res.text();
      if (!text.startsWith('---\nname: morpcons')) throw new Error('The registry returned an unexpected skill file.');
      const out = join(resolve(cwd, dir), 'SKILL.md');
      mkdirSync(dirname(out), { recursive: true });
      writeFileSync(out, text);
      line(`✓ Agent skill → ${relative(cwd, out).split(sep).join('/')}`);
      return 0;
    }

    throw new UsageError(`Unknown command "${cmd}".`);
  } catch (e) {
    process.stderr.write(e instanceof UsageError ? `${e.message}\n\nRun "npx morpcons --help" for usage.\n` : `✗ ${e.message}\n`);
    return e instanceof UsageError ? 2 : 1;
  }
}

function hasDependency(cwd) {
  try {
    const pkg = JSON.parse(readFileSync(join(cwd, 'package.json'), 'utf8'));
    return Boolean(pkg.dependencies?.morpcons || pkg.devDependencies?.morpcons);
  } catch {
    return false;
  }
}
