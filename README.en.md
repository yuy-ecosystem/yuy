# yuy

[简体中文](README.md) · [Source](src/index.js) · [Minimal example](examples/minimal.js) · [Join the community](#join-the-community)

> **Turn a human goal into a creative process that can be collaborated on, edited, verified, undone and reused.**

**yuy** is YuanYou's main open-source project, ecosystem entry point and host-orchestration reference implementation for AI-native creation. It connects a user-selected model, MCP tools, explicitly authorized code capabilities, a renderer and editable work in one creation path. YuanYou's product direction covers personal AI, model choice, tool use, continuously editable worlds, plugins, community collaboration and AI growth. This repository exposes the host boundary that carries those capabilities, while product services, accounts, cloud storage and unpublished modules remain with the integrating application.

```text
Express a goal → coordinate models and tools → build an editable result → observe a preview
              → accept or undo → save work and process experience → reuse and give feedback
```

## Why yuy

Generating an answer is easy. Keeping a creative task moving requires a goal, permissions, tools, drafts, previews, versions and feedback to work together. yuy treats a **continuable process** as the basic unit of AI-native creation. Hosts can replace models and tools, creators can inspect a result before accepting it, and developers can connect plugins and runtime capabilities through explicit authorization boundaries.

This is the engineering foundation for YuanYou's goal of **token equity** and an AI-native ecosystem. Checked workflows, components and methods can become starting points for the next creator, reducing repeated inference and trial-and-error costs. The longer horizon is to bring construction, collaboration and verification from digital worlds into the physical world step by step.

## The YuanYou experience

**Jiezi** is YuanYou's editable 3D world example. People can create and change environments and rules from a god-game perspective, or enter the world to explore, live and interact with AI companions. Buildings, furniture, art assets and interactive objects can be registered, assembled, removed and revised. Authorized code plugins can add mechanics, physical processes, character behavior and interaction systems, creating an open creation ecosystem similar to Minecraft mods. Deeper development can extend runtime, rendering and post-processing through host interfaces.

The intended AI creation path is **intent → tool execution → observed preview → accepted change → saved reuse**. The public model, MCP, permission and creation-session interfaces in yuy can carry this path. The integrating application still supplies model services, tool transport, renderer and persistence. The initial Jiezi content is a decomposable technical demonstration and creation example. Official and community content use the same creation and registration path, with the long-term world shaped by creators, developers and the community.

## How the repositories fit together

| Repository | Core question | Public scope |
| --- | --- | --- |
| **[yuy](https://github.com/YIncg03/yuy)** | How should an AI-native creation system connect people, companions and capabilities? | Host orchestration, model and MCP adapters, permission-gated capability calls, preview–accept–undo sessions |
| **[data-engine](https://github.com/YIncg03/data-engine)** | How can work remain editable and rebuildable? | Recipes, registration points, components and materials, scene construction, observation, picking and serialization |
| **[yuy-civ](https://github.com/YIncg03/yuy-civ)** | How can process experience be recorded, exchanged with consent and improved? | Process records and bundle schemas, lineage, feedback, revocation and offline interoperability examples |

yuy connects the system, data-engine constructs work as editable data, and yuy-civ makes process experience understandable, reusable and revisable. The repositories remain independent and can also be combined into a larger creation ecosystem.

## What this repository provides

The entry point is [`createHarness(host)`](src/index.js). The public package contains a model-agnostic host boundary whose behavior is covered by the tests and minimal example:

| Capability | Public API | Role |
| --- | --- | --- |
| Model calls | `requestModel(request)` | Delegates to `model.complete(request)` |
| MCP discovery | `listMcpTools(options)` | Delegates to `mcp.listTools(options)` |
| MCP calls | `callMcpTool(name, args, options)` | Delegates to `mcp.callTool(name, args, options)` |
| Authorized capability execution | `invokeCapability(request)` | Calls `permissions.authorize()` and executes only when it returns strict `true` |
| Creation sessions | `createCreationSession()` | Provides `preview()`, `confirm()` and `undo()` linked by a token |
| Post-processing | `postProcessor.process(rendered, options)` | Optional post-processor after a successful preview |

The public implementation focuses on host orchestration. Plugin loading, sandboxing, model transport, rendering, persistence, accounts and community services belong to the integrating application. Product-level descriptions in this README describe the ecosystem direction and do not imply that all product source code is present here.

## Run in five minutes

Requires Node.js 18 or later. The package has no runtime dependencies and needs no model key or external service.

```sh
node examples/minimal.js
npm test
```

The minimal example uses a simulated host to complete “propose → preview → accept” and shows how model, MCP, permission, capability, rendering and undo adapters connect.

```js
import { createHarness } from './src/index.js';

const harness = createHarness({
  model: { complete: async ({ prompt }) => ({ text: `Proposed change: ${prompt}` }) },
  mcp: { listTools: async () => [], callTool: async () => ({}) },
  permissions: { authorize: async () => true },
  invokeCapability: async request => ({ delegated: true, request }),
  renderer: {
    preview: async draft => ({ ok: true, token: 'revision-1', image: draft }),
    confirm: async token => ({ ok: true, token }),
    undo: async token => ({ ok: true, token }),
  },
});

const proposal = await harness.requestModel({ prompt: 'move the selected object' });
const session = harness.createCreationSession();
const preview = await session.preview({ proposal: proposal.text });
await session.confirm(preview.token);
```

Replace `model`, `mcp`, `permissions`, `renderer` and the capability callback with your own implementations. Use [data-engine](https://github.com/YIncg03/data-engine) for rebuildable components and scenes, and [yuy-civ](https://github.com/YIncg03/yuy-civ) for routes, criteria, observations and feedback.

## Join the community

We welcome developers, scene creators, plugin authors, model engineers and researchers. Start with an adapter, an editable component, a reproducible workflow, a process-protocol case or a documentation improvement.

- Discuss goals, issues and design in [Issues](https://github.com/YIncg03/yuy/issues).
- Submit code, tests, adapters or documentation through [Pull Requests](https://github.com/YIncg03/yuy/pulls).
- Email [contact@yuanyou.cloud](mailto:contact@yuanyou.cloud).
- Search QQ for YuanYou co-creation group **1138467596**, or scan the QR code.
- Social accounts: X `@YIncg03`, Xiaohongshu `qingxian_dev`, Bilibili `轻弦_dev`.

<a href="docs/assets/yuanyou-qq-group-1138467596.jpg"><img src="docs/assets/yuanyou-qq-group-1138467596.jpg" alt="YuanYou QQ group 1138467596 QR code" width="280"></a>

## License

[Apache License 2.0](LICENSE)
