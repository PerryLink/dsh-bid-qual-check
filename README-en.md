# dsh-bid-qual-check

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Check bidder qualification checklists row by row for closure completeness against a versioned rule pack (BQ-001…BQ-008), flagging missing criteria, actuals, evidence, veto-item closure, and template placeholders.

![dsh-bid-qual-check tool card](docs/assets/dsh-bid-qual-check-tool-card-2026-12-13.png)

## Overview

`dsh-bid-qual-check` is a local, read-only DeepSeek Harness (DSH) checker plugin for bid specialists, tendering agencies, and qualification review assistants. It evaluates JSON/YAML bidder qualification checklists against `rules/bid-qual-check.yaml`, surfacing row-and-column gaps across criteria, bidder actuals, supporting evidence, institutional verdict vocabularies, veto-item closure, headers, unique numbering, and leftover placeholders.

## Quick Start

### 1. Install the plugin

```bash
dsh plugin --profile <name> add dsh-bid-qual-check
```

### Try this first after install

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

*(Bundled sample: `samples/quickstart/input/BQ-001-unsafe.json`)*


### 2. Run with the bundled sample

Ask DeepSeek Harness in chat:

> Run this check on the bundled sample and tell me how many issues were found and their severity levels.

Or run the bundled script:

```bash
node samples/quickstart/run.mjs
```

The plugin evaluates `samples/quickstart/input/BQ-001-unsafe.json` and reports findings (1 `warn`, `skipped: 1`) with row and column locators.

![dsh-bid-qual-check quickstart example](docs/assets/quickstart.png)

## Core Capabilities

- **8 closure rules (BQ-001…BQ-008)**: Covers criteria/requirements, bidder actuals, evidence, verdict allowlists, veto-item closure, project/bidder headers, unique sequence numbers, and template placeholders.
- **Veto-item triple closure**: `BQ-005` verifies that every row flagged as a veto item (`是`/`Y`/`yes`/`true`/`否决项`/`√`) fills in actuals, evidence, and verdict together.
- **Data-driven rules & citation guards**: Rules live in `rules/bid-qual-check.yaml` and are validated at load time so `derived-from-principle` caps at `warn` and `institutional-configuration` caps at `info`.
- **Explicit `skipped` reporting**: Unconfigured verdict lists (`BQ-004` `values`) or missing columns report `skipped` explicitly rather than passing silently.

## How It Works

Running purely locally as read-only ESM with zero network or LLM calls, the tool accepts `file` or inline `material`, evaluates header, row, and column rules, and emits structured `issues`, `skipped`, `warnings`, and a mandatory disclaimer.

![dsh-bid-qual-check workflow](docs/assets/dsh-bid-qual-check-flow-v5-light.svg)

## Commands, Tools & UI

| Tool | Risk Level | Purpose |
|---|---|---|
| `bid_qual_check` | R0 (Read-only) | Evaluates JSON/YAML bidder qualification checklists (`file` or `material`) against BQ-001…BQ-008 |

See [docs/configuration.md](docs/configuration.md) for all 8 rules, statutory references, and config keys.

## Configuration

Works out of the box with `rules/bid-qual-check.yaml`. Override `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes`, or `timeoutMs` (default `120000`) in `cordis.patch.yml`. Full details are in [docs/configuration.md](docs/configuration.md).

## Security Boundaries, Permissions & Known Limitations

- **Read-only & offline**: Never modifies source files, makes zero network calls, and calls no external models.
- **Checklist pre-check only**: Does not determine bidder eligibility, pass/fail qualification, or bid rejection—those determinations belong solely to the qualification review committee.
- **Citation transparency**: Rules without verbatim statutory excerpts are labeled accordingly and enforced by `check:citations` and automated tests.

## Compatibility

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode) · Node.js `^24.22.3 || >=26.13.1` · Offline read-only rule checker
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm total downloads: **6,037** (2026-10-07 to 2026-12-21, [official API](https://api.npmjs.org/downloads/point/2026-10-07:2026-12-21/dsh-bid-qual-check); raw npm count incl. CI/mirrors/bots)
<!-- /automd:npm-downloads -->

## Extensions & Advanced Usage

- Populate `BQ-004` `values` (e.g., `["符合", "不符合", "需澄清"]`) to activate institutional verdict checks.
- Install with the full `tender` suite via [dsh-check-pack](https://github.com/PerryLink/dsh-check-pack) (`./install-pack.sh --pack tender`).

## FAQ

**Q: Why does the quickstart sample report `skipped: 1`?**
A: `BQ-004` depends on your organization's verdict vocabulary (`values`), which ships empty by design until configured.

**Q: What happens if the checklist has no "evidence" column at all?**
A: `BQ-003` reports `skipped` as not applicable; if the column exists with blank cells, each blank row is reported.

**Q: Does `BQ-007` catch duplicate IDs with extra whitespace like `3` and ` 3 `?**
A: Yes. Whitespace is ignored when checking sequence uniqueness.

## Ecosystem & Interoperability

- Part of the `tender` domain pack in [dsh-check-pack](https://github.com/PerryLink/dsh-check-pack); pairs with [dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck) and [dsh-tender-requirements](https://github.com/PerryLink/dsh-tender-requirements).
- Browse all 99 PerryLink DSH plugins in [docs/family.md](docs/family.md).

## Development & License

```bash
pnpm install
pnpm run check
```

`pnpm run check` executes `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Licensed under [Apache-2.0](LICENSE).

<!-- automd:footer -->
