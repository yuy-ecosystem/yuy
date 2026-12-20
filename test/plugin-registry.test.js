import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createHarness, createPluginRegistry } from 'yuy';


function makeHost(overrides = {}) {
  return {
    model: { complete: async (request) => request },
    mcp: { listTools: async () => [], callTool: async () => ({}) },
    permissions: { authorize: async () => true },
    invokeCapability: async () => ({ ok: true }),
    renderer: { preview: async (draft) => draft, confirm: async () => ({ ok: true }), undo: async () => ({ ok: true }) },
    ...overrides,
  };
}

test('插件登记、列举、替换和注销', () => {
  const registry = createPluginRegistry({ permissions: { authorize: async () => true } });
  assert.deepEqual(registry.register({ id: 'sample', version: '1.0.0', capabilities: ['shape.create'], run() {} }), {
    id: 'sample', version: '1.0.0', capabilities: ['shape.create'],
  });
  assert.deepEqual(registry.list(), [{ id: 'sample', version: '1.0.0', capabilities: ['shape.create'] }]);
  registry.register({ id: 'sample', version: '2.0.0', capabilities: ['shape.edit'], run() {} });
  assert.deepEqual(registry.list()[0].capabilities, ['shape.edit']);
  assert.equal(registry.unregister('sample'), true);
  assert.equal(registry.unregister('sample'), false);
  assert.deepEqual(registry.list(), []);
});

test('校验插件清单并隔离能力列表', () => {
  const registry = createPluginRegistry({ permissions: { authorize: async () => true } });
  for (const manifest of [null, {}, { id: 'x', version: '1', capabilities: [], run: null },
    { id: 'x', version: '1', capabilities: [''], run() {} }]) {
    assert.throws(() => registry.register(manifest), TypeError);
  }
  const capabilities = ['shape.create'];
  const listed = registry.register({ id: 'sample', version: '1', capabilities, run() {} });
  capabilities.push('shape.delete');
  assert.deepEqual(listed.capabilities, ['shape.create']);
  assert.equal(Object.isFrozen(listed.capabilities), true);
});

test('授权后仅执行登记过的能力', async () => {
  const events = [];
  const registry = createPluginRegistry({ permissions: {
    async authorize(capability, request) { events.push(['authorize', capability, request]); return true; },
  } });
  registry.register({
    id: 'sample', version: '1', capabilities: ['shape.create'],
    async run(context) { events.push(['run', context]); return { ok: true, value: context.input }; },
  });
  assert.deepEqual(await registry.invoke({ pluginId: 'sample', capability: 'shape.create', input: 7 }), { ok: true, value: 7 });
  assert.deepEqual(events.map(([kind]) => kind), ['authorize', 'run']);
  assert.equal(events[0][2].input, 7);
  assert.deepEqual(await registry.invoke({ pluginId: 'missing', capability: 'shape.create' }), {
    ok: false, error: { code: 'plugin-not-found', pluginId: 'missing' },
  });
  assert.deepEqual(await registry.invoke({ pluginId: 'sample', capability: 'shape.delete' }), {
    ok: false, error: { code: 'capability-not-found', pluginId: 'sample', capability: 'shape.delete' },
  });
});

test('拒绝授权和插件异常返回稳定错误', async () => {
  let runs = 0;
  const registry = createPluginRegistry({ permissions: { authorize: async () => false } });
  registry.register({ id: 'sample', version: '1', capabilities: ['shape.create'], run() { runs += 1; } });
  assert.deepEqual(await registry.invoke({ pluginId: 'sample', capability: 'shape.create' }), {
    ok: false, error: { code: 'permission-denied', capability: 'shape.create' },
  });
  assert.equal(runs, 0);

  const failing = createPluginRegistry({ permissions: { authorize: async () => true } });
  failing.register({ id: 'sample', version: '1', capabilities: ['shape.create'], run() { throw new Error('private detail'); } });
  assert.deepEqual(await failing.invoke({ pluginId: 'sample', capability: 'shape.create' }), {
    ok: false, error: { code: 'plugin-execution-failed', pluginId: 'sample', capability: 'shape.create' },
  });
});

test('宿主可选接入插件并保留创作流程', async () => {
  const host = makeHost();
  assert.equal('listPlugins' in createHarness(host), false);
  const plugins = createPluginRegistry({ permissions: host.permissions });
  plugins.register({ id: 'sample', version: '1', capabilities: ['shape.create'], run: async ({ input }) => ({ ok: true, input }) });
  const harness = createHarness(makeHost({ plugins, postProcessor: { process: async (preview) => ({ ...preview, processed: true }) } }));
  assert.deepEqual(harness.listPlugins(), [{ id: 'sample', version: '1', capabilities: ['shape.create'] }]);
  assert.deepEqual(await harness.invokePlugin({ pluginId: 'sample', capability: 'shape.create', input: 9 }), { ok: true, input: 9 });
  assert.deepEqual(await harness.invokeCapability({ capability: 'legacy' }), { ok: true });
  assert.deepEqual(await harness.createCreationSession().preview({ draft: true }), {
    ok: true, preview: { draft: true, processed: true }, token: null,
  });
});

test('等待授权时注销或替换插件，旧请求均不执行', async () => {
  let runs = 0;
  const plugins = createPluginRegistry({ authorize: async () => true });
  const manifest = { id: 'a', version: '1', capabilities: ['edit'], run() { runs++; } };
  for (const replace of [false, true]) {
    plugins.register(manifest);
    const pending = plugins.invoke({ pluginId: 'a', capability: 'edit' });
    if (replace) plugins.register({ ...manifest, version: '2' });
    else plugins.unregister('a');
    assert.deepEqual(await pending, { ok: false, error: { code: 'plugin-not-found', pluginId: 'a' } });
  }
  assert.equal(runs, 0);
});

test('授权期间修改原请求无法改变目标，真值字符串也不能放行', async () => {
  let allowed = 'true';
  const plugins = createPluginRegistry({ permissions: { authorize: async () => allowed } });
  let runs = 0;
  for (const id of ['a', 'b']) {
    plugins.register({ id, version: '1', capabilities: ['edit'], run({ input }) { runs++; return [id, input]; } });
  }
  const request = { pluginId: 'a', capability: 'edit', input: 1 };
  assert.deepEqual(await plugins.invoke(request), { ok: false, error: { code: 'permission-denied', capability: 'edit' } });
  assert.equal(runs, 0);
  allowed = true;
  const pending = plugins.invoke(request);
  request.pluginId = 'b';
  request.input = 2;
  assert.deepEqual(await pending, ['a', 1]);
});
