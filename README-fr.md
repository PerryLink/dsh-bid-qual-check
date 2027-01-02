# dsh-bid-qual-check

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Vérifie ligne par ligne la complétude des grilles de qualification des soumissionnaires à l'aide d'un jeu de règles versionné (BQ-001…BQ-008), en signalant critères manquants, éléments factuels, justificatifs, clôture des critères éliminatoires et espaces réservés.

![Carte outil dsh-bid-qual-check](docs/assets/dsh-bid-qual-check-tool-card-2026-12-13.png)

## Présentation

`dsh-bid-qual-check` est un plugin local et en lecture seule pour DeepSeek Harness (DSH) destiné aux spécialistes des appels d'offres et assistants de revue de qualification. Il contrôle les grilles JSON/YAML selon `rules/bid-qual-check.yaml` et pointe précisément chaque ligne et colonne incomplète sans jamais trancher l'éligibilité.

## Démarrage rapide

### 1. Installer le plugin

```bash
dsh plugin --profile <name> add dsh-bid-qual-check
```

### Premier essai après installation

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

*(Exemple inclus : `samples/quickstart/input/BQ-001-unsafe.json`)*

### 2. Exécuter l'exemple inclus

```bash
node samples/quickstart/run.mjs
```

Évalue `samples/quickstart/input/BQ-001-unsafe.json` et retourne les écarts (`1 warn`, `skipped: 1`) avec repères de ligne et colonne.

![Exemple démarrage rapide dsh-bid-qual-check](docs/assets/quickstart.png)

## Fonctionnalités clés

- **8 règles de complétude (BQ-001…BQ-008)** : Couvre exigences, situation du soumissionnaire, justificatifs, liste de conclusions, triple clôture éliminatoire, en-têtes projet/soumissionnaire, unicité des numéros et espaces réservés.
- **Triple clôture des critères éliminatoires** : `BQ-005` vérifie que toute ligne éliminatoire (`是`/`Y`/`yes`/`true`/`否决项`/`√`) renseigne à la fois situation, justificatif et conclusion.
- **Règles déclaratives et garde-fous de citations** : Règles dans `rules/bid-qual-check.yaml` validées au chargement pour l'unicité des ID et le plafond de sévérité.
- **Statut `skipped` explicite** : Une liste `BQ-004` (`values`) vide ou une colonne absente est signalée `skipped`, jamais validée silencieusement.

## Fonctionnement

Exécuté localement en ESM lecture seule sans réseau ni LLM externe : lit `file` ou `material` en ligne, applique les règles d'en-tête, de ligne et de colonne et renvoie `issues`, `skipped`, `warnings` et avertissement légal.

![Flux de travail dsh-bid-qual-check](docs/assets/dsh-bid-qual-check-flow-v5-light.svg)

## Commandes, outils et interface

| Outil | Niveau de risque | Rôle |
| :--- | :--- | :--- |
| `bid_qual_check` | R0 (Lecture seule) | Évalue les grilles de qualification JSON/YAML (`file` ou `material`) selon BQ-001…BQ-008 |

Voir les 8 règles dans [docs/configuration.md](docs/configuration.md).

## Configuration

Prêt à l'emploi avec `rules/bid-qual-check.yaml`. Surchargez `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes` ou `timeoutMs` (`120000` par défaut) dans `cordis.patch.yml`. Détails dans [docs/configuration.md](docs/configuration.md).

## Sécurité, permissions et limites connues

- **Lecture seule et hors ligne** : Aucune modification de fichier source, aucun appel réseau ni modèle externe.
- **Pré-contrôle uniquement** : Ne décide ni de la qualification ni du rejet d'un candidat ; seule la commission est compétente.
- **Transparence des citations** : Les règles sans extrait textuel légal sont explicitement marquées et contrôlées par `check:citations`.

## Compatibilité

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (mode PTC par défaut de `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Vérificateur hors ligne en lecture seule

## Extensions et usage avancé

- Renseignez `values` sur `BQ-004` (ex. `["符合", "不符合", "需澄清"]`) pour activer le contrôle des conclusions internes.
- Installez tout le pack `tender` via `dsh-check-pack` (`./install-pack.sh --pack tender`).

## FAQ

**Q : Pourquoi l'exemple renvoie-t-il `skipped: 1` ?**
R : `BQ-004` dépend de votre vocabulaire interne (`values`), laissé vide par défaut jusqu'à configuration.

**Q : Que se passe-t-il si la colonne justificatifs est totalement absente ?**
R : `BQ-003` renvoie `skipped` (non applicable) ; si la colonne existe avec des cellules vides, chaque ligne concernée est signalée.

**Q : `BQ-007` repère-t-il les doublons avec espaces tels que `3` et ` 3 ` ?**
R : Oui, les espaces sont ignorés lors du contrôle d'unicité.

## Écosystème et interopérabilité

- Membre du domaine `tender` de `dsh-check-pack` ; se combine avec `dsh-bid-ca-precheck` et `dsh-tender-requirements`.
- Catalogue complet des plugins PerryLink dans [docs/family.md](docs/family.md).

## Développement et licence

```bash
pnpm install
pnpm run check
```

Distribué sous licence [Apache-2.0](LICENSE).
