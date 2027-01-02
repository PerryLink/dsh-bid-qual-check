# dsh-bid-qual-check

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Verifica linha a linha o fechamento de checklists de habilitação de licitantes com um pacote de regras versionado (BQ-001…BQ-008), apontando critérios ausentes, situação real, comprovantes, itens de veto e placeholders.

![Cartão de ferramenta dsh-bid-qual-check](docs/assets/dsh-bid-qual-check-tool-card-2026-12-13.png)

## Visão geral

`dsh-bid-qual-check` é um plugin local e somente leitura para DeepSeek Harness (DSH) voltado a especialistas em licitações, agentes de contratação e apoio à habilitação. Avalia checklists JSON/YAML conforme `rules/bid-qual-check.yaml` e indica exatamente em qual linha e coluna o ciclo não se fecha.

## Início rápido

### 1. Instale o plugin

```bash
dsh plugin --profile <name> add dsh-bid-qual-check
```

### Primeiro teste após instalar

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

*(Amostra incluída: `samples/quickstart/input/BQ-001-unsafe.json`)*

### 2. Execute com a amostra incluída

```bash
node samples/quickstart/run.mjs
```

Avalia `samples/quickstart/input/BQ-001-unsafe.json` e retorna divergências (`1 warn`, `skipped: 1`) com localização de linha e coluna.

![Exemplo de início rápido dsh-bid-qual-check](docs/assets/quickstart.png)

## Principais recursos

- **8 regras de fechamento (BQ-001…BQ-008)**: Abrange requisitos, situação real do licitante, comprovantes, lista de conclusões, fechamento de itens de veto, cabeçalhos projeto/licitante, numeração única e placeholders.
- **Fechamento triplo de itens de veto**: `BQ-005` garante que linhas marcadas como veto (`是`/`Y`/`yes`/`true`/`否决项`/`√`) preencham situação real, comprovante e conclusão em conjunto.
- **Regras em dados e controle de citações**: Regras em `rules/bid-qual-check.yaml` validadas no carregamento quanto à unicidade de IDs e teto de severidade.
- **Relato explícito de `skipped`**: Vocabulários vazios (`BQ-004` `values`) ou colunas ausentes aparecem como `skipped` em vez de passarem silenciosamente.

## Como funciona

Executa localmente como ESM somente leitura sem rede nem modelos externos: lê `file` ou `material` inline, aplica regras de cabeçalho, linha e coluna e emite `issues`, `skipped`, `warnings` e aviso legal.

![Fluxo de trabalho dsh-bid-qual-check](docs/assets/dsh-bid-qual-check-flow-v5-light.svg)

## Comandos, ferramentas e interface

| Ferramenta | Nível de risco | Finalidade |
| :--- | :--- | :--- |
| `bid_qual_check` | R0 (Somente leitura) | Avalia checklists de habilitação JSON/YAML (`file` ou `material`) contra BQ-001…BQ-008 |

Veja todas as 8 regras em [docs/configuration.md](docs/configuration.md).

## Configuração

Pronto para uso com `rules/bid-qual-check.yaml`. Sobrescreva `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes` ou `timeoutMs` (padrão `120000`) em `cordis.patch.yml`. Detalhes em [docs/configuration.md](docs/configuration.md).

## Limites de segurança, permissões e limitações conhecidas

- **Somente leitura e offline**: Não altera arquivos originais, não faz chamadas de rede nem chama modelos externos.
- **Apenas pré-conferência de checklist**: Não decide habilitação nem inabilitação de licitantes; a decisão pertence exclusivamente à comissão.
- **Transparência de citações**: Regras sem trecho legal literal são declaradas e validadas por `check:citations`.

## Compatibilidade

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (modo PTC padrão de `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Verificador offline somente leitura

## Extensões e uso avançado

- Preencha `values` em `BQ-004` (ex.: `["符合", "不符合", "需澄清"]`) para ativar a validação institucional de conclusões.
- Instale o pacote `tender` completo via `dsh-check-pack` (`./install-pack.sh --pack tender`).

## FAQ

**P: Por que a amostra relata `skipped: 1`?**
R: `BQ-004` depende do vocabulário institucional (`values`), que vem vazio por padrão até ser configurado.

**P: O que acontece se não existir a coluna de comprovantes?**
R: `BQ-003` relata `skipped` como não aplicável; se a coluna existir com células vazias, cada linha vazia é reportada.

**P: `BQ-007` detecta duplicatas com espaços extras como `3` e ` 3 `?**
R: Sim, espaços em branco são ignorados na verificação de unicidade.

## Ecossistema e interoperabilidade

- Parte do domínio `tender` no `dsh-check-pack`; atua junto com `dsh-bid-ca-precheck` e `dsh-tender-requirements`.
- Veja todos os plugins PerryLink em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```bash
pnpm install
pnpm run check
```

Licenciado sob [Apache-2.0](LICENSE).
