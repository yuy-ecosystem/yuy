# yuy

**English** · [简体中文](README.zh-CN.md)

[Source](src/index.js) · [Minimal example](examples/minimal.js) · [Join the community](#join-the-community)

> **Turn a human goal into a creative process that can be collaborated on, edited, verified, undone and reused.**

**yuy is YuanYou’s main open-source project, collection of product capabilities, ecosystem hub and developer entry point.** YuanYou brings personal AI, model choice, platform RAG, MCP and tools, Skills, workflows, authorized code plugins, community content and continuously editable worlds into one product system. People set goals, choose approaches and accept results. AI companions retrieve, coordinate, execute and review, while creators and developers turn accumulated work and experience into new content, tools, rules and methods.

```text
Express a goal → coordinate models and tools → build an editable result → observe a preview
              → accept or undo → save work and process experience → reuse and give feedback
```

## Why yuy

Keeping creative work moving requires goals, permissions, models, tools, drafts, previews, versions and feedback to work together. YUY has organized these pieces into a complete product flow: AI retrieves capabilities from the community and personal spaces, calls models, tools, plugins, Skills and workflows under permission, produces results that can be previewed, verified, undone and edited, and turns work, steps and experience into reusable foundations for the next creation.

This supports YuanYou’s goal of **token equity**. Reusable workflows, components, plugins, rules and methods reduce repeated inference and trial-and-error costs, while people choose models and capabilities that fit their needs. Verified processes can be searched, reused, revised and evolved by the community, so later creators spend inference budget on new decisions.

YuanYou’s underlying path is an **executable mapping from reality to a machine world**. Reality observations provide calibration; Data Engine expresses objects, relations, rules and changes through primitives, operators, recipes, state and criteria. YuanYou’s native runtime uses that representation for structured context, inference state, low-rank and sparse reuse, partial evaluation and world-state writeback. Rendering and simulation turn the machine world into a continuous experience that people can observe, operate and correct, while models, tools, plugins and physical workflows work through the same data layer.

## One product across companions, creation and worlds

- **Personal AI and capability choice.** Companions work toward the user’s goals, select models for the task, discover and call tools through MCP, and bring authorized code plugins into the workflow. People retain control over data, permissions, execution scope and acceptance.
- **Work that stays editable.** Creation connects intent, proposals, tool execution, observed previews, accepted revisions, saved versions and undo. Text, rules, assets and world state can continue to change. Construction data and process experience accumulate together for people and AI to reuse.
- **Two perspectives in Jiezi.** Jiezi carries a continuously editable world. A god-game perspective lets people create terrain, buildings, environments and rules. An immersive perspective lets them enter the world, explore, live and interact with AI companions. Registered buildings, furniture, art assets and interactive objects share one registration path and can be freely assembled, removed, reconstructed and reused.
- **Extensions from content to execution.** Official content, user content and plugins share one content and registration path. Code plugins extend rules, mechanics, physical processes, character behavior, interaction systems, renderers and post-processing chains, creating an open mod ecosystem where creators and runtime developers work on the same world representation.
- **Co-creation, self-evolution and social learning.** Communities share work, components, plugins and methods. AI revises experience through tool results, actual readback, step-level attribution and user feedback, then exchanges permitted experience with provenance and revocation controls. Metacognition guides method selection and verification effort. Cooperation, trust, negotiation and the spread of new methods become part of the growth loop.

People can enter through personal AI, community content or Jiezi creation. Developers can contribute models, tools, assets, plugins, Skills, workflows, Data Engine extensions or native runtime components. Together they form an AI-native ecosystem for use, creation, reuse and continuous evolution.

## How the repositories fit together

| Repository | Technical identity | Role in the product |
| --- | --- | --- |
| **[yuy](https://github.com/yuy-ecosystem/yuy)** | Main open-source project, product capabilities, ecosystem hub and developer entry point | Connects personal AI, models, tools, authorized plugins, creation, editable worlds and community collaboration |
| **[data-engine](https://github.com/yuy-ecosystem/data-engine)** | Executable data mapping and native runtime foundation between reality and machine worlds | Uses primitives, operators, recipes, state and criteria for editable worlds, structured context and resource reuse |
| **[yuy-civ](https://github.com/yuy-ecosystem/yuy-civ)** | Mechanisms for AI self-evolution, metacognition, collaboration and social evolution | Connects experience reuse, step-level attribution, strategy variation, trust governance and cultural transmission |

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

Replace `model`, `mcp`, `permissions`, `renderer` and the capability callback with your own implementations. Use [data-engine](https://github.com/yuy-ecosystem/data-engine) for rebuildable components and scenes, and [yuy-civ](https://github.com/yuy-ecosystem/yuy-civ) for method selection, feedback attribution and evolving experience.

## Join the community

We welcome developers, scene creators, plugin authors, model engineers and researchers. Start with an adapter, an editable component, a reproducible workflow, a process-protocol case or a documentation improvement.

- Discuss goals, issues and design in [Issues](https://github.com/yuy-ecosystem/yuy/issues).
- Submit code, tests, adapters or documentation through [Pull Requests](https://github.com/yuy-ecosystem/yuy/pulls).
- Email [contact@yuanyou.cloud](mailto:contact@yuanyou.cloud).
- Search QQ for YuanYou co-creation group **1138467596**, or scan the QR code.
- Social accounts: X `@YIncg03`, Xiaohongshu `qingxian_dev`, Bilibili `轻弦_dev`.

<a href="docs/assets/yuanyou-qq-group-1138467596.jpg"><img src="docs/assets/yuanyou-qq-group-1138467596.jpg" alt="YuanYou QQ group 1138467596 QR code" width="280"></a>

## Public code scope

The repository publishes `createHarness(host)` host orchestration, a plugin manifest registry for registration, listing, removal and authorized invocation, model and MCP boundaries, creation sessions, preview/confirm/undo flow, a minimal example and tests. YUY provides one host boundary for models, tools, permissions, rendering, post-processing, persistence and community capabilities, so developers can replace concrete implementations and connect their own capabilities to the complete ecosystem.

## License

[MIT License](LICENSE)
