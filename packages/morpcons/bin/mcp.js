/**
 * MorpCons MCP server (Model Context Protocol over stdio, newline-delimited JSON-RPC 2.0).
 * Tools: search_morpcons, get_morpcon. Pro source needs MORPCONS_LICENSE_KEY; the key is only
 * sent to the registry and never included in tool output.
 */
import { readFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { createClient, search } from './cli.js';

const VERSION = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version;
const PROTOCOL = '2025-06-18';

const TOOLS = [
  {
    name: 'search_morpcons',
    description: 'Search MorpCons animated icons, unique icons (objects that transform into other objects, like egg → chick), social media icons, loaders and text effects by name, title, category or tag. Returns names, states and tiers. Use before writing code so you only use names that exist.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Words to match, e.g. "copy", "menu close", "spinner", "counter". Empty lists everything.' },
        kind: { type: 'string', enum: ['icon', 'unique', 'social', 'loader', 'effect'], description: 'Only this kind of item.' },
        tier: { type: 'string', enum: ['free', 'pro'], description: 'Only free or only Pro items.' },
        limit: { type: 'number', description: 'Maximum results (default 25).' },
      },
    },
  },
  {
    name: 'get_morpcon',
    description: 'Get one MorpCons item: its states, usage code for React, Vue and HTML, the install command, and its source file when available (free items, or Pro items with a license key).',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', description: 'Registry name: an icon or unique icon ("copy", "egg-chick"), "social-<name>", "loader-<name>" or "effect-<name>".' },
        includeSource: { type: 'boolean', description: 'Include the item\'s source file (default false).' },
      },
      required: ['name'],
    },
  },
];

const dirOf = { icon: 'icons', unique: 'unique', social: 'social', loader: 'loaders', effect: 'effects' };

export function usageFor(m) {
  const mod = `morpcons/${dirOf[m.kind]}/${m.id}`;
  const social = m.kind === 'social';
  if (m.kind === 'icon' || m.kind === 'unique' || social) {
    const [a, b = a] = m.states || ['idle'];
    return [
      `React:\nimport { MorpCon } from 'morpcons/react';\nimport '${mod}';\n<MorpCon name="${m.id}" state={on ? '${b}' : '${a}'}${social ? ' strokeWidth={0}' : ''} />`,
      `Vue:\nimport { MorpCon } from 'morpcons/vue';\nimport '${mod}';\n<MorpCon name="${m.id}" :state="on ? '${b}' : '${a}'"${social ? ' :stroke-width="0"' : ''} />`,
      `HTML:\n<script type="module">import 'morpcons'; import '${mod}';</script>\n<morp-con name="${m.id}" state="${a}"${social ? ' stroke-width="0"' : ''}></morp-con>`,
    ].join('\n\n');
  }
  if (m.kind === 'loader') {
    return [
      `React:\nimport { MorpLoader } from 'morpcons/react';\nimport '${mod}';\n<MorpLoader name="${m.id}" title="Loading" />`,
      `HTML:\n<script type="module">import 'morpcons'; import '${mod}';</script>\n<morp-loader name="${m.id}" label="Loading"></morp-loader>`,
    ].join('\n\n');
  }
  const v = m.samples?.[0] ?? 'Hello';
  return [
    `React:\nimport { MorpText } from 'morpcons/react';\nimport '${mod}';\n<MorpText effect="${m.id}" value={${JSON.stringify(/^-?\d+(\.\d+)?$/.test(v) ? Number(v) : v)}} />`,
    `HTML:\n<script type="module">import 'morpcons'; import '${mod}';</script>\n<morp-text effect="${m.id}" value="${v}"></morp-text>`,
  ].join('\n\n');
}

/** Returns an async handler: JSON-RPC message in, response (or null for notifications) out. */
export function createMcpHandler({ registry, key = '', fetch } = {}) {
  const client = createClient({ registry, key: key.trim(), fetch });
  const text = (t, isError = false) => ({ content: [{ type: 'text', text: t }], ...(isError && { isError: true }) });

  async function callTool(name, args = {}) {
    if (name === 'search_morpcons') {
      const items = await client.index();
      const limit = Math.max(1, Math.min(200, Number(args.limit) || 25));
      const found = search(items, args.query || '', { kind: args.kind, tier: args.tier });
      if (!found.length) return text(`No MorpCons match "${args.query ?? ''}". Try a broader word.`);
      const lines = found.slice(0, limit).map((i) => `- ${i.name} (${i.kind}, ${i.tier}): ${i.title}${i.states ? ` — states: ${i.states.join(', ')}` : ''}`);
      return text(`${found.length} match${found.length === 1 ? '' : 'es'}${found.length > limit ? `, showing ${limit}` : ''}:\n${lines.join('\n')}`);
    }
    if (name === 'get_morpcon') {
      const items = await client.index();
      const m = items.find((i) => i.name === args.name);
      if (!m) return text(`No MorpCons item named "${args.name}". Use search_morpcons to find names.`, true);
      const out = [
        `${m.title} — ${m.kind}, ${m.tier === 'pro' ? 'Pro (needs a MorpCons license)' : 'free'}`,
        m.description && m.description !== m.title ? m.description : '',
        m.states ? `States: ${m.states.join(', ')} (first is the default)` : '',
        m.samples ? `Sample values: ${m.samples.join(', ')}` : '',
        `Install the package: npm install morpcons`,
        `Or copy the source into the project: npx morpcons add ${m.name}`,
      ].filter(Boolean);
      out.push('', usageFor(m));
      if (args.includeSource) {
        const res = await client.item(m.name);
        if (res.item) out.push('', `Source (${res.item.files[0].path}):`, res.item.files[0].content);
        else out.push('', `Source not available: ${res.message}${res.status === 401 ? ' Set MORPCONS_LICENSE_KEY in the MCP server environment.' : ''}`);
      }
      return text(out.join('\n'));
    }
    return null;
  }

  return async function handle(msg) {
    const isRequest = msg && msg.id !== undefined && msg.id !== null;
    const reply = (result) => (isRequest ? { jsonrpc: '2.0', id: msg.id, result } : null);
    const fail = (code, message) => (isRequest ? { jsonrpc: '2.0', id: msg.id, error: { code, message } } : null);
    if (!msg || msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') return fail(-32600, 'Invalid request');
    switch (msg.method) {
      case 'initialize':
        return reply({
          protocolVersion: typeof msg.params?.protocolVersion === 'string' ? msg.params.protocolVersion : PROTOCOL,
          capabilities: { tools: {} },
          serverInfo: { name: 'morpcons', version: VERSION },
          instructions: 'Use search_morpcons to find MorpCons icons, loaders and text effects, then get_morpcon for states and usage code. Only use names and states these tools return.',
        });
      case 'ping':
        return reply({});
      case 'tools/list':
        return reply({ tools: TOOLS });
      case 'tools/call': {
        try {
          const result = await callTool(msg.params?.name, msg.params?.arguments);
          return result ? reply(result) : fail(-32602, `Unknown tool "${msg.params?.name}"`);
        } catch (e) {
          return reply(text(e.message, true));
        }
      }
      default:
        return msg.method.startsWith('notifications/') ? null : fail(-32601, `Method not found: ${msg.method}`);
    }
  };
}

/** Serve on stdin/stdout. Logs go to stderr so stdout stays pure protocol. */
export function serveStdio(opts) {
  const handle = createMcpHandler(opts);
  const rl = createInterface({ input: process.stdin });
  const send = (o) => process.stdout.write(JSON.stringify(o) + '\n');
  process.stderr.write(`morpcons MCP server ready (registry ${opts.registry}${opts.key ? ', license key set' : ''})\n`);
  rl.on('line', async (lineText) => {
    if (!lineText.trim()) return;
    let msg;
    try {
      msg = JSON.parse(lineText);
    } catch {
      return send({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } });
    }
    const res = await handle(msg);
    if (res) send(res);
  });
  return new Promise((done) => rl.on('close', done));
}
