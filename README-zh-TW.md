# dsh-bid-qual-check

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

逐行核對投標人資格條件核對表的閉環完整性，按版本化規則包（BQ-001…BQ-008）定位要求內容、投標人情況、證明材料、否決項三要素與佔位符殘留。

![dsh-bid-qual-check 工具卡片](docs/assets/dsh-bid-qual-check-tool-card-2026-12-13.png)

## 簡介

`dsh-bid-qual-check` 是面向投標專員、招標代理與資格審查輔助人員的 DeepSeek Harness（DSH）純本地核查外掛。它唯讀解析 JSON/YAML 格式的投標人資格條件核對表，依據隨包規則包 `rules/bid-qual-check.yaml` 逐行檢查要求內容、投標人實際情況、證明材料、本機構結論口徑、否決項閉環、表頭主體、序號唯一性與範本佔位符，輸出精確到行號與欄名的覆核差異清單。

## 快速上手

### 1. 安裝外掛

```bash
dsh plugin --profile <name> add dsh-bid-qual-check
```

### 裝完後第一句試試

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

*(內附範例：`samples/quickstart/input/BQ-001-unsafe.json`)*

### 2. 使用內附範例試跑

```bash
node samples/quickstart/run.mjs
```

外掛將讀取 `samples/quickstart/input/BQ-001-unsafe.json`，輸出命中差異（1 條 `warn`、`skipped: 1`）及對應行號與欄名。

![dsh-bid-qual-check 快速上手範例](docs/assets/quickstart.png)

## 核心能力

- **8 條閉環預檢規則（BQ-001…BQ-008）**：涵蓋資格條件與要求內容、投標人情況、證明材料、本機構結論口徑、否決項三要素、表頭專案與投標人、序號唯一性及佔位符殘留。
- **否決項專項閉環核對**：`BQ-005` 識別標記為否決項的行（預設 `是`/`Y`/`yes`/`true`/`否决项`/`√`），確保同步填齊實際情況、證明材料與核對結論。
- **規則與程式碼分離 + 引文門禁**：規則全部聲明在 `rules/bid-qual-check.yaml`，載入期強制校驗 ID 唯一性與嚴重級上限。
- **空清單顯式 `skipped`**：未配置結論口徑（`BQ-004` `values`）或整欄缺失時明確列入 `skipped` 並說明原因，絕不靜默通過。

## 工作原理

外掛以純 ESM 本地唯讀模式運行，無網路請求、不呼叫外部模型：解析 `file` 路徑或內嵌 `material` 後，依序執行表頭、行級與欄級規則，彙整 `issues`、`skipped`、`warnings` 與免責聲明輸出。

![dsh-bid-qual-check 工作流程圖](docs/assets/dsh-bid-qual-check-flow-v5-light.svg)

## 命令、工具與介面

| 工具名 | 風險等級 | 作用 |
| :--- | :--- | :--- |
| `bid_qual_check` | R0（唯讀） | 讀取資格條件核對表 JSON/YAML（`file` 或 `material`），執行 BQ-001…BQ-008 並回傳差異清單 |

8 條規則詳情、依據法規與參數配置見 [docs/configuration.md](docs/configuration.md)。

## 配置

預設開箱即用，載入 `rules/bid-qual-check.yaml`。可在 `cordis.patch.yml` 中按需覆寫 `rulesFile`、`disabledRules`、`onlyRules`、`skipNotes` 與 `timeoutMs`（預設 `120000`）。完整配置見 [docs/configuration.md](docs/configuration.md)。

## 安全邊界、權限與已知限制

- **純本地唯讀**：僅讀取使用者提供的 JSON/YAML 核對表，不修改原件、不連網、不呼叫外部模型。
- **僅作核對表閉環預檢**：不判定投標人是否具備資格、是否通過資格審查或應否否決，相關裁決專屬資格審查委員會。
- **引文透明聲明**：未取得逐字原文的條款在規則包中如實註明，並由 `check:citations` 與測試門禁防止誇大依據級別。

## 相容性

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已適配 `0.4.1-alpha.1` PTC 預設模式） · Node.js `^24.22.3 || >=26.13.1` · 純本地唯讀規則核查

## 擴展與進階

- 在規則包中配置 `BQ-004` 的 `values`（如 `["符合", "不符合", "需澄清"]`）即可啟用本機構結論口徑校驗。
- 可透過 `dsh-check-pack` 一鍵安裝完整 `tender` 招投標分域套件（`./install-pack.sh --pack tender`）。

## FAQ

**Q：為什麼預設執行內附範例會顯示 `skipped: 1`？**
A：`BQ-004` 依賴本機構自訂的核對結論詞表（`values`），出廠預設為空以避免替使用者預設口徑，因此進入 `skipped` 屬於預期行為。

**Q：材料裡沒有「證明材料」這一欄時，會整表報錯還是略過？**
A：若整欄缺失，`BQ-003` 會進入 `skipped` 並寫明不適用；若欄位存在但儲存格為空，則會逐行報出缺失。

**Q：序號 `3` 和 ` 3 ` 會被識別為重複嗎？**
A：會，`BQ-007` 在比對序號時會自動忽略空白字元。

## 生態與互操作

- 屬於 `dsh-check-pack` 的 `tender`（招投標）分域成員之一，可與 `dsh-bid-ca-precheck`、`dsh-tender-requirements` 配合使用。
- 瀏覽完整 PerryLink 外掛目錄請見 [docs/family.md](docs/family.md)。

## 開發與授權

```bash
pnpm install
pnpm run check
```

本倉庫採用 [Apache-2.0](LICENSE) 授權條款開源。
