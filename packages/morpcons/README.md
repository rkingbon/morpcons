# MorpCons

Icons that morph between states — React, Vue and a web component on one dependency-free core.

```jsx
import { MorpCon } from 'morpcons/react';
import 'morpcons/icons/copy';

<MorpCon name="copy" state={copied ? 'done' : 'idle'} />
```

Preview release 0.3: 200 icons, 60 loaders (`MorpLoader`, `<morp-loader>`) and 15 text effects (`MorpText`, `<morp-text>`). See the docs site for the full API.

Tools: `npx morpcons add <name>` copies items into your project as source, `npx morpcons mcp` runs an MCP server for coding agents, and `npx morpcons skill` installs the agent skill.
