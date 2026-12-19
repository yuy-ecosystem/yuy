import assert from 'node:assert/strict';
import { createHarness } from '../src/index.js';

const calls = [];
const host = {
  model: { async complete(request) { calls.push(['model', request]); return { text: 'draft' }; } },
  mcp: {
    async listTools() { calls.push(['list']); return [{ name: 'clock' }]; },
    async callTool(name, args) { calls.push(['mcp', name, args]); return { content: 'ok' }; },
  },
  permissions: { async authorize(capability) { calls.push(['permission', capability]); return capability === 'world.write'; } },
  invokeCapability: async (request) => { calls.push(['capability', request]); return { ok: true }; },
  renderer: {
    async preview(draft) { calls.push(['preview', draft]); return { ok: true, token: 'rev-1', image: 'preview-reference' }; },
    async confirm(token) { calls.push(['confirm', token]); return { ok: true, token }; },
    async undo(token) { calls.push(['undo', token]); return { ok: true, token }; },
  },
  postProcessor: { async process(preview) { calls.push(['post', preview.token]); return preview; } },
};

const harness = createHarness(host);
assert.deepEqual(await harness.requestModel({ prompt: 'shape' }), { text: 'draft' });
assert.deepEqual(await harness.listMcpTools(), [{ name: 'clock' }]);
await harness.callMcpTool('clock', { zone: 'UTC' });

const denied = await harness.invokeCapability({ capability: 'account.write', input: { op: 'save' } });
assert.equal(denied.error.code, 'permission-denied');
assert.equal(calls.some(([kind]) => kind === 'capability'), false);

const allowed = await harness.invokeCapability({ capability: 'world.write', input: { op: 'preview' } });
assert.deepEqual(allowed, { ok: true });

const session = harness.createCreationSession();
const preview = await session.preview({ operation: 'move', target: 'object-1' });
assert.equal(preview.token, 'rev-1');
assert.deepEqual(await session.confirm(), { ok: true, token: 'rev-1' });
assert.deepEqual(await session.undo('rev-1'), { ok: true, token: 'rev-1' });
assert.deepEqual(calls.slice(-4).map(([kind]) => kind), ['preview', 'post', 'confirm', 'undo']);
console.log('PASS host adapter, permission denial, and creation-session delegation');
