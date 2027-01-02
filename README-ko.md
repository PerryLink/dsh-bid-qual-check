# dsh-bid-qual-check

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

입찰자 자격요건 점검표의 완결성을 버전 관리 규칙팩(BQ-001…BQ-008)으로 행 단위로 검사해 요구 내용, 입찰자 현황, 증빙 자료, 결격 항목 3요소 및 자리표시자 잔류를 정확히 표시합니다.

![dsh-bid-qual-check 도구 카드](docs/assets/dsh-bid-qual-check-tool-card-2026-12-13.png)

## 개요

`dsh-bid-qual-check`는 입찰 담당자, 입찰 대행사 및 자격심사 보조 인력을 위한 로컬 읽기 전용 DeepSeek Harness(DSH) 플러그인입니다. JSON/YAML 형식의 입찰자 자격요건 점검표를 `rules/bid-qual-check.yaml` 기준으로 평가해 요구사항, 입찰자 실제 현황, 증빙 자료, 기관 판정 어휘, 결격 항목 완결성, 헤더, 일련번호 유일성 및 자리표시자 누락을 행·열 위치와 함께 반환합니다.

## 빠른 시작

### 1. 플러그인 설치

```bash
dsh plugin --profile <name> add dsh-bid-qual-check
```

### 설치 후 첫 테스트 문장

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

*(내장 샘플: `samples/quickstart/input/BQ-001-unsafe.json`)*

### 2. 내장 샘플 실행

```bash
node samples/quickstart/run.mjs
```

`samples/quickstart/input/BQ-001-unsafe.json`을 평가해 차이(`warn` 1건, `skipped: 1`)와 행·열 위치를 출력합니다.

![dsh-bid-qual-check 빠른 시작 예시](docs/assets/quickstart.png)

## 핵심 기능

- **8개 완결성 규칙 (BQ-001…BQ-008)**: 자격요건/요구 내용, 입찰자 현황, 증빙 자료, 기관 결론 어휘, 결격 항목 3요소, 프로젝트/입찰자 헤더, 일련번호 유일성, 템플릿 자리표시자를 검사합니다.
- **결격 항목 3요소 점검**: `BQ-005`는 결격 표시(`是`/`Y`/`yes`/`true`/`否决项`/`√`) 행에서 실제 현황·증빙 자료·판정 결론이 모두 채워졌는지 확인합니다.
- **규칙 분리 및 인용 게이트**: 모든 규칙은 `rules/bid-qual-check.yaml`에 선언되며 로드 시 ID 유일성과 심각도 상한을 검증합니다.
- **명시적 `skipped` 보고**: `BQ-004` `values` 미설정 또는 열 전체 누락 시 묵시적 통과 대신 사유와 함께 `skipped`로 보고합니다.

## 동작 원리

네트워크 요청이나 외부 모델 호출 없이 로컬 읽기 전용 ESM으로 동작하며, `file` 경로 또는 인라인 `material`을 파싱해 `issues`, `skipped`, `warnings` 및 면책 조항을 반환합니다.

![dsh-bid-qual-check 워크플로](docs/assets/dsh-bid-qual-check-flow-v5-light.svg)

## 명령어, 도구 및 UI

| 도구명 | 위험 등급 | 역할 |
| :--- | :--- | :--- |
| `bid_qual_check` | R0 (읽기 전용) | 자격요건 점검표 JSON/YAML(`file` 또는 `material`)에 BQ-001…BQ-008을 실행해 차이 목록 반환 |

8개 규칙 상세 내용은 [docs/configuration.md](docs/configuration.md)를 참고하세요.

## 설정

기본으로 `rules/bid-qual-check.yaml`을 사용합니다. 필요 시 `cordis.patch.yml`에서 `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes`, `timeoutMs`(기본 `120000`)를 재정의할 수 있습니다. 자세한 설정은 [docs/configuration.md](docs/configuration.md)를 참고하세요.

## 보안 경계, 권한 및 알려진 제한사항

- **로컬·읽기 전용**: 원본 파일을 수정하지 않으며 네트워크 호출이나 외부 모델 호출이 없습니다.
- **점검표 사전 확인 전용**: 입찰자 적격 여부나 탈락 여부를 판정하지 않으며, 해당 권한은 자격심사위원회에 있습니다.
- **인용 투명성**: 원문 조항이 없는 규칙은 규칙팩에 명시되며 `check:citations`와 테스트 게이트로 검증됩니다.

## 호환성

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` PTC 기본 모드 지원) · Node.js `^24.22.3 || >=26.13.1` · 오프라인 읽기 전용 규칙 검사기

## 확장 및 고급 사용

- `BQ-004`의 `values`(예: `["符合", "不符合", "需澄清"]`)를 설정하면 기관별 결론 어휘 검사가 활성화됩니다.
- `dsh-check-pack`으로 `tender` 도메인 팩 전체를 설치할 수 있습니다(`./install-pack.sh --pack tender`).

## FAQ

**Q: 내장 샘플 실행 시 `skipped: 1`이 나오는 이유는 무엇인가요?**
A: `BQ-004`는 기관별 판정 어휘(`values`)에 의존하며 기본값이 비어 있어 의도적으로 `skipped` 처리됩니다.

**Q: 점검표에 "증빙 자료" 열 자체가 없으면 어떻게 되나요?**
A: 열 전체가 없으면 `BQ-003`은 해당 없음으로 `skipped` 처리되고, 열이 있으나 셀이 비어 있으면 행별로 누락을 보고합니다.

**Q: 번호 `3`과 ` 3 `은 중복으로 감지되나요?**
A: 네, `BQ-007`은 공백을 무시하고 일련번호 유일성을 검사합니다.

## 생태계 및 상호운용성

- `dsh-check-pack`의 `tender` 도메인 구성원이며 `dsh-bid-ca-precheck`, `dsh-tender-requirements`와 함께 사용할 수 있습니다.
- 전체 PerryLink 플러그인 목록은 [docs/family.md](docs/family.md)에서 확인하세요.

## 개발 및 라이선스

```bash
pnpm install
pnpm run check
```

[Apache-2.0](LICENSE) 라이선스로 배포됩니다.
