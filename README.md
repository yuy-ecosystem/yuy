# yuy

[English](README.en.md) · [源代码](src/index.js) · [最小示例](examples/minimal.js) · [参与共创](#参与共创)

> **把人说出的目标，变成可协作、可编辑、可验证、可复用的创造过程。**

**yuy** 是元悠综合 AI 原生创作平台的主开源项目、生态集散地与开发入口。它面向的不是又一个聊天窗口，而是一条从目标到作品、从作品到经验、再从经验回到下一次创造的完整通路。

你可以用自己的话描述目标，让 AI 伙伴协同调用模型、MCP 工具和经授权的代码能力，把结果交给你预览、修改、采用和撤销。作品可以进入芥子这样的可编辑世界，也可以作为构件、技能、玩法或过程经验进入社区，供下一位创作者继续使用和改造。

```text
用户目标
   ↓
AI 伙伴理解与编排
   ↓
模型 · MCP 工具 · 经授权的代码扩展
   ↓
构建 · 预览 · 后处理 · 采用 · 撤销
   ↓
可编辑作品与可追溯经验
   ↓
社区复用、反馈与持续演化
```

## 为什么需要 yuy

传统软件把创作拆成一组互不相通的工具。用户需要先学习工具，再学习格式，再学习工作流，最后还要自己判断结果是否真的可用。AI 让生成变快，却没有自动解决这些断裂。一个模型可以给出答案，作品要能够继续编辑、经过验证、交给别人复用，仍然需要统一的宿主、能力入口和过程边界。

yuy 的核心判断是：**AI 原生创作的基本单位不是一段回答，而是一个可继续工作的过程。** 这个过程需要同时保留目标、能力、权限、草稿、预览、采用结果和可撤销关系。这样，用户得到的是可以继续生长的作品，开发者得到的是可替换的宿主边界，社区得到的是能够复用和改进的能力资产。

这也是元悠推动 **Token 平权** 和 AI 原生生态的基础。一次被验证的工作流可以成为下一次创作的起点，减少重复推理和重复试错，让不同预算、不同模型和不同技术背景的人都能参与同一套创造系统。更长期的方向，是把数字世界中的构造、协作和验证逐步延伸到现实世界。

## 一条完整的创作闭环

在元悠产品层，用户可以沿着下面的路径工作：

1. **表达目标**。用户描述想要的结果，不必先掌握提示词、引擎接口或场景格式。
2. **伙伴编排能力**。AI 伙伴选择合适的模型、工具、技能、构件和工作流，必要时请求用户授权。
3. **构建可编辑结果**。作品以能够继续修改的结构保存，而不是只留下不可编辑的最终图片或一次性输出。
4. **预览与验收**。用户可以观察结果、提出修改、比较版本，并在确认后采用，必要时撤销已采用的变更。
5. **分享与复用**。作品、构造方法和验证经验可以进入工坊、元碎片或社区，成为下一位创作者的起点。
6. **反馈与演化**。新的使用结果、纠正和适用条件继续沉淀，推动能力和经验向下一轮创作传递。

**芥子**是元悠产品中的可编辑 3D 世界。它的意义不是提供一张固定场景，而是让构件、材质、规则、玩法和伙伴能力能够在同一世界中继续组合。当前芥子属于构建初期的技术可行性演示，首发示例用于展示流式世界、可编辑构件和 AI 协作的方向。世界的持续完善依赖更多创作者、插件作者和引擎开发者共同完成。

## 三个开源库如何协作

三个仓库各自承担一层职责，可以独立使用，也可以组合成完整的创作生态。

| 仓库 | 关注的问题 | 主要内容 |
| --- | --- | --- |
| **[yuy](https://github.com/YIncg03/yuy)** | AI 原生创作如何连接用户、伙伴和能力 | 宿主编排参考实现、模型适配、MCP 工具适配、权限门控能力调用、预览—采用—撤销会话，以及元悠生态的统一入口 |
| **[data-engine](https://github.com/YIncg03/data-engine)** | 作品如何保存为可编辑、可重建的构造数据 | 原语、算子、值算子、表达式、构件、材质基底、做工、纹理、种子、登记口、配方校验、场景构建、观察拾取和序列化读回 |
| **[yuy-civ](https://github.com/YIncg03/yuy-civ)** | 经验如何被记录、反馈、授权交换并继续演化 | 目标、约束、候选路线、预测、观察、判据、反馈、版本沿革、依赖、许可、撤回和跨客户端互操作 |

关系可以概括为：**yuy 负责把创作系统接起来，data-engine 负责把作品构造成可编辑数据，yuy-civ 负责让过程经验能够被理解、复用和演化。** 三者共同服务于元悠产品，但代码边界保持独立。

### 作品如何从目标变成场景

场景不是一次生成的网格，而是一份能够继续编辑的构造配方。配方保存种子、预算、材质和结构；结构由可登记的**原语（值）**与描述变换、阵列、散布、挤出等操作的**算子（规则）**组合而成。**求值器**按声明的顺序组织算子，把配方转换为运行时可执行的内容；独立的**判据**记录目标读数、容差和一致性要求，用来核对实际结果。

**元悠的场景创作工作流**从整体场景设计开始。创作者根据场地和目标搭建灰盒，确定空间布局，再逐步完善场景，最后从多个角度验收成品：

```text
场地与目标 → 灰盒 → 空间方案 → 构件设计 → 装配 → 细节 → 材质 → 多角度验收
```

**开源的 data-engine** 负责这条工作流中的场景构建与编辑。开发者可以登记构件、材质基底、做工和纹理，结合参数与种子编写场景配方。引擎校验配方、求值并用 Three.js 构建场景，支持场景观察、对象拾取、版本化预览编辑，以及配方的序列化与读回。

创作者可以调整单个实例，也可以新增生成器或扩展规则，再对照判据检查构建结果。官方与社区内容采用同一套构造方式，创作者可以在官方示例的基础上继续创作。具体执行能力见 [data-engine 能力地图](https://github.com/YIncg03/data-engine/blob/main/docs/capabilities.md) 与[架构说明](https://github.com/YIncg03/data-engine/blob/main/docs/architecture.md)。

### 经验如何成为可复用能力

创作过程的价值不仅在最终结果，也在于**当时处于什么情境、为什么选这条路线、它预计产生什么、实际观察到什么，以及后来怎样纠正**。yuy-civ 将这些内容分字段记录：目标与约束、候选路线及适用条件、判据、预测、观察、证据引用和带来源的反馈。预测与执行后的观察保持分离；纠正生成新的不可变版本，版本沿革和依赖能够追溯，授权交换包还能携带撤回墓碑。

这使经验可以沿着“个人实践 → 主动分享 → 他人检查与复用 → 带来源的反馈 → 新版本”流动。推理时检索是在模型之外提供可检查的经验，不会自动改写模型权重；用户选择并授权的后训练是另一条路径。相关性、可靠性、新颖性、用户认可、时效和风险等维度各自保留来源，避免把不同价值判断压成一个分数。具体机制见 [yuy-civ 协议](https://github.com/YIncg03/yuy-civ/blob/main/docs/process-protocol.zh-CN.md) 与[技术白皮书](https://github.com/YIncg03/yuy-civ/blob/main/docs/whitepaper.zh-CN.md)。

## 本仓库提供什么

本仓库当前开放的是一个可运行的、模型无关的**宿主编排参考实现**。它把产品中的关键边界抽象成适配器，让不同应用可以接入自己的模型、工具、权限系统和渲染实现。

入口是 [`createHarness(host)`](src/index.js)。当前接口由测试和最小示例共同证明：

| 能力 | 公开接口 | 行为 |
| --- | --- | --- |
| 模型调用 | `requestModel(request)` | 转发到宿主的 `model.complete(request)` |
| MCP 工具发现 | `listMcpTools(options)` | 转发到宿主的 `mcp.listTools(options)` |
| MCP 工具调用 | `callMcpTool(name, args, options)` | 转发到宿主的 `mcp.callTool(name, args, options)` |
| 能力调用 | `invokeCapability(request)` | 先调用 `permissions.authorize()`，只有严格返回 `true` 才进入宿主能力回调 |
| 创作会话 | `createCreationSession()` | 提供 `preview()`、`confirm()` 和 `undo()` |
| 后处理链 | `postProcessor.process(rendered, options)` | 作为可选宿主适配器，在预览成功后处理结果 |

创作会话用令牌关联预览与后续操作。`preview()` 返回的令牌可以交给 `confirm()` 采用，也可以保存后传给 `undo()` 撤销已采用的变更。权限拒绝会在能力回调之前结束，避免未经授权的代码路径被执行。对应行为见 [`test/harness.test.js`](test/harness.test.js)。

本仓库聚焦宿主编排接口。模型与 MCP 传输、渲染、持久化和扩展执行由接入应用提供；产品层可通过适配器与两个细分开源库组合，应用也可以接入自己的渲染与后处理链。

## 五分钟运行示例

需要 Node.js 18 或更高版本。本仓库无运行时依赖，不需要模型密钥或外部服务即可运行模拟宿主。

```sh
node examples/minimal.js
npm test
```

示例创建一个宿主，提供模型、MCP、权限、能力调用和渲染适配器，然后完成一次“生成提议 → 预览 → 采用”的创作会话：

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

把 `model`、`mcp`、`permissions` 和 `renderer` 换成你自己的实现，就可以将同一套编排接口接入自己的应用。宿主决定模型来源、工具传输、授权策略、渲染器和数据保存方式，yuy 负责把它们组织成可检查的创作边界。

## 面向开发者的扩展方向

- **模型与代理**。接入本地模型、云端模型或自有代理，统一通过 `model.complete()` 进入创作流程。
- **工具与 MCP**。把文件、浏览器、数据、外部服务或自定义工具接入 `listTools()` 和 `callTool()`。
- **代码插件**。由宿主决定插件加载、授权和执行环境，再通过 `invokeCapability()` 连接到创作系统。产品层可以在用户明确授权后让插件改变芥子内容或规则。
- **渲染与后处理**。使用自己的 Three.js、WebGL、原生引擎或其他渲染实现，通过 `renderer` 和可选 `postProcessor` 接入预览、采用和撤销链路。
- **可编辑资产**。用 [data-engine](https://github.com/YIncg03/data-engine) 生成可重建的构件、材质和场景配方，而不是把作品锁死为一次性网格或图片。
- **过程经验**。用 [yuy-civ](https://github.com/YIncg03/yuy-civ) 记录路线、判据、观察和反馈，让下一次调用能够理解某个方法为什么适用。

## 参与共创

我们邀请开发者、场景创作者、插件作者、模型工程师和研究者共同完成这个生态。你可以从一份适配器、一个可编辑构件、一条可复核工作流或一份过程协议案例开始。

- 在 [Issues](https://github.com/YIncg03/yuy/issues) 讨论目标、问题和设计。
- 通过 [Pull Requests](https://github.com/YIncg03/yuy/pulls) 提交代码、测试、适配器或文档改进。
- 发送邮件至 [contact@yuanyou.cloud](mailto:contact@yuanyou.cloud)。
- 在 QQ 搜索元悠共创群 **1138467596**，或扫描二维码加入。
- 社交入口：X `@YIncg03`、小红书 `qingxian_dev`、B 站 `轻弦_dev`。

<a href="docs/assets/yuanyou-qq-group-1138467596.jpg"><img src="docs/assets/yuanyou-qq-group-1138467596.jpg" alt="元悠 QQ 群 1138467596 二维码" width="280"></a>

## 许可证

[Apache License 2.0](LICENSE)
