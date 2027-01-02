# dsh-bid-qual-check

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

入札者資格要件チェックリストの完結性をバージョン管理されたルールパック（BQ-001…BQ-008）で行単位に点検し、要件内容、入札者実績、証憑資料、欠格条項3要素およびプレースホルダー残存を特定します。

![dsh-bid-qual-check ツールカード](docs/assets/dsh-bid-qual-check-tool-card-2026-12-13.png)

## 概要

`dsh-bid-qual-check` は、入札担当者・調達代理・資格審査補助者向けのローカル読み取り専用 DeepSeek Harness（DSH）プラグインです。JSON/YAML 形式の入札者資格要件チェックリストを `rules/bid-qual-check.yaml` に照らして評価し、要件内容、入札者状況、証憑資料、組織判定語彙、欠格条項の完結性、ヘッダー、連番重複、プレースホルダーを行・列単位で出力します。

## クイックスタート

### 1. プラグインをインストール

```bash
dsh plugin --profile <name> add dsh-bid-qual-check
```

### インストール直後の初回プロンプト

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

*(同梱サンプル：`samples/quickstart/input/BQ-001-unsafe.json`)*

### 2. 同梱サンプルで実行

```bash
node samples/quickstart/run.mjs
```

`samples/quickstart/input/BQ-001-unsafe.json` を評価し、差分（`warn` 1件、`skipped: 1`）と行・列位置を出力します。

![dsh-bid-qual-check クイックスタート例](docs/assets/quickstart.png)

## 主な機能

- **8つの完結性ルール（BQ-001…BQ-008）**：資格要件、入札者実績、証憑資料、判定語彙リスト、欠格条項3要素、プロジェクト/入札者ヘッダー、連番の一意性、テンプレートプレースホルダーを網羅します。
- **欠格条項3要素チェック**：`BQ-005` は欠格条項マーク（`是`/`Y`/`yes`/`true`/`否决项`/`√`）がある行について、実績・証憑・判定の3点が揃っているかを確認します。
- **ルール分離と引用ゲート**：すべてのルールは `rules/bid-qual-check.yaml` で宣言され、ロード時に ID 一意性と重大度上限を検証します。
- **明示的な `skipped` 報告**：`BQ-004` の `values` 未設定や列全体の欠落時は無音通過せず、理由付きで `skipped` として報告します。

## 動作の仕組み

ネットワーク通信や外部 LLM 呼び出しを一切行わないローカル読み取り専用 ESM として動作し、`file` またはインライン `material` を解析して `issues`、`skipped`、`warnings` および免責事項を返します。

![dsh-bid-qual-check ワークフロー](docs/assets/dsh-bid-qual-check-flow-v5-light.svg)

## コマンド・ツール・UI

| ツール名 | リスクレベル | 用途 |
| :--- | :--- | :--- |
| `bid_qual_check` | R0（読み取り専用） | 資格要件チェックリスト JSON/YAML（`file` または `material`）を BQ-001…BQ-008 で検査し差分を返却 |

8ルールの詳細は [docs/configuration.md](docs/configuration.md) を参照してください。

## 設定

初期状態で `rules/bid-qual-check.yaml` を読み込みます。必要に応じて `cordis.patch.yml` で `rulesFile`、`disabledRules`、`onlyRules`、`skipNotes`、`timeoutMs`（デフォルト `120000`）を上書きできます。詳細は [docs/configuration.md](docs/configuration.md) を参照してください。

## セキュリティ境界・権限・既知の制限

- **完全ローカル・読み取り専用**：元ファイルを変更せず、ネットワーク通信や外部モデル呼び出しも行いません。
- **チェックリスト事前点検専用**：入札者の適格性や失格可否は判定しません（最終判断は資格審査委員会に帰属します）。
- **引用の透明性**：逐語原文のない条項はルールパックに明記され、`check:citations` とテストで厳格に保護されます。

## 互換性

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC デフォルトモード対応） · Node.js `^24.22.3 || >=26.13.1` · オフライン読み取り専用ルールチェッカー

## 拡張と応用

- `BQ-004` の `values`（例：`["符合", "不符合", "需澄清"]`）を設定すると組織独自の判定語彙チェックが有効になります。
- `dsh-check-pack` により `tender` 分野パック一式を導入できます（`./install-pack.sh --pack tender`）。

## FAQ

**Q：同梱サンプルで `skipped: 1` が表示されるのはなぜですか？**
A：`BQ-004` は組織ごとの判定語彙（`values`）に依存しており、初期状態では空のため仕様どおり `skipped` になります。

**Q：「証憑資料」列自体が存在しない場合はどうなりますか？**
A：列全体がない場合、`BQ-003` は対象外として `skipped` になります。列がありセルが空の場合は行ごとに欠落を報告します。

**Q：連番 `3` と ` 3 ` は重複として検出されますか？**
A：はい。`BQ-007` は空白を無視して一意性を判定します。

## エコシステムと連携

- `dsh-check-pack` の `tender` 分野メンバーであり、`dsh-bid-ca-precheck` や `dsh-tender-requirements` と連携できます。
- 全プラグイン一覧は [docs/family.md](docs/family.md) を参照してください。

## 開発とライセンス

```bash
pnpm install
pnpm run check
```

[Apache-2.0](LICENSE) ライセンスの下で公開されています。
