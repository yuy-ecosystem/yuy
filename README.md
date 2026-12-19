# yuy

[中文](README.md) · [English](README.en.md) · [contact@yuanyou.cloud](mailto:contact@yuanyou.cloud)

**yuy 是面向 AI 创作的早期 Harness 骨架。** 宿主提供模型与 MCP 适配器、授权决策和已有能力的调用回调，可以更换渲染器，按需接入后处理提供方。[本地示例](examples/minimal.js)用替身演示这些接口。

芥子沿用产品现有的代码插件调用路径。规则模组和内容模组是这条路径的使用场景，产品侧现已支持在明确授权后调用芥子。这个 Harness 尚未接入产品，示例使用模拟宿主。本库不新增插件包格式、登记表、沙盒或加载器。

## 三个项目的边界

| 项目 | 职责 |
| --- | --- |
| [yuy](https://github.com/YIncg03/yuy-harness) | AI 创作 Harness 与宿主适配，提供可替换的 Renderer 和 PostProcessing Provider 接口 |
| [数据引擎](https://github.com/YIncg03/data-engine) | LLM 可读写的场景配方、能力登记、材质、纹理与场景构建 |
| [yuy-civ](https://github.com/YIncg03/yuy-civ) | 用过程协议记录和交换备选做法、结果与纠正依据，让 AI 伙伴能复用和改进经验 |

宿主按需通过适配器组合各库，避免循环依赖。

## 元悠平台的创作愿景

元悠芥子中的柳桥渡口目前是早期流式世界技术演示。近处的环境先开放交互，随着探索逐步加载细节。

我们设想，创作者告诉 AI 伙伴要把沿河铺子改成茶馆，沿用工坊里的木作，再比较几种桌椅布局。选定方案后，创作者可以把布局和配方一起分享到工坊。其他人试用后，可以在社区指出哪些过道太窄，带着改进方案一起修改。

## 当前实现情况

已有最小骨架：

- 模型请求和 MCP 工具发现、调用的宿主适配接口。
- 宿主授权检查与既有能力调用回调的串接。授权不是严格的 true 时拒绝调用。
- 创作会话将预览、确认、撤销委托给宿主渲染器，可选接入后处理提供方。
- 一个最小运行示例和自动测试。

待完善与缺口：

- 产品现有代码插件调用、账号绑定和权限判定接口没有以稳定公开契约交给此仓库。authorize 与 invokeCapability 是待宿主集成的抽象边界，不能据此推断产品 API，也不构成新登记口。
- 产品集成方需要在现有代码插件路径中实现适配，并由产品所有者确认允许公开的接口范围。
- 不包含模型 SDK、MCP SDK、渲染器、后处理实现、持久化或 UI。
- API 处于早期阶段，兼容性与 TypeScript 类型声明尚未建立。

## 最小接入示例

需要 Node.js 18 或更高版本。项目没有运行时依赖。

~~~sh
npm test
node examples/minimal.js
~~~

宿主提供现有能力调用路径与授权决策。下面的名称只属于 yuy 的适配接口：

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
  console.log('宿主拒绝了这次调用');
}

const session = harness.createCreationSession();
const preview = await session.preview({ operation: 'move', target: 'object-1' });
if (preview.ok) await session.confirm(preview.token);
~~~

授权适配器必须返回严格的 true 才会进入宿主已有能力调用回调。这个最小门槛不替代产品的身份、授权范围、代码审阅、账号状态或执行安全检查。MCP 工具调用的具体授权由宿主决定。

renderer.preview() 可返回宿主定义的图像引用或其他预览结果。yuy 不解释图像，也不判断视觉质量。确认和撤销语义由渲染器适配器实现。产品真实渲染链路尚未接入本仓库。

## 开发与测试

~~~sh
npm test
node examples/minimal.js
~~~

自动测试覆盖模型与 MCP 适配调用、授权拒绝时能力回调未被调用、授权后回调顺序，以及预览、后处理、确认和撤销委托。测试使用受控宿主替身，不代表产品集成或真实模型、MCP 服务验收。

## 参与共创

欢迎分享你接入宿主时遇到的问题。一个最小示例就能帮助我们一起改进接口。

请写信至 [contact@yuanyou.cloud](mailto:contact@yuanyou.cloud)，或在 QQ 搜索元悠群 `1138467596`，也可以扫码加入。

<a href="docs/assets/yuanyou-qq-group-1138467596.jpg"><img src="docs/assets/yuanyou-qq-group-1138467596.jpg" alt="元悠 QQ 群 1138467596 二维码" width="280"></a>

## 许可证

[Apache License 2.0](LICENSE)。
