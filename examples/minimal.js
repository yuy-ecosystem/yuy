import { createHarness } from '../src/index.js';

const harness = createHarness({
  model: { complete: async ({ prompt }) => ({ text: `Proposed change: ${prompt}` }) },
  mcp: { listTools: async () => [], callTool: async () => ({}) },
  permissions: { authorize: async () => true },
  // The host connects this callback to its existing code-plugin route.
  invokeCapability: async (request) => ({ delegated: true, request }),
  renderer: {
    preview: async (draft) => ({ ok: true, token: 'example-revision', image: draft }),
    confirm: async (token) => ({ ok: true, token }),
    undo: async (token) => ({ ok: true, token }),
  },
});

const proposal = await harness.requestModel({ prompt: 'move the selected object' });
const session = harness.createCreationSession();
const preview = await session.preview({ proposal: proposal.text });
console.log(preview);
console.log(await session.confirm(preview.token));
