# yuy

[English](README.en.md) · [源码入口](src/index.js) · [最小示例](examples/minimal.js) · [参与共创](#参与共创)

> **把人的目标变成可以协作、编辑、验证、撤回并继续复用的创作过程。**

**yuy** 是元悠 AI 原生创作平台的主开源项目、生态入口和宿主编排参考实现。它把用户选择的模型、MCP 工具、经授权的代码能力、渲染器和可编辑作品接到同一条创作链路中。元悠的产品方向覆盖个人 AI、模型选择、工具调用、持续可编辑世界、插件生态、社区协作和 AI 成长。yuy 公开的是承接这些能力的宿主边界与最小实现，具体产品服务、账号、云端存储和未公开模块仍由接入应用提供。

```text
表达目标 → 伙伴编排模型与工具 → 构建可编辑结果 → 预览与观察
        → 用户采用或撤回 → 保存为作品与过程经验 → 社区复用与反馈
```

## 为什么需要 yuy

生成一段答案很容易，持续完成一项创作却需要目标、权限、工具、草稿、预览、版本和反馈共同工作。yuy 把“可继续工作的过程”作为 AI 原生创作的基本单位，让宿主可以替换模型与工具，让用户在采用前检查结果，让开发者通过明确的授权边界接入插件和运行时能力。

这也是元悠推动 **Token 平权** 和 AI 原生生态的工程基础。经过检查的工作流、构件和方法可以被下一位创作者继续使用，降低重复推理和重复试错的成本。更长远的方向，是把数字世界中可构造、可协作、可验证的成果逐步带入现实世界。

## 元悠中的综合体验

芥子是元悠的可编辑 3D 世界示例。用户可以用“上帝”视角创造和修改环境与规则，也可以代入世界探索、生活并与 AI 伙伴互动。建筑、家具、美术资产和交互对象可以登记、装配、删减和继续改造。经授权的代码插件可以增加玩法、物理过程、角色行为和交互系统，形成类似 Minecraft 模组的开放创作生态。深度开发通过宿主接口扩展运行时、渲染和后处理。

AI 参与创作时，产品希望形成一条可检查的链路：**意图 → 工具执行 → 观察预览 → 修改采用 → 保存复用**。yuy 公开的模型、MCP、权限和预览会话接口可以承接这条链路，具体应用仍需提供自己的模型服务、工具传输、渲染器和持久化策略。芥子首发内容是可拆改的技术演示和创作示例，官方内容与用户内容走同一套创作与登记通道，长期世界由用户、开发者和社区共同完善。

## 三个开源库的分工

| 仓库 | 负责的问题 | 公开范围 |
| --- | --- | --- |
| **[yuy](https://github.com/YIncg03/yuy)** | AI 原生创作如何连接人、伙伴和能力 | 宿主编排参考实现、模型适配、MCP 适配、权限门控能力调用、预览—采用—撤回会话 |
| **[data-engine](https://github.com/YIncg03/data-engine)** | 作品如何成为可编辑、可重建的数据 | 配方、登记口、构件与材质、场景构建、观察选取、序列化和扩展指南 |
| **[yuy-civ](https://github.com/YIncg03/yuy-civ)** | 方法经验如何被记录、反馈、授权交换和演化 | 过程记录与交换 Schema、版本沿革、反馈、撤回和离线互操作示例 |

yuy 负责把系统接起来，data-engine 负责把作品构造成可编辑数据，yuy-civ 负责让过程经验能够被理解、复用和继续修订。三个仓库彼此独立，也可以组合成完整的创作生态。

## 本仓库提供什么

入口是 [`createHarness(host)`](src/index.js)。当前公开代码包含一个模型无关的宿主边界和测试、最小示例共同证明的接口：

| 能力 | 公开接口 | 作用 |
| --- | --- | --- |
| 模型调用 | `requestModel(request)` | 调用宿主的 `model.complete(request)` |
| MCP 发现 | `listMcpTools(options)` | 调用宿主的 `mcp.listTools(options)` |
| MCP 调用 | `callMcpTool(name, args, options)` | 调用宿主的 `mcp.callTool(name, args, options)` |
| 能力授权与执行 | `invokeCapability(request)` | 先调用 `permissions.authorize()`，严格返回 `true` 才执行能力回调 |
| 创作会话 | `createCreationSession()` | 提供 `preview()`、`confirm()` 和 `undo()`，用令牌关联同一变更 |
| 后处理 | `postProcessor.process(rendered, options)` | 在预览成功后接入可选后处理器 |

公开实现聚焦宿主编排。插件加载、沙箱、模型传输、渲染、持久化、账号和社区服务由接入应用决定。文档中描述的完整产品能力是生态方向，不能等同于本仓库已经包含全部产品源码。

## 五分钟运行

需要 Node.js 18 或更高版本。本仓库无运行时依赖，也不需要模型密钥或外部服务。

```sh
node examples/minimal.js
npm test
```

最小示例用模拟宿主完成“生成提议 → 预览 → 采用”，并展示模型、MCP、权限、能力调用、渲染和撤回如何接入：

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

把 `model`、`mcp`、`permissions`、`renderer` 和能力回调换成你的实现，就可以接入自己的应用。若要保存可重建的构件和场景，配合 [data-engine](https://github.com/YIncg03/data-engine)；若要记录路线、判据、观察和反馈，配合 [yuy-civ](https://github.com/YIncg03/yuy-civ)。

## 参与共创

欢迎开发者、场景创作者、插件作者、模型工程师和研究者共同维护这个生态。可以从适配器、可编辑构件、可复核工作流、过程协议案例或文档改进开始。

- 在 [Issues](https://github.com/YIncg03/yuy/issues) 讨论目标、问题和设计。
- 通过 [Pull Requests](https://github.com/YIncg03/yuy/pulls) 提交代码、测试、适配器或文档。
- 邮箱：[contact@yuanyou.cloud](mailto:contact@yuanyou.cloud)。
- QQ 搜索元悠共创群 **1138467596**，或扫描二维码加入。
- 社交入口：X `@YIncg03`、小红书 `qingxian_dev`、B 站 `轻弦_dev`。

<a href="docs/assets/yuanyou-qq-group-1138467596.jpg"><img src="docs/assets/yuanyou-qq-group-1138467596.jpg" alt="元悠 QQ 群 1138467596 二维码" width="280"></a>

## 许可证

[Apache License 2.0](LICENSE)
