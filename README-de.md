# dsh-bid-qual-check

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Prüft Bieter-Eignungsprüflisten zeilenweise anhand eines versionierten Regelpakets (BQ-001…BQ-008) auf vollständigen Abschluss – inklusive Anforderungen, Bieterangaben, Nachweisen, Ausschlusskriterien und Platzhaltern.

![dsh-bid-qual-check Tool-Karte](docs/assets/dsh-bid-qual-check-tool-card-2026-12-13.png)

## Überblick

`dsh-bid-qual-check` ist ein lokales, schreibgeschütztes DeepSeek-Harness-(DSH)-Plugin für Vergabeteams und Eignungsprüfer. Es prüft JSON/YAML-Eignungsprüflisten gegen `rules/bid-qual-check.yaml` und markiert unvollständige Zeilen und Spalten exakt ohne Vergabeentscheidung.

## Schnellstart

### 1. Plugin installieren

```bash
dsh plugin --profile <name> add dsh-bid-qual-check
```

### Erster Test nach der Installation

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

*(Mitgeliefertes Beispiel: `samples/quickstart/input/BQ-001-unsafe.json`)*

### 2. Mitgeliefertes Beispiel ausführen

```bash
node samples/quickstart/run.mjs
```

Prüft `samples/quickstart/input/BQ-001-unsafe.json` und meldet Befunde (`1 warn`, `skipped: 1`) mit Zeilen- und Spaltenangabe.

![dsh-bid-qual-check Schnellstart-Beispiel](docs/assets/quickstart.png)

## Kernfunktionen

- **8 Abschlussregeln (BQ-001…BQ-008)**: Deckt Kriterien, Bieterangaben, Nachweise, interne Bewertungsvokabulare, Ausschlusskriterien, Projekt-/Bieter-Kopfdaten, eindeutige Nummern und Platzhalter ab.
- **Dreifach-Abschluss bei Ausschlusskriterien**: `BQ-005` prüft bei als Ausschlusskriterium markierten Zeilen (`是`/`Y`/`yes`/`true`/`否决项`/`√`), ob Angaben, Nachweis und Bewertung gemeinsam ausgefüllt sind.
- **Datengetriebene Regeln & Zitatprüfung**: Alle Regeln liegen in `rules/bid-qual-check.yaml` und werden beim Laden auf eindeutige IDs und Schweregradgrenzen geprüft.
- **Explizites `skipped`**: Unkonfigurierte `BQ-004`-Listen (`values`) oder fehlende Spalten werden ausdrücklich als `skipped` gemeldet statt still zu bestehen.

## Funktionsweise

Läuft rein lokal als schreibgeschütztes ESM ohne Netzwerk- oder Modellaufrufe: liest `file` oder Inline-`material`, prüft Kopf-, Zeilen- und Spaltenregeln und gibt `issues`, `skipped`, `warnings` sowie einen Haftungsausschluss zurück.

![dsh-bid-qual-check Ablaufdiagramm](docs/assets/dsh-bid-qual-check-flow-v5-light.svg)

## Befehle, Tools & Oberfläche

| Tool | Risikostufe | Zweck |
| :--- | :--- | :--- |
| `bid_qual_check` | R0 (Schreibgeschützt) | Prüft JSON/YAML-Eignungsprüflisten (`file` oder `material`) gegen BQ-001…BQ-008 |

Details zu allen 8 Regeln stehen in [docs/configuration.md](docs/configuration.md).

## Konfiguration

Sofort einsatzbereit mit `rules/bid-qual-check.yaml`. Überschreiben Sie bei Bedarf `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes` oder `timeoutMs` (Standard `120000`) in `cordis.patch.yml`. Details siehe [docs/configuration.md](docs/configuration.md).

## Sicherheitsgrenzen, Berechtigungen & bekannte Einschränkungen

- **Schreibgeschützt & offline**: Ändert keine Quelldateien, tätigt keine Netzwerkaufrufe und ruft keine externen Modelle auf.
- **Nur Checklisten-Vorprüfung**: Trifft keine Entscheidung über Eignung oder Ausschluss eines Bieters; dies obliegt allein dem Prüfungsausschuss.
- **Zitattransparenz**: Regeln ohne wörtlichen Gesetzestext sind gekennzeichnet und durch `check:citations` abgesichert.

## Kompatibilität

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (Standard-PTC-Modus ab `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Schreibgeschützter Offline-Regelprüfer

## Erweiterungen & fortgeschrittene Nutzung

- Befüllen Sie `values` in `BQ-004` (z. B. `["符合", "不符合", "需澄清"]`), um die interne Bewertungsvokabular-Prüfung zu aktivieren.
- Installieren Sie das gesamte `tender`-Paket über `dsh-check-pack` (`./install-pack.sh --pack tender`).

## FAQ

**F: Warum meldet das Beispiel `skipped: 1`?**
A: `BQ-004` benötigt Ihr eigenes Bewertungsvokabular (`values`), das standardmäßig leer ausgeliefert wird.

**F: Was passiert, wenn die Nachweisspalte komplett fehlt?**
A: `BQ-003` meldet `skipped` als nicht anwendbar; existiert die Spalte mit leeren Zellen, wird jede leere Zeile gemeldet.

**F: Erkennt `BQ-007` Duplikate mit Leerzeichen wie `3` und ` 3 `?**
A: Ja, Leerzeichen werden bei der Eindeutigkeitsprüfung ignoriert.

## Ökosystem & Interoperabilität

- Teil des `tender`-Pakets in `dsh-check-pack`; ergänzt `dsh-bid-ca-precheck` und `dsh-tender-requirements`.
- Vollständige Übersicht aller PerryLink-Plugins in [docs/family.md](docs/family.md).

## Entwicklung & Lizenz

```bash
pnpm install
pnpm run check
```

Veröffentlicht unter der [Apache-2.0](LICENSE)-Lizenz.
