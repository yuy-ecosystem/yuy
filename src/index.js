export { createPluginRegistry } from './plugin-registry.js';

function requireMethod(target, method, label) {
  if (!target || typeof target[method] !== 'function') {
    throw new TypeError(`${label} must provide ${method}()`);
  }
}

/**
 * 宿主可通过 host.plugins 接入插件登记器，加载与隔离由宿主负责。
 *
 * @param {object} host
 */
export function createHarness(host) {
  requireMethod(host?.model, 'complete', 'model adapter');
  requireMethod(host?.mcp, 'listTools', 'MCP adapter');
  requireMethod(host?.mcp, 'callTool', 'MCP adapter');
  requireMethod(host?.permissions, 'authorize', 'permission adapter');
  requireMethod(host, 'invokeCapability', 'capability adapter');
  requireMethod(host?.renderer, 'preview', 'renderer adapter');
  requireMethod(host?.renderer, 'confirm', 'renderer adapter');
  requireMethod(host?.renderer, 'undo', 'renderer adapter');
  if (host.plugins !== undefined) {
    requireMethod(host.plugins, 'list', 'plugin registry');
    requireMethod(host.plugins, 'invoke', 'plugin registry');
  }

  const harness = {
    requestModel(request) {
      return host.model.complete(request);
    },
    listMcpTools(options) {
      return host.mcp.listTools(options);
    },
    callMcpTool(name, args, options) {
      return host.mcp.callTool(name, args, options);
    },
    async invokeCapability(request) {
      const allowed = await host.permissions.authorize(request?.capability, request);
      if (allowed !== true) {
        return { ok: false, error: { code: 'permission-denied', capability: request?.capability } };
      }
      return host.invokeCapability(request);
    },
    ...(host.plugins ? {
      listPlugins() {
        return host.plugins.list();
      },
      invokePlugin(request) {
        return host.plugins.invoke(request);
      },
    } : {}),
    createCreationSession() {
      let pendingToken = null;
      return Object.freeze({
        async preview(draft, options) {
          const rendered = await host.renderer.preview(draft);
          if (rendered?.ok === false) return rendered;
          const result = host.postProcessor
            ? await host.postProcessor.process(rendered, options)
            : rendered;
          if (result?.ok === false) return result;
          pendingToken = result?.token ?? rendered?.token ?? null;
          return { ok: true, preview: result, token: pendingToken };
        },
        async confirm(token = pendingToken) {
          if (!token) return { ok: false, error: { code: 'preview-required' } };
          const result = await host.renderer.confirm(token);
          if (result?.ok !== false) pendingToken = null;
          return result;
        },
        async undo(token) {
          const target = token ?? pendingToken;
          if (!target) return { ok: false, error: { code: 'undo-target-required' } };
          const result = await host.renderer.undo(target);
          if (result?.ok !== false && target === pendingToken) pendingToken = null;
          return result;
        },
      });
    },
  };
  return Object.freeze(harness);
}
