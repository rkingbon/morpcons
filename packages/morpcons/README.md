# MorpCons

Icons that morph between states — React, Vue and a web component on one dependency-free core.

```jsx
import { MorpCon } from 'morpcons/react';
import 'morpcons/icons/copy';

<MorpCon name="copy" state={copied ? 'done' : 'idle'} />
```

Preview release 0.3: 200 icons, 60 loaders (`MorpLoader`, `<morp-loader>`) and 15 text effects (`MorpText`, `<morp-text>`). See the docs site for the full API.

Tools: `npx morpcons add <name>` copies items into your project as source, `npx morpcons mcp` runs an MCP server for coding agents, and `npx morpcons skill` installs the agent skill.

## Social media icons

The Social media category in the Brands pack includes 15 free animated logos. Import each logo from
`morpcons/social/<name>` and set the stroke width to zero to preserve its filled shape.

```jsx
import { MorpCon } from 'morpcons/react';
import 'morpcons/social/instagram';

<MorpCon name="instagram" state={active ? 'active' : 'idle'} strokeWidth={0} />
```

To copy the source, run `npx morpcons add social-instagram`. Logo paths are
from [Simple Icons 11.15.0](https://github.com/simple-icons/simple-icons/tree/11.15.0)
under CC0. The logos are trademarks of their respective owners.
