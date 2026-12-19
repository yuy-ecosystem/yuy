# 元悠 / YuanYou · yuy-harness

[中文](README.md) · [English](README.en.md) · [Join the community](#join-the-community) · [Local example](examples/minimal.js)

**Tell your AI companion what you want to make, in your own words.** YuanYou lets you edit the result by hand and reuse what works on your next project. You can start without learning to write prompts.

> “Turn this shop by the ferry into a teahouse. I want two seats with a view of the river and enough room to serve tea.”

You can start building in **Jiezi**, YuanYou’s 3D world. Liuqiao Ferry is an early interactive demo of world streaming. You can explore what’s nearby while more detail loads farther out, then make the place your own.

Imagine laying out the teahouse with your companion. In your companion’s first layout, the aisle looks wide enough until someone pulls out a chair. Now you can’t get from the counter to the window. You turn the table, pull the chairs out again and walk the route. There’s room to pass and both seats still face the river.

The next shop might have a different floor plan. You and your companion can still use the same test. **Test the aisle with the chairs pulled out.**

[Describe what you’d like to make](https://github.com/YIncg03/yuy-harness/issues) · [Contribute code](https://github.com/YIncg03/yuy-harness/pulls) · [Email the maintainers](mailto:contact@yuanyou.cloud)

## Creating in YuanYou

You choose the model. Your companion can draw on long-term memory to recall your preferences and past corrections. Your work and personal memories stay local by default. You decide what to share.

The Workshop is where you can find parts, skills and game mechanics that other creators have shared. You might publish the furniture recipe along with your aisle test. A bookseller who tries it might send back a question that improves the test for everyone. Can a customer still get past someone browsing the bottom shelf?

With **元碎片** (Yuan fragments), creators can combine skills and plugins into new tools or game mechanics. Your companion can use existing tools through MCP. With your explicit permission, existing code plugins can call into Jiezi to add content or change rules. One plugin might add a tea set. Another might let guests order tea.

## Run the host example locally

[yuy-harness](https://github.com/YIncg03/yuy-harness) is YuanYou’s main open-source project and the starting point for exploring the product and contributing to it. This repository provides **a runnable reference implementation and interfaces for coordinating calls to a host application**. The host supplies the model, tools and renderer. The example uses a simulated host and runs independently of the YuanYou desktop app.

From the repository root, run the following commands with Node.js 18 or later. You don’t need to install dependencies or configure a model key.

```sh
node examples/minimal.js
npm test
```

The [example](examples/minimal.js) asks to move the selected object. The simulated renderer puts the draft in the `image` field. The terminal prints a preview object followed by a confirmation. Look for `example-revision` in both results to see which preview the host confirmed.

Try replacing `move the selected object` with `turn the table` and run it again. The new text will appear in `preview.image.proposal`.

### Connect your application

Start with [`createHarness(host)`](src/index.js). Your application supplies the model, MCP tool service, permission checks and renderer. The harness coordinates the calls.

| Task | How the harness handles it |
| --- | --- |
| Switch models or connect tools | `requestModel` calls `model.complete`. `listMcpTools` and `callMcpTool` forward to `mcp.listTools` and `mcp.callTool`. The host handles tool permissions. |
| Invoke an existing capability | `invokeCapability` first calls `permissions.authorize(capability, request)`. Only the boolean `true` allows the call to `host.invokeCapability`. Any other return value yields `permission-denied`. |
| Preview, confirm or undo an edit | `createCreationSession()` delegates `preview`, `confirm` and `undo` to a replaceable `renderer`. If the host supplies a post-processing provider, the harness calls `postProcessor.process` after a successful preview. |

The [tests](test/harness.test.js) illustrate two details worth keeping in mind. A denied request never reaches the host’s capability callback. A successful `confirm()` clears the pending token, so keep the `token` from the preview and pass it to `undo(token)` to undo a confirmed edit.

### Two optional libraries

The example runs on its own. Depending on what you want to build, you can bring in either or both of YuanYou’s supporting libraries.

- [data-engine](https://github.com/YIncg03/data-engine) builds scenes from recipes that models can read and edit. Parts, materials and textures describe the table, and the scene recipe specifies where it goes.
- [yuy-civ](https://github.com/YIncg03/yuy-civ) defines a protocol for sharing experience. It records alternatives, outcomes and the reasons behind corrections, such as why you turned the table and how you checked the aisle.

## What we hope to build together

An editable recipe and a repeatable test give the next creator a head start. They can spend tokens adapting the layout to a new room and skip rounds of trial and error. We call this goal **token equity**. Someone with a smaller budget should be able to use a lower-cost model and produce work that meets the same standard.

That’s how we envision an **AI-native ecosystem**. Creators share a method and explain when it works. Companions can read it, adapt it and check the result. The next person can bring an improvement back to the community.

In the longer term, we want people to use what they build in Jiezi to reshape the world around them. A shopkeeper and a carpenter could bring the measurements and joinery of a real teahouse into Jiezi, try several layouts, then take their preferred design back to the shop to check the fit and build it.

## Join the community

Tell us what you’d like to make and how you’d know it works. We also welcome long-term maintainers for the examples, host adapters and tests.

- [Open an issue](https://github.com/YIncg03/yuy-harness/issues) to discuss an idea or [submit a pull request](https://github.com/YIncg03/yuy-harness/pulls) with a change.
- Email [contact@yuanyou.cloud](mailto:contact@yuanyou.cloud) · X [@YIncg03](https://x.com/YIncg03) · Xiaohongshu `qingxian_dev` · Bilibili `轻弦_dev`
- Search QQ for YuanYou group **1138467596** or scan the code to join.

<a href="docs/assets/yuanyou-qq-group-1138467596.jpg"><img src="docs/assets/yuanyou-qq-group-1138467596.jpg" alt="QR code for YuanYou QQ group 1138467596" width="280"></a>

## License

[Apache License 2.0](LICENSE)
