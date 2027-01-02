# dsh-bid-qual-check

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

逐行核对投标人资格条件核对表的闭环完整性，按版本化规则包（BQ-001…BQ-008）定位要求内容、投标人情况、证明材料、否决项三要素与占位符残留。

![dsh-bid-qual-check 工具卡片](docs/assets/dsh-bid-qual-check-tool-card-2026-12-13.png)


### 装完后第一句试试

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

## 简介

`dsh-bid-qual-check` 是面向投标专员、招标代理与资格审查辅助人员的 DeepSeek Harness（DSH）纯本地核查插件。它只读解析 JSON/YAML 格式的投标人资格条件核对表（表头 + 逐条资格条件行），依据随包规则包 `rules/bid-qual-check.yaml` 逐行检查要求内容、投标人实际情况、证明材料、本机构结论口径、否决项闭环、表头主体、序号唯一性与模板占位符，输出精确到行号与栏名的复核差异清单。

## 快速上手

### 1. 安装插件

```bash
dsh plugin --profile <name> add dsh-bid-qual-check
```

### 2. 使用自带样例试跑

在 DeepSeek Harness 对话中直接输入：

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

或在本仓库运行自带快速验证脚本：

```bash
node samples/quickstart/run.mjs
```

插件将读取 `samples/quickstart/input/BQ-001-unsafe.json`，输出命中差异（1 条 `warn`、`skipped: 1`）及对应行号与栏名。

![dsh-bid-qual-check 快速上手示例](docs/assets/quickstart.png)


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **8 条闭环预检规则（BQ-001…BQ-008）**：覆盖资格条件与要求内容、投标人情况、证明材料、本机构结论口径、否决项三要素、表头项目与投标人、序号唯一性及占位符残留。
- **否决项专项闭环核对**：`BQ-005` 识别标记为否决项的行（默认 `是`/`Y`/`yes`/`true`/`否决项`/`√`），确保同步填齐实际情况、证明材料与核对结论。
- **规则与代码分离 + 引文门禁**：规则全部声明在 `rules/bid-qual-check.yaml`，加载期强制校验 ID 唯一性与严重级上限（`derived-from-principle` 封顶 `warn`，`institutional-configuration` 封顶 `info`）。
- **空清单显式 `skipped`**：未配置结论口径（`BQ-004` `values`）或整列缺失时明确列入 `skipped` 并说明原因，绝不静默通过。

## 工作原理

插件以纯 ESM 本地只读模式运行，无网络请求、不调用外部模型：解析 `file` 路径或内联 `material` 后，依次执行表头、行级与列级规则，汇总 `issues`、`skipped`、`warnings` 与免责声明输出。

![dsh-bid-qual-check 工作流程图](docs/assets/dsh-bid-qual-check-flow-v5-light.svg)

## 命令、工具与界面

| 工具名 | 风险等级 | 作用 |
|---|---|---|
| `bid_qual_check` | R0（只读） | 读取资格条件核对表 JSON/YAML（`file` 或 `material`），运行 BQ-001…BQ-008 并返回差异清单 |

8 条规则详情、依据法规与参数配置见 [docs/configuration.md](docs/configuration.md)。

## 配置

默认开箱即用，加载 `rules/bid-qual-check.yaml`。可在 `cordis.patch.yml` 中按需覆盖 `rulesFile`、`disabledRules`、`onlyRules`、`skipNotes` 与 `timeoutMs`（默认 `120000`）。完整配置与规则表见 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **纯本地只读**：仅读取用户交出的 JSON/YAML 核对表，不修改原件、不联网、不调用模型。
- **仅作核对表闭环预检**：不判定投标人是否具备资格、是否通过资格审查或是否应当否决，相关裁决专属资格审查委员会。
- **引文透明声明**：未取得逐字原文的条款在规则包中如实注明，并由 `check:citations` 与测试门禁防止夸大依据级别。

## 兼容性

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式） · Node.js `^24.22.3 || >=26.13.1` · 纯本地只读规则核查
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**6,037**（2026-10-07 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-10-07:2026-12-21/dsh-bid-qual-check)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

## 扩展与进阶

- 在规则包中配置 `BQ-004` 的 `values`（如 `["符合", "不符合", "需澄清"]`）即可启用本机构结论口径校验。
- 可通过 [dsh-check-pack](https://github.com/PerryLink/dsh-check-pack) 一键安装完整 `tender` 招投标分域套件（`./install-pack.sh --pack tender`）。

## FAQ

**Q：为什么默认运行自带样例会显示 `skipped: 1`？**
A：`BQ-004` 依赖本机构自定义的核对结论词表（`values`），出厂默认为空以避免替用户预设口径，因此进入 `skipped` 属于预期行为。

**Q：材料里根本没有“证明材料”这一列时，会整表报错还是跳过？**
A：若整列缺失，`BQ-003` 会进入 `skipped` 并写明不适用；若列存在但单元格为空，则会逐行报出缺失。

**Q：序号 `3` 和 ` 3 ` 会被识别为重复吗？**
A：会，`BQ-007` 在比对序号时会自动忽略空白字符。

## 生态与互操作

- 属于 [dsh-check-pack](https://github.com/PerryLink/dsh-check-pack) 的 `tender`（招投标）分域成员之一，可与 [dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)、[dsh-tender-requirements](https://github.com/PerryLink/dsh-tender-requirements) 配合使用。
- 浏览全部 99 个 PerryLink 插件请见 [docs/family.md](docs/family.md)。

## 开发与许可证

```bash
pnpm install
pnpm run check
```

`pnpm run check` 将依次执行 `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`。

本仓库采用 [Apache-2.0](LICENSE) 许可证开源。

<!-- automd:footer -->
<!-- /automd:footer -->
