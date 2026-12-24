# dsh-bid-qual-check

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[中文](README.md) | [English](README-en.md)

Verifique fila por fila la integridad de cierre de las listas de calificación de licitadores frente a un paquete de reglas versionado (BQ-001…BQ-008), señalando criterios, datos reales, evidencia, cierre de elementos de veto y marcadores de posición faltantes.

![dsh-bid-qual-check tool card](docs/assets/dsh-bid-qual-check-tool-card-2026-12-13.png)

## Descripción general

`dsh-bid-qual-check` es un complemento verificador local de solo lectura de DeepSeek Harness (DSH) para especialistas en licitaciones, agencias licitadoras y asistentes de revisión de calificaciones. Evalúa listas JSON/YAML frente a `rules/bid-qual-check.yaml`, revelando brechas por fila y columna en criterios, datos del licitador, evidencia de respaldo, vocabularios institucionales de dictamen, cierre de veto, encabezados, numeración única y marcadores pendientes.

## Inicio rápido

### 1. Instalar el complemento

```bash
dsh plugin --profile <name> add dsh-bid-qual-check
```

### 2. Ejecutar con el ejemplo incluido

Pregunte en el chat de DeepSeek Harness:

> Run this check on the bundled sample and tell me how many issues were found and their severity levels.

O ejecute el script incluido:

```bash
node samples/quickstart/run.mjs
```

El complemento evalúa `samples/quickstart/input/BQ-001-unsafe.json` e informa los hallazgos (1 `warn`, `skipped: 1`) con localizadores de fila y columna.

![dsh-bid-qual-check quickstart example](docs/assets/quickstart.png)

## Capacidades principales

- **8 reglas de cierre (BQ-001…BQ-008)**: Cubre criterios/requisitos, datos reales del licitador, evidencia, listas permitidas de dictamen, cierre de elementos de veto, encabezados de proyecto/licitador, números de secuencia únicos y marcadores de plantilla.
- **Triple cierre de elementos de veto**: `BQ-005` verifica que cada fila marcada como veto (`是`/`Y`/`yes`/`true`/`否决项`/`√`) complete conjuntamente datos reales, evidencia y dictamen.
- **Reglas basadas en datos y controles de citas**: Las reglas residen en `rules/bid-qual-check.yaml` y se validan al cargarse para que `derived-from-principle` se limite a `warn` e `institutional-configuration` se limite a `info`.
- **Informe explícito de `skipped`**: Las listas de dictamen sin configurar (`BQ-004` `values`) o las columnas ausentes se informan como `skipped` explícitamente en lugar de aprobarse en silencio.

## Cómo funciona

Ejecutándose de forma puramente local como ESM de solo lectura sin red ni llamadas LLM, la herramienta acepta `file` o `material` en línea, evalúa reglas de encabezado, fila y columna, y emite `issues`, `skipped`, `warnings` y un descargo de responsabilidad obligatorio.

![dsh-bid-qual-check workflow](docs/assets/dsh-bid-qual-check-flow-v5-light.svg)

## Comandos, herramientas e interfaz

| Herramienta | Nivel de riesgo | Propósito |
|---|---|---|
| `bid_qual_check` | R0 (Solo lectura) | Evalúa listas JSON/YAML de calificación de licitadores (`file` o `material`) frente a BQ-001…BQ-008 |

Consulte [docs/configuration.md](docs/configuration.md) para las 8 reglas, referencias normativas y claves de configuración.

## Configuración

Funciona de inmediato con `rules/bid-qual-check.yaml`. Anule `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes` o `timeoutMs` (valor predeterminado `120000`) en `cordis.patch.yml`. Los detalles completos están en [docs/configuration.md](docs/configuration.md).

## Límites de seguridad, permisos y limitaciones conocidas

- **Solo lectura y sin conexión**: Nunca modifica archivos de origen, no realiza llamadas de red y no invoca modelos externos.
- **Solo verificación previa de lista**: No determina la elegibilidad del licitador, la calificación aprobada/reprobada ni el rechazo de ofertas; esas decisiones corresponden exclusivamente al comité de revisión.
- **Transparencia de citas**: Las reglas sin extractos legales textuales están etiquetadas en consecuencia y validadas por `check:citations` y pruebas automatizadas.

## Compatibilidad

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-alpha.1 <0.5.0-0` · Node.js `>=24.9.0 <25` · Verificador de reglas de solo lectura sin conexión
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **6,037** (2026-10-07 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-10-07:2026-12-21/dsh-bid-qual-check); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

## Extensiones y uso avanzado

- Complete `BQ-004` `values` (por ejemplo, `["符合", "不符合", "需澄清"]`) para activar verificaciones institucionales de dictamen.
- Instale con toda la suite `tender` mediante [dsh-check-pack](https://github.com/PerryLink/dsh-check-pack) (`./install-pack.sh --pack tender`).

## Preguntas frecuentes

**P: ¿Por qué el ejemplo de inicio rápido informa `skipped: 1`?**
R: `BQ-004` depende del vocabulario de dictamen de su organización (`values`), que viene vacío por diseño hasta que se configure.

**P: ¿Qué ocurre si la lista no tiene columna de «evidencia»?**
R: `BQ-003` informa `skipped` como no aplicable; si la columna existe con celdas vacías, cada fila vacía se notifica.

**P: ¿`BQ-007` detecta IDs duplicados con espacios adicionales como `3` y ` 3 `?**
R: Sí. Los espacios en blanco se ignoran al verificar la unicidad de la secuencia.

## Ecosistema e interoperabilidad

- Forma parte del paquete de dominio `tender` en [dsh-check-pack](https://github.com/PerryLink/dsh-check-pack); se combina con [dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck) y [dsh-tender-requirements](https://github.com/PerryLink/dsh-tender-requirements).
- Explore los 99 complementos DSH de PerryLink en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```bash
pnpm install
pnpm run check
```

`pnpm run check` ejecuta `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Bajo licencia [Apache-2.0](LICENSE).

<!-- automd:footer -->
