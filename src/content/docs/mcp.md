---
title: MCP server
description: Let coding agents search MorpCons and get the right names, states and usage code through the Model Context Protocol.
group: Tools
order: 71
---

The MorpCons MCP server gives coding agents (Claude Code, Cursor, VS Code, Windsurf and other MCP clients) direct access to the catalog. Instead of guessing icon names or states, the agent looks them up and gets usage code that works.

It runs locally over stdio and comes with the package:

```bash
npx -y morpcons mcp
```

## Add it to your editor

### Claude Code

```bash
claude mcp add morpcons -- npx -y morpcons mcp
```

### Cursor

Add to `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "morpcons": {
      "command": "npx",
      "args": ["-y", "morpcons", "mcp"]
    }
  }
}
```

### VS Code

Add to `.vscode/mcp.json`. VS Code asks for the key once and stores it securely:

```json
{
  "inputs": [
    { "type": "promptString", "id": "morpcons-key", "description": "MorpCons license key (optional)", "password": true }
  ],
  "servers": {
    "morpcons": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "morpcons", "mcp"],
      "env": { "MORPCONS_LICENSE_KEY": "${input:morpcons-key}" }
    }
  }
}
```

### Other clients

Any client that runs stdio servers works. The command is `npx`, the arguments are `-y morpcons mcp`.

## Tools

| Tool | What it does |
| --- | --- |
| `search_morpcons` | Search icons, loaders and text effects by name, title, category or tag. Filter by `kind` (`icon`, `loader`, `effect`) and `tier` (`free`, `pro`) |
| `get_morpcon` | One item's states, sample values, usage code for React, Vue and HTML, and the install command. With `includeSource: true`, also its source file |

Try prompts like:

- *Add a copy button that shows a check after copying, using MorpCons.*
- *Find a MorpCons loader for the search results and use it while fetching.*
- *Animate the cart total with a MorpCons number effect.*

## Pro items

Search and usage work for every item without a key. To let the agent read Pro source files, set `MORPCONS_LICENSE_KEY` in the server's environment, as in the VS Code example above. For Claude Code:

```bash
claude mcp add morpcons --env MORPCONS_LICENSE_KEY=your-license-key -- npx -y morpcons mcp
```

The key is sent only to this site in an `Authorization` header, and never appears in tool output. See [License keys](/docs/unlock).
