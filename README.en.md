# yuy

[简体中文](README.md) · [Source](src/index.js) · [Minimal example](examples/minimal.js) · [Join the community](#join-the-community)

> **Turn a human goal into a creative process that can be collaborated on, edited, verified and reused.**

**yuy** is YuanYou’s main open-source project, ecosystem hub and developer entry point for an AI-native creation platform. It is designed as more than a chat window. It connects a user’s intent to a living work, turns the work into reusable experience, and brings that experience back into the next creation.

You describe what you want in your own words. An AI companion can coordinate models, MCP tools and explicitly authorized code capabilities, then hand the result back for preview, editing, acceptance and undo. A work can enter an editable world such as Jiezi, or become a reusable part, skill, mechanic or process asset for the community.

```text
Human goal
    ↓
AI companion and orchestration
    ↓
Models · MCP tools · authorized code extensions
    ↓
Build · preview · post-process · accept · undo
    ↓
Editable work and traceable experience
    ↓
Community reuse, feedback and continued evolution
```

## Why yuy

Traditional creative software separates the work into tools, formats and workflows. People must learn the tools before they can express an idea, then judge for themselves whether the result is actually usable. AI makes generation faster, but it does not by itself connect intent, capabilities, permissions, editable output and evidence.

yuy starts from a different unit of creation. **The basic unit of AI-native creation is a process that can keep working, not a one-off answer.** That process needs a goal, available capabilities, an authorization boundary, a draft, a preview, an accepted result and a reversible history. The user gets a work that can grow. Developers get replaceable host boundaries. Communities get capability assets that can be reused and improved.

This is the foundation for YuanYou’s goal of **token equity** and an AI-native ecosystem. A verified workflow can become the starting point for the next creator, reducing repeated inference and repeated trial and error across models and budgets. The longer-term direction is to extend the construction, collaboration and verification of digital worlds into the physical world.

## The creation loop

At the YuanYou product level, a creator can move through the following loop:

1. **Express a goal.** Describe the desired result without first learning prompt syntax, engine APIs or scene formats.
2. **Coordinate capabilities.** The AI companion chooses suitable models, tools, skills, assets and workflows, requesting permission when needed.
3. **Build an editable result.** The work remains structured and modifiable instead of becoming only a final image or an opaque one-off output.
4. **Preview and review.** The creator can inspect, revise and compare versions, accept a result, or undo an accepted change.
5. **Share and reuse.** Works, construction methods and verification experience can enter the Workshop, Yuan fragments or the community.
6. **Feed back into the ecosystem.** New uses, corrections and applicability conditions become material for the next iteration.

**Jiezi** is YuanYou’s editable 3D world. Its purpose is to let parts, materials, rules, mechanics and companion capabilities keep composing inside the same world. The current Jiezi scene is an early technical-feasibility demonstration during construction. It shows the direction of a streaming world and editable creation, while its continued development is intended to be carried by creators, plugin authors and engine developers together.

## How the three open-source repositories fit together

Each repository owns a distinct layer. They can be used independently or combined into a larger creation system.

| Repository | Core question | Main scope |
| --- | --- | --- |
| **[yuy](https://github.com/YIncg03/yuy)** | How should an AI-native creation system connect people, companions and capabilities? | Host orchestration, model adapters, MCP adapters, permission-gated capability calls, preview–accept–undo sessions and the main YuanYou ecosystem entry point |
| **[data-engine](https://github.com/YIncg03/data-engine)** | How can a work be stored as editable, rebuildable construction data? | Primitives, operators, value operators, expressions, parts, material bases, finishes, textures, seeds, registration points, recipe validation, scene construction, observation and serialization |
| **[yuy-civ](https://github.com/YIncg03/yuy-civ)** | How can process experience be recorded, exchanged with authorization and improved over time? | Goals, constraints, candidate routes, predictions, observations, criteria, feedback, version lineage, dependencies, licensing, revocation and interoperability |

In short, **yuy connects the creation system, data-engine constructs the work as editable data, and yuy-civ makes process experience understandable, reusable and evolvable**. The repositories serve the same ecosystem while keeping their code boundaries independent.

### From intent to a scene

A scene is not a one-off mesh. It is a construction recipe that remains editable: the recipe carries its seed, budgets, materials and structure; the structure combines registered **primitives (values)** with **operators (rules)** for transforms, arrays, scattering, extrusion and other operations. An **evaluator** applies operators in their declared order to produce runtime content. Separate **criteria** describe target readings, tolerances and consistency requirements for checking the result.

**YuanYou’s scene creation workflow** starts with the overall design. Creators use the site and project goals to build a greybox, settle on a layout, then refine the scene and review the finished work from multiple angles:

```text
Site and goals → greybox → spatial plan → parts → assembly → details → materials → multi-view review
```

**The open-source data-engine library** handles scene construction and editing within this workflow. Developers can register parts, material bases, finishes and textures, then use them with parameters and seeds to write scene recipes. The engine validates and evaluates recipes and builds scenes with Three.js. It supports scene inspection, object picking, versioned preview editing, and recipe serialization and deserialization.

Creators can adjust an individual instance, add a generator or extend a rule, then check the result against explicit criteria. Official and community content use the same construction model, so creators can build on official examples. See the [data-engine capability map](https://github.com/YIncg03/data-engine/blob/main/docs/capabilities.en.md) and [architecture](https://github.com/YIncg03/data-engine/blob/main/docs/architecture.md) for the implementation model.

### From experience to reusable capability

The value of a creative process is not only its final result. It also lies in **the context, why a route was chosen, what it was expected to do, what was observed, and how later contributors corrected it**. yuy-civ records these as distinct fields: goals and constraints, candidate routes and applicability, criteria, predictions, observations, evidence references and attributed feedback. Predictions remain separate from post-action observations; a correction creates a new immutable version, with lineage and dependencies available for tracing. Authorized exchange bundles can also carry revocation tombstones.

Experience can then move through a clear loop: **individual practice → deliberate sharing → review and reuse by others → attributed feedback → a new version**. Retrieval at inference time provides inspectable experience outside the model; it does not automatically change model weights. User-selected, authorized post-training is a separate path. Relevance, reliability, novelty, user acceptance, freshness and risk retain their own provenance instead of being collapsed into one score. See the [yuy-civ process protocol](https://github.com/YIncg03/yuy-civ/blob/main/docs/process-protocol.en.md) and [white paper](https://github.com/YIncg03/yuy-civ/blob/main/docs/whitepaper.md) for its mechanics.

## What this repository provides

This repository currently provides a runnable, model-agnostic **host orchestration reference implementation**. It exposes the boundaries needed by an application that wants to plug in its own model, tools, authorization system and renderer.

The entry point is [`createHarness(host)`](src/index.js). Its public behavior is covered by the source, the minimal example and the test suite:

| Capability | Public interface | Behavior |
| --- | --- | --- |
| Model requests | `requestModel(request)` | Forwards to `host.model.complete(request)` |
| MCP discovery | `listMcpTools(options)` | Forwards to `host.mcp.listTools(options)` |
| MCP calls | `callMcpTool(name, args, options)` | Forwards to `host.mcp.callTool(name, args, options)` |
| Capability invocation | `invokeCapability(request)` | Calls `permissions.authorize()` first and reaches the host callback only when it returns the boolean `true` |
| Creation session | `createCreationSession()` | Exposes `preview()`, `confirm()` and `undo()` |
| Post-processing | `postProcessor.process(rendered, options)` | Optional host adapter invoked after a successful preview |

The creation session uses a token to connect a preview to later actions. A token returned by `preview()` can be passed to `confirm()` to accept the draft or retained for `undo()` after acceptance. A denied capability stops before the host callback. See [`test/harness.test.js`](test/harness.test.js) for the tested contract.

This repository focuses on host orchestration. The integrating application supplies model and MCP transports, rendering, persistence and extension execution. Product-level capabilities can be composed through adapters and the two sibling repositories, while applications remain free to use their own rendering and post-processing chains.

## Run the example in five minutes

Requires Node.js 18 or newer. The repository has no runtime dependencies. The simulated host runs without model credentials or external services.

```sh
node examples/minimal.js
npm test
```

The example creates a host with model, MCP, permission, capability and renderer adapters, then runs a **propose → preview → accept** creation session:

```js
import { createHarness } from './src/index.js';

const harness = createHarness({
  model: { complete: async ({ prompt }) => ({ text: `Proposed change: ${prompt}` }) },
  mcp: { listTools: async () => [], callTool: async () => ({}) },
  permissions: { authorize: async () => true },
  invokeCapability: async (request) => ({ delegated: true, request }),
  renderer: {
    preview: async (draft) => ({ ok: true, token: 'revision-1', image: draft }),
    confirm: async (token) => ({ ok: true, token }),
    undo: async (token) => ({ ok: true, token }),
  },
});

const proposal = await harness.requestModel({ prompt: 'move the selected object' });
const session = harness.createCreationSession();
const preview = await session.preview({ proposal: proposal.text });
await session.confirm(preview.token);
```

Replace the adapters with your own implementations to connect the same orchestration boundary to your application. The host chooses the model source, tool transport, authorization policy, renderer and persistence strategy. yuy organizes them into a creation boundary that can be inspected and extended.

## Extension paths for developers

- **Models and agents.** Connect a local model, hosted model or custom agent through `model.complete()`.
- **Tools and MCP.** Connect files, browsers, data services, external APIs or custom tools through `listTools()` and `callTool()`.
- **Code plugins.** Let the host control loading, authorization and execution, then connect approved capabilities through `invokeCapability()`. At the product layer, an explicitly authorized plugin can add content or rules to Jiezi.
- **Rendering and post-processing.** Use Three.js, WebGL, a native engine or another renderer through `renderer`, with an optional `postProcessor` for the preview chain.
- **Editable assets.** Use [data-engine](https://github.com/YIncg03/data-engine) for rebuildable parts, materials and scene recipes instead of locking a work into a one-off mesh or image.
- **Process experience.** Use [yuy-civ](https://github.com/YIncg03/yuy-civ) to record routes, criteria, observations and feedback so later work can understand why a method applies.

## Join the community

We invite developers, scene creators, plugin authors, model engineers and researchers to build this ecosystem together. Start with an adapter, an editable asset, a reproducible workflow or a process-protocol case.

- Discuss goals, issues and design in [Issues](https://github.com/YIncg03/yuy/issues).
- Submit code, tests, adapters or documentation through [Pull Requests](https://github.com/YIncg03/yuy/pulls).
- Email [contact@yuanyou.cloud](mailto:contact@yuanyou.cloud).
- Search QQ for YuanYou’s co-creation group **1138467596** or scan the QR code below.
- Social channels: X `@YIncg03`, Xiaohongshu `qingxian_dev`, Bilibili `轻弦_dev`.

<a href="docs/assets/yuanyou-qq-group-1138467596.jpg"><img src="docs/assets/yuanyou-qq-group-1138467596.jpg" alt="YuanYou QQ group 1138467596 QR code" width="280"></a>

## License

[Apache License 2.0](LICENSE)
