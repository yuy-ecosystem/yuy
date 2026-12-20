function requireAuthorize(permissions) {
  if (typeof permissions?.authorize !== 'function') {
    throw new TypeError('permission adapter must provide authorize()');
  }
}

function validateManifest(manifest) {
  if (!manifest || typeof manifest !== 'object') {
    throw new TypeError('plugin manifest must be an object');
  }
  if (typeof manifest.id !== 'string' || manifest.id.trim() === '') {
    throw new TypeError('plugin manifest id must be a non-empty string');
  }
  if (typeof manifest.version !== 'string' || manifest.version.trim() === '') {
    throw new TypeError('plugin manifest version must be a non-empty string');
  }
  if (!Array.isArray(manifest.capabilities) ||
      [...manifest.capabilities].some((capability) => typeof capability !== 'string' || capability.trim() === '')) {
    throw new TypeError('plugin manifest capabilities must be an array of non-empty strings');
  }
  if (typeof manifest.run !== 'function') {
    throw new TypeError('plugin manifest must provide run()');
  }
}

function publicManifest(plugin) {
  return Object.freeze({
    id: plugin.id,
    version: plugin.version,
    capabilities: Object.freeze([...plugin.capabilities]),
  });
}

/** 在进程内登记插件，每次调用都等待授权。 */
export function createPluginRegistry(options = {}) {
  const permissions = options?.authorize
    ? options
    : options?.permissions;
  requireAuthorize(permissions);
  const plugins = new Map();

  return Object.freeze({
    register(manifest) {
      validateManifest(manifest);
      const plugin = {
        id: manifest.id,
        version: manifest.version,
        capabilities: [...new Set(manifest.capabilities)],
        run: manifest.run,
      };
      plugins.set(plugin.id, plugin);
      return publicManifest(plugin);
    },
    list() {
      return [...plugins.values()].map(publicManifest);
    },
    unregister(id) {
      return plugins.delete(id);
    },
    async invoke(request) {
      const call = Object.freeze({ ...request });
      const { pluginId, capability, input } = call;
      const plugin = plugins.get(pluginId);
      const allowed = await permissions.authorize(capability, call);
      if (allowed !== true) {
        return { ok: false, error: { code: 'permission-denied', capability } };
      }

      // 授权等待期间发生注销或替换时，旧授权不能转交新插件。
      if (!plugin || plugins.get(pluginId) !== plugin) {
        return { ok: false, error: { code: 'plugin-not-found', pluginId } };
      }
      if (!plugin.capabilities.includes(capability)) {
        return {
          ok: false,
          error: { code: 'capability-not-found', pluginId: plugin.id, capability },
        };
      }

      try {
        return await plugin.run({ capability, input, plugin: publicManifest(plugin) });
      } catch {
        return {
          ok: false,
          error: { code: 'plugin-execution-failed', pluginId: plugin.id, capability },
        };
      }
    },
  });
}
