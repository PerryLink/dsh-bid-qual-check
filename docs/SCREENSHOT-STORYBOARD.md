# Screenshot Storyboard — `dsh-bid-qual-check`

1. **Tool Card (`docs/assets/dsh-bid-qual-check-tool-card-2026-12-13.png`)**
   - Displays the `bid_qual_check` R0 read-only tool registration, offline guarantees (`network: false`, `writes: []`), and 8-rule YAML pack (`BQ-001`–`BQ-008`).
2. **Quickstart Run (`docs/assets/quickstart.png`)**
   - Chat prompt using `samples/quickstart/input/BQ-001-unsafe.json`: `"用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。"`
   - Output card showing `1 warn` with exact row and column locators plus `skipped: 1` for unconfigured `BQ-004` verdict values.
3. **Workflow Diagram (`docs/assets/dsh-bid-qual-check-flow-v5-light.svg`)**
   - Local read-only flow: JSON/YAML bidder qualification checklist (`file` / `material`) + `rules/bid-qual-check.yaml` -> header/row/column evaluator -> structured `issues`, `skipped`, `warnings`, and disclaimer.
