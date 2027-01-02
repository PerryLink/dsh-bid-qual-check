# Bid Qualification Check (`dsh-bid-qual-check`)

A local, read-only DeepSeek Harness plugin for bid specialists, tendering agencies, and qualification review assistants. Through the `bid_qual_check` tool and a versioned YAML rule pack (`BQ-001` through `BQ-008`), it walks JSON/YAML bidder qualification checklists row by row to surface missing criteria, actuals, supporting evidence, veto-item triple closure, headers, duplicate IDs, and leftover placeholders—never issuing a committee verdict.

## Key Capabilities

- **8 closure rules (`BQ-001`–`BQ-008`)**: Audits criteria/requirements, bidder actuals, evidence, institutional verdict allowlists, veto-item closure, project/bidder headers, unique numbering, and template placeholders.
- **Veto-item triple closure (`BQ-005`)**: Identifies rows flagged as veto items (`是`/`Y`/`yes`/`true`/`否决项`/`√`) and confirms actuals, evidence, and verdict are all populated together.
- **Explicit `skipped` reporting**: Unconfigured `BQ-004` verdict lists or missing columns report `skipped` explicitly with a reason rather than passing silently.

## Quick Start

```bash
dsh plugin --profile <name> add dsh-bid-qual-check
```

Try this first in chat:

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

Bundled sample: `samples/quickstart/input/BQ-001-unsafe.json` (expected: `1 warn`, `skipped: 1`).

## Security & Scope

- **Offline & read-only**: `network: false`, `writes: []`, `external: []`. Zero network calls, no external LLM calls, no source-file edits.
- **Checklist pre-check only**: Never determines bidder eligibility or rejection; those determinations belong solely to the qualification review committee.
- **Compatibility**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode) · Node `^24.22.3 || >=26.13.1`.
