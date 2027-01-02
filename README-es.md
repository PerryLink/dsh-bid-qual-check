# dsh-bid-qual-check

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Verifica fila por fila el cierre completo de listas de requisitos de calificación de licitadores con reglas versionadas (BQ-001…BQ-008), señalando criterios faltantes, situación real, evidencia, cierre de ítems de veto y marcadores de plantilla.

![Tarjeta de herramienta dsh-bid-qual-check](docs/assets/dsh-bid-qual-check-tool-card-2026-12-13.png)

## Descripción general

`dsh-bid-qual-check` es un plugin local y de solo lectura para DeepSeek Harness (DSH) dirigido a especialistas en licitaciones, agencias y asistentes de revisión de calificación. Evalúa listas JSON/YAML frente a `rules/bid-qual-check.yaml` y señala con exactitud de fila y columna las lagunas de cierre sin emitir dictámenes.

## Inicio rápido

### 1. Instala el plugin

```bash
dsh plugin --profile <name> add dsh-bid-qual-check
```

### Primera prueba tras instalar

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

*(Muestra incluida: `samples/quickstart/input/BQ-001-unsafe.json`)*

### 2. Ejecuta la muestra incluida

```bash
node samples/quickstart/run.mjs
```

Evalúa `samples/quickstart/input/BQ-001-unsafe.json` y devuelve hallazgos (`1 warn`, `skipped: 1`) con ubicadores de fila y columna.

![Ejemplo de inicio rápido dsh-bid-qual-check](docs/assets/quickstart.png)

## Capacidades principales

- **8 reglas de cierre (BQ-001…BQ-008)**: Cubre requisitos, situación real del licitador, evidencia, lista de veredictos, cierre de ítems de veto, encabezados proyecto/licitador, numeración única y marcadores de plantilla.
- **Triple cierre de ítems de veto**: `BQ-005` exige que toda fila marcada como veto (`是`/`Y`/`yes`/`true`/`否决项`/`√`) complete situación real, evidencia y veredicto juntos.
- **Reglas separadas y control de citas**: Reglas definidas en `rules/bid-qual-check.yaml` con límites estrictos de severidad al cargar.
- **Reporte explícito de `skipped`**: Vocabularios vacíos (`BQ-004` `values`) o columnas ausentes se informan como `skipped`, nunca como aprobados en silencio.

## Cómo funciona

Se ejecuta localmente como ESM de solo lectura sin red ni modelos externos: lee `file` o `material` en línea, aplica reglas de encabezado, fila y columna y emite `issues`, `skipped`, `warnings` y descargo de responsabilidad.

![Flujo de trabajo dsh-bid-qual-check](docs/assets/dsh-bid-qual-check-flow-v5-light.svg)

## Comandos, herramientas e interfaz

| Herramienta | Nivel de riesgo | Propósito |
| :--- | :--- | :--- |
| `bid_qual_check` | R0 (Solo lectura) | Evalúa listas de calificación JSON/YAML (`file` o `material`) con BQ-001…BQ-008 |

Consulta las 8 reglas en [docs/configuration.md](docs/configuration.md).

## Configuración

Funciona de serie con `rules/bid-qual-check.yaml`. Puedes sobrescribir `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes` o `timeoutMs` (por defecto `120000`) en `cordis.patch.yml`. Más detalles en [docs/configuration.md](docs/configuration.md).

## Límites de seguridad, permisos y limitaciones conocidas

- **Solo lectura y sin conexión**: No modifica archivos originales, no realiza llamadas de red ni invoca modelos externos.
- **Solo pre-chequeo de lista**: No decide la elegibilidad ni el rechazo de un licitador; esa decisión corresponde exclusivamente al comité de calificación.
- **Transparencia de citas**: Las reglas sin texto literal legal quedan declaradas y verificadas por `check:citations`.

## Compatibilidad

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (modo PTC por defecto de `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Verificador de reglas local de solo lectura

## Extensiones y uso avanzado

- Completa `values` en `BQ-004` (p. ej. `["符合", "不符合", "需澄清"]`) para activar la validación institucional de veredictos.
- Instala el paquete `tender` completo con `dsh-check-pack` (`./install-pack.sh --pack tender`).

## FAQ

**P: ¿Por qué la muestra informa `skipped: 1`?**
R: `BQ-004` depende del vocabulario institucional (`values`), que viene vacío por diseño hasta ser configurado.

**P: ¿Qué ocurre si falta por completo la columna de evidencia?**
R: `BQ-003` se reporta como `skipped` (no aplicable); si la columna existe con celdas vacías, se reporta cada fila incompleta.

**P: ¿`BQ-007` detecta duplicados con espacios como `3` y ` 3 `?**
R: Sí, ignora espacios al comprobar la unicidad de secuencia.

## Ecosistema e interoperabilidad

- Miembro del dominio `tender` en `dsh-check-pack`; se combina con `dsh-bid-ca-precheck` y `dsh-tender-requirements`.
- Consulta el catálogo completo de plugins en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```bash
pnpm install
pnpm run check
```

Publicado bajo licencia [Apache-2.0](LICENSE).
