# yuy

[English](README.md) · **简体中文**

[源码入口](src/index.js) · [最小示例](examples/minimal.js) · [参与共创](#参与共创)

> **把人的目标变成可以协作、编辑、验证、撤回并继续复用的创作过程。**

**yuy 是元悠的主要开源项目、产品能力集合、生态集散地和开发入口。** 元悠把个人 AI、用户选择的模型、平台 RAG、MCP 与工具、Skill、工作流、经授权的代码插件、社区内容和持续可编辑世界组织为同一套产品体系。人提出目标、选择方法并决定采用哪些结果，AI 伙伴负责检索、编排、执行和复盘，作品与过程经验持续积累，开发者和社区再把这些成果扩展成新的工具、内容、规则和方法。

```text
表达目标 → 伙伴编排模型与工具 → 构建可编辑结果 → 预览与观察
        → 用户采用或撤回 → 保存为作品与过程经验 → 社区复用与反馈
```

## 为什么需要 yuy

持续完成创作，需要目标、权限、模型、工具、草稿、预览、版本和反馈共同工作。YUY 已经把这些环节组织成完整产品流程：AI 从社区和个人空间检索能力，按权限调用模型、工具、插件、Skill 和工作流，生成可预览、可验证、可撤回、可继续编辑的结果，并把作品、步骤和经验沉淀为下一次创作可以复用的基础。

这也是元悠推动 **Token 平权** 和 AI 原生生态的基础。可复用的工作流、构件、插件、规则和方法减少重复推理与试错，用户能够按自己的需求选择模型和能力组合；已经验证的过程可以被社区搜索、取用、修改和继续演化，让后来者把推理预算花在新的决定上。

元悠的底层主线是**现实到机器世界的可执行映射**：现实观测提供校准依据，数据引擎用原语、算子、配方、状态和判据表达对象、关系、规则与变化，元悠原生运行时在这层表达上完成结构化上下文、推理状态、低秩与稀疏复用、局部求值和世界状态回写。渲染与仿真把机器世界变成人可以观察、操作和纠偏的连续体验，模型、工具、插件和现实流程都通过同一数据层协作。

## 一套产品，贯通伙伴、创作与世界

- **个人 AI 与能力选择。** AI 伙伴围绕用户目标工作，按任务选择模型，通过 MCP 发现和调用工具，把经授权的代码插件纳入工作流。用户保留对数据、权限、执行范围和结果采用的控制。
- **从目标到持续可编辑的作品。** 创作贯通意图、提案、工具执行、观察预览、修改采用、版本保存和撤回。文字、规则、资产及世界状态可以持续修订，构造数据与方法经验分别沉淀，供人和 AI 继续使用。
- **芥子的双重视角。** 芥子承载持续可编辑的世界。用户可以在上帝视角创造地形、建筑、环境与规则，也可以切换沉浸视角，进入世界探索、生活并与 AI 伙伴互动。建筑、家具、美术资产和交互对象通过统一登记通道进入世界，能够自由装配、删减、重构和复用。
- **从内容扩展到运行机制。** 官方内容、用户内容和插件共用同一套内容与登记通道。代码插件可以扩展规则、玩法、物理过程、角色行为、交互系统、原生运行时、渲染器和后处理链，形成开放的模组生态；内容创作者和底层开发者在同一体系中协作。
- **社区共创、AI 自进化与社会化。** 创作者分享作品、构件、插件、Skill、工作流和方法。AI 通过工具结果、真实读回、步骤归因与用户反馈修订经验，在来源、许可、信任和撤回约束下交换和复用文化；元认知调节方法选择和验证投入，社会化机制让合作、协商、信任和新方法传播进入持续成长循环。

用户可从个人 AI、社区内容和芥子创作进入，开发者可从模型适配、工具、资产、插件、Skill、工作流、数据引擎或原生运行时进入。它们共同构成一个可以使用、创造、复用和持续演化的 AI 原生态。

## 三个开源库的分工

| 仓库 | 技术定位 | 在产品中的职责 |
| --- | --- | --- |
| **[yuy](https://github.com/yuy-ecosystem/yuy)** | 主要开源项目、产品能力集合、生态集散地和开发入口 | 贯通个人 AI、模型与工具、授权插件、创作、可编辑世界和社区共创 |
| **[data-engine](https://github.com/yuy-ecosystem/data-engine)** | 现实到机器世界的可执行数据映射与原生运行时基础 | 以原语、算子、配方、状态和判据承载可编辑世界，并支撑结构化上下文、推理状态和资源复用 |
| **[yuy-civ](https://github.com/yuy-ecosystem/yuy-civ)** | AI 自进化、元认知、协作与社会化演化机制 | 贯通经验复用、步骤归因、策略变异、信任治理和群体文化传播 |

三个仓库彼此独立，也可以组合为从创作、保存到成长的完整生态。

## 代码入口与可运行最小实现

[`createHarness(host)`](src/index.js) 提供模型无关的宿主边界，下面的接口展示模型、工具、授权和创作会话怎样接入应用。

| 能力 | 公开接口 | 作用 |
| --- | --- | --- |
| 模型调用 | `requestModel(request)` | 调用宿主的 `model.complete(request)` |
| MCP 发现 | `listMcpTools(options)` | 调用宿主的 `mcp.listTools(options)` |
| MCP 调用 | `callMcpTool(name, args, options)` | 调用宿主的 `mcp.callTool(name, args, options)` |
| 能力授权与执行 | `invokeCapability(request)` | 先调用 `permissions.authorize()`，严格返回 `true` 才执行能力回调 |
| 创作会话 | `createCreationSession()` | 提供 `preview()`、`confirm()` 和 `undo()`，用令牌关联同一变更 |
| 后处理 | `postProcessor.process(rendered, options)` | 在预览成功后接入可选后处理器 |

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

把 `model`、`mcp`、`permissions`、`renderer` 和能力回调换成你的实现，就可以接入自己的应用。若要保存可重建的构件和场景，配合 [data-engine](https://github.com/yuy-ecosystem/data-engine)；若要接入方法选择、反馈归因与经验演化，配合 [yuy-civ](https://github.com/yuy-ecosystem/yuy-civ)。

## 参与共创

欢迎开发者、场景创作者、插件作者、模型工程师和研究者共同维护这个生态。可以从适配器、可编辑构件、可复核工作流、过程协议案例或文档改进开始。

- 在 [Issues](https://github.com/yuy-ecosystem/yuy/issues) 讨论目标、问题和设计。
- 通过 [Pull Requests](https://github.com/yuy-ecosystem/yuy/pulls) 提交代码、测试、适配器或文档。
- 邮箱：[contact@yuanyou.cloud](mailto:contact@yuanyou.cloud)。
- QQ 搜索元悠共创群 **1138467596**，或扫描二维码加入。
- 社交入口：X `@YIncg03`、小红书 `qingxian_dev`、B 站 `轻弦_dev`。

<a href="docs/assets/yuanyou-qq-group-1138467596.jpg"><img src="docs/assets/yuanyou-qq-group-1138467596.jpg" alt="元悠 QQ 群 1138467596 二维码" width="280"></a>

## 公开代码范围

公开代码包含 `createHarness(host)` 宿主编排、插件 manifest 登记器（登记、列举、注销和授权后的调用）、模型与 MCP 接口、创作会话、预览/确认/撤回链路、最小示例与测试。YUY 以统一宿主边界承接模型、工具、权限、渲染、后处理、持久化和社区能力，开发者可以替换具体实现并把自己的能力接入完整生态。

## 许可证

[MIT License](LICENSE)
