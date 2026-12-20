# yuy

[简体中文](README.md) · [Source](src/index.js) · [Minimal example](examples/minimal.js) · [Join the community](#join-the-community)

> **Turn a human goal into a creative process that can be collaborated on, edited, verified, undone and reused.**

**yuy is YuanYou’s main open-source project, collection of product capabilities, ecosystem hub and developer entry point.** YuanYou brings personal AI, model choice, MCP and tools, authorized plugins, creation and continuously editable worlds into one product system. People set goals, choose approaches and accept results. AI companions coordinate execution, while creators and developers turn accumulated work and experience into new content, tools and methods.

```text
Express a goal → coordinate models and tools → build an editable result → observe a preview
              → accept or undo → save work and process experience → reuse and give feedback
```

## Why yuy

Keeping creative work moving requires goals, permissions, models, tools, drafts, previews, versions and feedback to work together. YuanYou organizes the product around this complete process. Personal AI helps people carry out tasks, generated work remains editable, and a successful method becomes a starting point for future creation.

This supports YuanYou’s goal of **token equity**. Reusable workflows, components and methods reduce repeated inference and trial-and-error costs, while people choose models and capabilities that fit their needs. The longer horizon connects construction, collaboration and verification in digital worlds with work in the physical world.

## One product across companions, creation and worlds

- **Personal AI and capability choice.** Companions work toward the user’s goals, select models for the task, discover and call tools through MCP, and bring authorized code plugins into the workflow. People retain control over data, permissions, execution scope and acceptance.
- **Work that stays editable.** Creation connects intent, proposals, tool execution, observed previews, accepted revisions, saved versions and undo. Text, rules, assets and world state can continue to change. Construction data and process experience accumulate together for people and AI to reuse.
- **Two perspectives in Jiezi.** Jiezi carries a continuously editable world. A god-game perspective lets people create terrain, buildings, environments and rules. An immersive perspective lets them enter the world, explore, live and interact with AI companions. Registered buildings, furniture, art assets and interactive objects can be freely assembled, removed and revised. Initial content supplies decomposable demonstrations and examples from which communities can grow their own worlds.
- **Extensions from content to execution.** Official content, user content and plugins share the creation and registration path. Code plugins extend rules, mechanics, physical processes, character behavior and interaction systems, supporting an open ecosystem similar to Minecraft mods. Developers can go deeper into runtime, rendering and post-processing within the same product architecture.
- **Co-creation, self-evolution and social learning.** Communities share work, components, plugins and methods. AI revises experience through tool results, actual readback, step-level attribution and user feedback, then exchanges permitted experience with provenance and revocation controls. Metacognition guides method selection and verification effort. Cooperation, trust, negotiation and the spread of new methods become part of the growth loop.

People can enter through a companion or a creative task. Developers can contribute models, tools, assets, plugins or runtime extensions. Each entry serves the same system of continuing creation and growth.

## How the repositories fit together

| Repository | Technical identity | Role in the product |
| --- | --- | --- |
| **[yuy](https://github.com/YIncg03/yuy)** | Main open-source project, product capabilities, ecosystem hub and developer entry point | Connects personal AI, models, tools, authorized plugins, creation, editable worlds and community collaboration |
| **[data-engine](https://github.com/YIncg03/data-engine)** | General infrastructure for data expression, construction, generation and storage | Uses primitives, operators, expressions, registrations, versions and state to keep objects and processes editable and rebuildable |
| **[yuy-civ](https://github.com/YIncg03/yuy-civ)** | Architecture and implementation path for AI self-evolution, metacognition and social collaboration | Connects candidate selection, scoped execution, feedback attribution, evolving experience and authorized exchange |

The repositories are independent and can also form a complete ecosystem for creation, persistence and growth.

## Code entry and runnable minimal implementation

[`createHarness(host)`](src/index.js) supplies a model-agnostic host boundary. These interfaces show how models, tools, authorization and creation sessions connect to an application.

| Capability | Public API | Role |
| --- | --- | --- |
| Model calls | `requestModel(request)` | Delegates to `model.complete(request)` |
| MCP discovery | `listMcpTools(options)` | Delegates to `mcp.listTools(options)` |
| MCP calls | `callMcpTool(name, args, options)` | Delegates to `mcp.callTool(name, args, options)` |
| Authorized capability execution | `invokeCapability(request)` | Calls `permissions.authorize()` and executes only when it returns strict `true` |
| Creation sessions | `createCreationSession()` | Provides `preview()`, `confirm()` and `undo()` linked by a token |
| Post-processing | `postProcessor.process(rendered, options)` | Optional post-processor after a successful preview |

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

Replace `model`, `mcp`, `permissions`, `renderer` and the capability callback with your own implementations. Use [data-engine](https://github.com/YIncg03/data-engine) for rebuildable components and scenes, and [yuy-civ](https://github.com/YIncg03/yuy-civ) for method selection, feedback attribution and evolving experience.

## Join the community

We welcome developers, scene creators, plugin authors, model engineers and researchers. Start with an adapter, an editable component, a reproducible workflow, a process-protocol case or a documentation improvement.

- Discuss goals, issues and design in [Issues](https://github.com/YIncg03/yuy/issues).
- Submit code, tests, adapters or documentation through [Pull Requests](https://github.com/YIncg03/yuy/pulls).
- Email [contact@yuanyou.cloud](mailto:contact@yuanyou.cloud).
- Search QQ for YuanYou co-creation group **1138467596**, or scan the QR code.
- Social accounts: X `@YIncg03`, Xiaohongshu `qingxian_dev`, Bilibili `轻弦_dev`.

<a href="docs/assets/yuanyou-qq-group-1138467596.jpg"><img src="docs/assets/yuanyou-qq-group-1138467596.jpg" alt="YuanYou QQ group 1138467596 QR code" width="280"></a>

## Public code scope

The repository currently publishes `createHarness(host)` host orchestration, a plugin manifest registry for registration, listing, removal and authorized invocation, a minimal example and tests. Plugin loading and isolation remain the host's responsibility. Sandboxing, model transport, rendering, persistence, accounts and community services in the complete product system are supplied by the platform implementation or integrating applications. The files in this repository define the code currently released.

## License

[Apache License 2.0](LICENSE)
