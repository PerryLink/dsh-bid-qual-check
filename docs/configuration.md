# dsh-bid-qual-check 配置与规则参考

## 插件配置项（Schemastery `Config`）

在 `cordis.patch.yml` 或宿主配置中覆盖以下字段（定义于 `src/config.ts`）：

| 键 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `rulesFile` | `string` | `rules/bid-qual-check.yaml` | 规则库文件路径（相对插件根目录） |
| `disabledRules` | `string[]` | `[]` | 停用的规则 ID 列表；停用项会显式列入 `skipped` |
| `onlyRules` | `string[]` | `[]` | 仅执行指定的规则 ID；留空表示执行全部规则 |
| `skipNotes` | `string` | `""` | 附加到每条 `skipped` 说明后的备注文本 |
| `timeoutMs` | `number` | `120000` | 工具协作式超时预算（毫秒） |

## 规则一览（BQ-001…BQ-008）

| 规则 | 核对内容 | 严重级 | 依据类别 | 说明 |
|---|---|---|---|---|
| `BQ-001` | 每条资格条件填写 `资格条件`（`criterion`）或 `要求内容`（`required`）至少一项 | `warn` | `direct` | 仅核对是否填写 |
| `BQ-002` | 每条记录填写 `投标人情况`（`actual`） | `warn` | `direct` | 整列缺失时记入 `skipped` |
| `BQ-003` | 每条记录附带 `证明材料`（`evidence`） | `warn` | `direct` | 整列缺失时记入 `skipped` |
| `BQ-004` | `核对结论` 取自本机构配置的取值清单（`values`） | `info` | `institutional-configuration` | 出厂 `values` 为空，默认 `skipped` |
| `BQ-005` | 标记为否决项（默认 `是`/`Y`/`yes`/`true`/`否决项`/`√`）的行同时填齐实际情况、证明材料与结论 | `warn` | `derived-from-principle` | 无否决标记行时记入 `skipped` |
| `BQ-006` | 核对表表头声明项目名称（`project`）与投标人（`bidder`） | `warn` | `derived-from-principle` | 保障审核可追溯性 |
| `BQ-007` | 资格条件序号在同一表内唯一（忽略空白字符） | `warn` | `derived-from-principle` | 无序号行时记入 `skipped` |
| `BQ-008` | 要求内容不残留 `【`、`】`、`{{`、`}}`、`XXX`、`待填`、`待补充`、`TBD`、`示例` 等占位符 | `warn` | `derived-from-principle` | `terms` 词表可按机构模板收窄 |

## 依据法规

- 《中华人民共和国招标投标法》（BQ-001、BQ-002、BQ-003、BQ-004、BQ-006、BQ-007、BQ-008）。
- 《中华人民共和国招标投标法实施条例》（国务院令第 613 号，BQ-005）。
