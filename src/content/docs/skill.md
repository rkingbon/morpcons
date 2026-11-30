---
title: Agent skill
description: Teach your coding agent MorpCons with one file that lists every icon, state, loader and text effect.
group: Tools
order: 72
---

The agent skill is a single `SKILL.md` file that teaches coding agents how to use MorpCons: the components, the rules for states and accessibility, and the complete catalog with every icon's states. Agents that support skills load it when a task needs icons, loaders or animated text.

## Install

```bash
npx morpcons skill
```

```text
✓ Agent skill → .claude/skills/morpcons/SKILL.md
```

Claude Code picks it up automatically from `.claude/skills/`. For a skill shared across all your projects, install it into your home folder instead:

```bash
npx morpcons skill --dir ~/.claude/skills/morpcons
```

## Other agents

The skill is plain Markdown at [https://morpcons.example/skill.md](https://morpcons.example/skill.md). Save it wherever your agent reads instructions, or point your `AGENTS.md` at it:

```bash
curl -o docs/morpcons.md https://morpcons.example/skill.md
```

## What's inside

- How to install and import items, with React, Vue, web component and plain JavaScript examples.
- Rules: drive icons with `state`, use only names that exist, label icon-only buttons and loaders.
- Every icon with its states (the first one is the default), and every loader and text effect with a one-line description.
- Which items are Pro, so an agent working in a project without a license picks a free one.

The skill is generated from the catalog, so it always matches the current release. Run `npx morpcons skill` again after updating MorpCons.

> Want the agent to look items up live instead? Use the [MCP server](/docs/mcp). The skill and the MCP server work well together.
