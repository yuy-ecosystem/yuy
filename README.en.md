# yuy

[中文](README.md) · [English](README.en.md) · [contact@yuanyou.cloud](mailto:contact@yuanyou.cloud)

**yuy is an early AI creation Harness.** A host supplies model and MCP adapters, authorization decisions and existing capability calls. It can swap the renderer and optionally supply a post-processing provider. The [local example](examples/minimal.js) uses stand-ins for these services.

Jiezi uses the product’s existing code-plugin path. Rule and content mods are use cases for that path. The product now supports calls to Jiezi with explicit authorization. This Harness still uses a simulated host in the example and has yet to connect to the product. This library introduces no plugin package format, registry, sandbox or loader.

## The three projects

| Project | Role |
| --- | --- |
| [yuy](https://github.com/YIncg03/yuy-harness) | AI creation Harness and host adapters with replaceable Renderer and PostProcessing Provider interfaces |
| [Data Engine](https://github.com/YIncg03/data-engine) | Scene recipes that LLMs can read and edit, capability registration, materials, textures and scene construction |
| [yuy-civ](https://github.com/YIncg03/yuy-civ) | A protocol for sharing alternatives, outcomes and reasons for corrections so AI companions can refine and reuse methods |

The host chooses which libraries to combine through adapters, avoiding circular dependencies.

## Creation in YuanYou

Liuqiao Ferry in YuanYou Jiezi is an early technical demo of a streaming world. Nearby areas become interactive first, and more detail loads as you explore.

Our goal is for a creator to ask an AI companion to turn a riverside shop into a tea house, reuse woodwork from the workshop and compare seating layouts. The creator could then share the chosen layout and its recipe in the workshop. Others could try it, report narrow aisles in the community and contribute a revised layout.

## Implementation status

The initial skeleton includes:

- Host adapters for model requests and MCP tool discovery and calls.
- A permission check followed by a callback to the host's existing capability route. Calls are denied unless authorization returns the literal value true.
- A creation session that delegates preview, confirmation and undo to a host renderer, with an optional post-processing provider.
- A minimal runnable example and automated tests.

Known gaps:

- The product's existing code-plugin invocation, account binding and permission interfaces have not been provided to this repository as a stable public contract. authorize and invokeCapability are proposed host adapter boundaries. They do not claim to match a product API or create a new registry.
- Product integration must adapt the existing code-plugin path. The product owner must confirm which interface may be made public.
- No model SDK, MCP SDK, renderer, post-processing implementation, persistence layer or UI is included.
- The API is early stage. Compatibility guarantees and TypeScript declarations are not established.

## Minimal integration

Requires Node.js 18 or later. There are no runtime dependencies.

~~~sh
npm test
node examples/minimal.js
~~~

The host supplies its existing capability route and authorization decision. The names below belong only to the yuy adapter interface:

~~~js
import { createHarness } from './src/index.js';

const harness = createHarness({
  model: { complete: async (request) => ({ text: 'proposal' }) },
  mcp: {
    listTools: async () => [],
    callTool: async (name, args) => ({ name, args }),
  },
  permissions: {
    authorize: async (capability, context) =>
      hostAuthorizationCheck(capability, context),
  },
  invokeCapability: async (request) =>
    existingCodePluginCallPath(request),
  renderer: {
    preview: async (draft) => renderPreview(draft),
    confirm: async (token) => acceptDraft(token),
    undo: async (token) => undoAcceptedDraft(token),
  },
  postProcessor: {
    process: async (preview, options) => applyEffects(preview, options),
  },
});

const result = await harness.invokeCapability({
  capability: 'scene.preview',
  input: { target: 'object-1' },
});
if (!result.ok && result.error.code === 'permission-denied') {
  console.log('The host denied this call');
}

const session = harness.createCreationSession();
const preview = await session.preview({ operation: 'move', target: 'object-1' });
if (preview.ok) await session.confirm(preview.token);
~~~

The permission adapter must return the literal value true before yuy invokes the host capability callback. This minimal gate does not replace product checks for identity, permission scope, code review, account state or execution safety. The host determines authorization for MCP tool calls.

renderer.preview() may return a host-defined image reference or another preview result. yuy does not interpret images or judge visual quality. The renderer adapter defines confirmation and undo semantics. The product's real rendering path is not integrated here.

## Development and tests

~~~sh
npm test
node examples/minimal.js
~~~

Automated tests cover model and MCP adapter calls, denial without invoking the capability callback, callback order after authorization, and delegation of preview, post-processing, confirmation and undo. Tests use controlled host doubles. They do not represent product integration or real model and MCP service acceptance.

## Contributing

We’d love to hear where you got stuck connecting a host. A minimal example helps us improve the interface together.

Email [contact@yuanyou.cloud](mailto:contact@yuanyou.cloud), search QQ for YuanYou group `1138467596`, or scan the code to join.

<a href="docs/assets/yuanyou-qq-group-1138467596.jpg"><img src="docs/assets/yuanyou-qq-group-1138467596.jpg" alt="YuanYou QQ group 1138467596 QR code" width="280"></a>

## License

[Apache License 2.0](LICENSE).
