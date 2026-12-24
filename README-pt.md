# dsh-bid-qual-check

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[中文](README.md) | [English](README-en.md)

Verifique linha a linha a completude de fechamento das listas de qualificação de licitantes contra um pacote de regras versionado (BQ-001…BQ-008), sinalizando critérios, dados reais, evidências, fechamento de itens de veto e marcadores de modelo ausentes.

![dsh-bid-qual-check tool card](docs/assets/dsh-bid-qual-check-tool-card-2026-12-13.png)

## Visão geral

`dsh-bid-qual-check` é um plugin verificador local somente leitura do DeepSeek Harness (DSH) para especialistas em licitações, agências licitadoras e assistentes de revisão de qualificação. Ele avalia listas JSON/YAML contra `rules/bid-qual-check.yaml`, apontando lacunas por linha e coluna em critérios, dados do licitante, evidências de apoio, vocabulários institucionais de parecer, fechamento de veto, cabeçalhos, numeração única e marcadores remanescentes.

## Início rápido

### 1. Instalar o plugin

```bash
dsh plugin --profile <name> add dsh-bid-qual-check
```

### 2. Executar com o exemplo incluído

Pergunte no chat do DeepSeek Harness:

> Run this check on the bundled sample and tell me how many issues were found and their severity levels.

Ou execute o script incluído:

```bash
node samples/quickstart/run.mjs
```

O plugin avalia `samples/quickstart/input/BQ-001-unsafe.json` e reporta os achados (1 `warn`, `skipped: 1`) com localizadores de linha e coluna.

![dsh-bid-qual-check quickstart example](docs/assets/quickstart.png)

## Principais recursos

- **8 regras de fechamento (BQ-001…BQ-008)**: Cobre critérios/requisitos, dados reais do licitante, evidências, listas permitidas de parecer, fechamento de itens de veto, cabeçalhos de projeto/licitante, números de sequência únicos e marcadores de modelo.
- **Fechamento triplo de itens de veto**: `BQ-005` verifica se cada linha marcada como item de veto (`是`/`Y`/`yes`/`true`/`否决项`/`√`) preenche dados reais, evidência e parecer em conjunto.
- **Regras orientadas a dados e guardas de citação**: As regras ficam em `rules/bid-qual-check.yaml` e são validadas no carregamento para que `derived-from-principle` seja limitado a `warn` e `institutional-configuration` a `info`.
- **Relatório explícito de `skipped`**: Listas de parecer não configuradas (`BQ-004` `values`) ou colunas ausentes reportam `skipped` explicitamente em vez de aprovar silenciosamente.

## Como funciona

Executando puramente localmente como ESM somente leitura sem rede ou chamadas LLM, a ferramenta aceita `file` ou `material` inline, avalia regras de cabeçalho, linha e coluna, e emite `issues`, `skipped`, `warnings` e um aviso legal obrigatório.

![dsh-bid-qual-check workflow](docs/assets/dsh-bid-qual-check-flow-v5-light.svg)

## Comandos, ferramentas e interface

| Ferramenta | Nível de risco | Finalidade |
|---|---|---|
| `bid_qual_check` | R0 (Somente leitura) | Avalia listas JSON/YAML de qualificação de licitantes (`file` ou `material`) contra BQ-001…BQ-008 |

Consulte [docs/configuration.md](docs/configuration.md) para todas as 8 regras, referências legais e chaves de configuração.

## Configuração

Funciona imediatamente com `rules/bid-qual-check.yaml`. Substitua `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes` ou `timeoutMs` (padrão `120000`) em `cordis.patch.yml`. Detalhes completos estão em [docs/configuration.md](docs/configuration.md).

## Limites de segurança, permissões e limitações conhecidas

- **Somente leitura e offline**: Nunca modifica arquivos de origem, não faz chamadas de rede e não invoca modelos externos.
- **Apenas pré-verificação de lista**: Não determina elegibilidade do licitante, qualificação aprovada/reprovada ou rejeição de proposta; essas decisões pertencem exclusivamente à comissão de revisão.
- **Transparência de citações**: Regras sem trechos legais literais são rotuladas conforme apropriado e verificadas por `check:citations` e testes automatizados.

## Compatibilidade

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-alpha.1 <0.5.0-0` · Node.js `>=24.9.0 <25` · Verificador de regras offline somente leitura
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **6,037** (2026-10-07 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-10-07:2026-12-21/dsh-bid-qual-check); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

## Extensões e uso avançado

- Preencha `BQ-004` `values` (por exemplo, `["符合", "不符合", "需澄清"]`) para ativar verificações institucionais de parecer.
- Instale com toda a suíte `tender` via [dsh-check-pack](https://github.com/PerryLink/dsh-check-pack) (`./install-pack.sh --pack tender`).

## Perguntas frequentes

**P: Por que o exemplo de início rápido reporta `skipped: 1`?**
R: `BQ-004` depende do vocabulário de parecer da sua organização (`values`), que vem vazio por design até ser configurado.

**P: O que acontece se a lista não tiver coluna de "evidência"?**
R: `BQ-003` reporta `skipped` como não aplicável; se a coluna existir com células em branco, cada linha vazia é reportada.

**P: O `BQ-007` detecta IDs duplicados com espaços extras como `3` e ` 3 `?**
R: Sim. Espaços em branco são ignorados ao verificar a unicidade da sequência.

## Ecossistema e interoperabilidade

- Parte do pacote de domínio `tender` em [dsh-check-pack](https://github.com/PerryLink/dsh-check-pack); combina com [dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck) e [dsh-tender-requirements](https://github.com/PerryLink/dsh-tender-requirements).
- Navegue por todos os 99 plugins DSH da PerryLink em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```bash
pnpm install
pnpm run check
```

`pnpm run check` executa `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Licenciado sob [Apache-2.0](LICENSE).

<!-- automd:footer -->
