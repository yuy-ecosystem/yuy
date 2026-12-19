# 元悠 / YuanYou · yuy-harness

[中文](README.md) · [English](README.en.md) · [参与共创](#参与共创) · [查看示例](examples/minimal.js)

**在元悠，你可以和 AI 伙伴一起把想法做成作品，亲手改到满意，再把验证过的做法带到下一次创作里。** 不用先学一套提示词，用自己的话说就行。

> “把渡口这间铺子改成茶馆。窗边留两个能看河的座位，端茶的人得过得去。”

**芥子**是你在元悠里的 3D 世界。柳桥渡口是芥子里一个早期的流式世界技术演示。你可以先和近处的物件互动，沿河探索时，远处的细节会逐步加载。这个渡口也可以成为你下一件作品的起点。

想象你和伙伴一起布置这间茶馆。伙伴摆出的第一版看着很宽敞，可把椅子一拉开，从柜台到窗边的路就堵了。你把桌子转了个方向，重新拉开椅子，自己走一遍。路通了，两个座位也都看得见河。

下次换了店面，桌椅得重新摆。你和伙伴却可以沿用同一个办法——**想知道过道够不够宽，先把椅子拉开，再走一遍。**

[来聊聊你想做的作品](https://github.com/YIncg03/yuy-harness/issues) · [一起改进代码](https://github.com/YIncg03/yuy-harness/pulls) · [联系维护者](mailto:contact@yuanyou.cloud)

## 在元悠里继续创作

模型由你选择。伙伴可以从长期记忆中找回你的偏好和以前的修改意见。个人记忆和作品默认保存在本地，哪些留给自己、哪些愿意分享，由你决定。

在工坊里，你可以找别人分享的构件、技能和玩法，也可以把自己的作品交给社区试用。比如，分享茶馆的桌椅配方时，附上检查过道的方法。一位书店店主借用这套布局时，也许会再问一句——有人蹲着挑书时，其他人还能从身后走过去吗？

借助**元碎片**，创作者可以把技能和插件组合成新的工具或玩法。伙伴可以通过 MCP 调用现成工具。经你明确授权，已有的代码插件也可以调用芥子，扩展世界里的内容或规则，比如添一套茶具，或让客人也能点茶。

## 在本地运行宿主编排示例

[yuy-harness](https://github.com/YIncg03/yuy-harness) 是元悠的主开源项目，也是了解产品和参与共创的入口。这里开放的是**可运行的宿主编排参考实现和接口**。宿主就是提供模型、工具和渲染能力的应用。本地示例使用模拟宿主，独立于元悠桌面产品运行。

在仓库根目录使用 Node.js 18 或更高版本运行，无需安装依赖或配置模型密钥。

```sh
node examples/minimal.js
npm test
```

[示例](examples/minimal.js)请求移动选中的物体。模拟渲染器把草稿放进返回值的 `image` 字段，终端会先打印预览对象，再打印确认结果。两者都带有 `example-revision`，表示确认的正是刚才预览的那一版。

试着把示例中的 `move the selected object` 改成 `turn the table` 再运行，看看 `preview.image.proposal` 里的文字如何变化。

### 接入自己的应用

从 [`createHarness(host)`](src/index.js) 开始。应用提供具体的模型、MCP 工具服务、权限判断和渲染实现，Harness 负责编排调用。

| 你想做的事 | 调用方式 |
| --- | --- |
| 换模型或接入工具 | `requestModel` 转给 `model.complete`。`listMcpTools` 和 `callMcpTool` 分别转给 `mcp.listTools` 和 `mcp.callTool`，工具权限由宿主处理。 |
| 调用已有能力 | `invokeCapability` 先调用 `permissions.authorize(capability, request)`。只有返回布尔值 `true` 才调用 `host.invokeCapability`，其余返回值都会得到 `permission-denied`。 |
| 预览、确认或撤销修改 | `createCreationSession()` 把 `preview`、`confirm` 和 `undo` 交给可替换的渲染提供方 `renderer`。如果宿主接入了后处理提供方，预览成功后会调用 `postProcessor.process`。 |

可以从[测试用例](test/harness.test.js)看两个容易忽略的细节。授权被拒时，宿主的能力回调不会执行。调用 `confirm()` 成功后，会话会清除待确认的标识。要撤销刚确认的修改，请保留预览返回的 `token`，再传给 `undo(token)`。

### 按需选用两个子库

上面的示例可以独立运行。应用可以按需接入其中一个子库，也可以组合使用。

- [data-engine](https://github.com/YIncg03/data-engine) 负责作品构建。模型能读写场景配方，利用构件、材质和纹理构建场景。茶馆的桌子怎么做、摆在哪里，属于这部分。
- [yuy-civ](https://github.com/YIncg03/yuy-civ) 提供经验协议，记录备选做法、结果和纠正依据。桌子为什么转了个方向、怎样验证过道够宽，属于这部分。

## 我们想和社区一起做的事

有了可编辑的配方和可重复的检查，下一位创作者可以直接按店面尺寸调整布局，减少模型重复试错消耗的 Token。我们希望借此推动 **Token 平权**，让预算有限的人也能用成本较低的模型，做出符合同一验收标准的作品。

创作者把做法和适用条件一起分享，伙伴能读懂、修改和验证，下一位使用者又能把改进带回社区。这就是我们想和大家共建的 **AI 原生生态**。

更远的愿景是逐步推进**对现实世界的覆写**。比如把一家真实茶馆的尺寸和木工做法带进芥子，先在里面试几种布局，再由店主和木匠挑出合适的一版，回到店里核对尺寸，动手改造。

## 参与共创

欢迎带着一件想做的作品来，告诉我们你会怎样判断它做成了。也欢迎你和我们一起长期维护示例、宿主适配器和测试。

- 在本仓[提交 Issue](https://github.com/YIncg03/yuy-harness/issues) 讨论需求，或[提交 PR](https://github.com/YIncg03/yuy-harness/pulls) 分享改进。
- 邮箱 [contact@yuanyou.cloud](mailto:contact@yuanyou.cloud) · X [@YIncg03](https://x.com/YIncg03) · 小红书 `qingxian_dev` · B站 `轻弦_dev`
- 在 QQ 搜索元悠群 **1138467596**，或扫码加入。

<a href="docs/assets/yuanyou-qq-group-1138467596.jpg"><img src="docs/assets/yuanyou-qq-group-1138467596.jpg" alt="元悠 QQ 群 1138467596 二维码" width="280"></a>

## 许可证

[Apache License 2.0](LICENSE)
