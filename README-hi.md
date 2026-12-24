# dsh-bid-qual-check

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[中文](README.md) | [English](README-en.md)

संस्करणित नियम पैक (BQ-001…BQ-008) के विरुद्ध बोलीदाता योग्यता जांच सूचियों को पंक्ति-दर-पंक्ति जांचें, और लापता मानदंड, वास्तविक डेटा, साक्ष्य, वीटो-आइटम समापन और टेम्पलेट प्लेसहोल्डर्स को चिह्नित करें।

![dsh-bid-qual-check tool card](docs/assets/dsh-bid-qual-check-tool-card-2026-12-13.png)

## अवलोकन

`dsh-bid-qual-check` बोली विशेषज्ञों, निविदा एजेंसियों और योग्यता समीक्षा सहायकों के लिए एक स्थानीय, केवल-पढ़ने वाला DeepSeek Harness (DSH) चेकर प्लगइन है। यह `rules/bid-qual-check.yaml` के विरुद्ध JSON/YAML योग्यता सूचियों का मूल्यांकन करता है और मानदंड, वास्तविक डेटा, सहायक साक्ष्य, संस्थागत निर्णय शब्दावली, वीटो-आइटम समापन, हेडर, अद्वितीय संख्यांकन और बचे हुए प्लेसहोल्डर्स में पंक्ति-और-कॉलम कमियाँ उजागर करता है।

## त्वरित शुरुआत

### 1. प्लगइन इंस्टॉल करें

```bash
dsh plugin --profile <name> add dsh-bid-qual-check
```

### 2. बंडल किए गए नमूने के साथ चलाएं

DeepSeek Harness चैट में पूछें:

> Run this check on the bundled sample and tell me how many issues were found and their severity levels.

या बंडल की गई स्क्रिप्ट चलाएं:

```bash
node samples/quickstart/run.mjs
```

प्लगइन `samples/quickstart/input/BQ-001-unsafe.json` का मूल्यांकन करता है और पंक्ति व कॉलम लोकेटर के साथ निष्कर्ष (1 `warn`, `skipped: 1`) रिपोर्ट करता है।

![dsh-bid-qual-check quickstart example](docs/assets/quickstart.png)

## मुख्य क्षमताएँ

- **8 समापन नियम (BQ-001…BQ-008)**: मानदंड/आवश्यकताएँ, बोलीदाता के वास्तविक डेटा, साक्ष्य, निर्णय अनुमति सूचियाँ, वीटो-आइटम समापन, परियोजना/बोलीदाता हेडर, अद्वितीय अनुक्रम संख्याएँ और टेम्पलेट प्लेसहोल्डर्स को कवर करता है।
- **वीटो-आइटम ट्रिपल समापन**: `BQ-005` सत्यापित करता है कि वीटो आइटम (`是`/`Y`/`yes`/`true`/`否决项`/`√`) के रूप में चिह्नित प्रत्येक पंक्ति में वास्तविक डेटा, साक्ष्य और निर्णय एक साथ भरे हों।
- **डेटा-संचालित नियम और उद्धरण सुरक्षा**: नियम `rules/bid-qual-check.yaml` में हैं और लोड समय पर मान्य होते हैं ताकि `derived-from-principle` `warn` पर और `institutional-configuration` `info` पर सीमित रहे।
- **स्पष्ट `skipped` रिपोर्टिंग**: अनकॉन्फ़िगर निर्णय सूचियाँ (`BQ-004` `values`) या अनुपस्थित कॉलम चुपचाप पास होने के बजाय स्पष्ट रूप से `skipped` रिपोर्ट करते हैं।

## यह कैसे काम करता है

शून्य नेटवर्क या LLM कॉल के साथ पूरी तरह से स्थानीय रूप से केवल-पढ़ने वाले ESM के रूप में चलते हुए, यह टूल `file` या इनलाइन `material` स्वीकार करता है, हेडर, पंक्ति और कॉलम नियमों का मूल्यांकन करता है, और संरचित `issues`, `skipped`, `warnings` व अनिवार्य अस्वीकरण उत्सर्जित करता है।

![dsh-bid-qual-check workflow](docs/assets/dsh-bid-qual-check-flow-v5-light.svg)

## कमांड, टूल और UI

| टूल | जोखिम स्तर | उद्देश्य |
|---|---|---|
| `bid_qual_check` | R0 (केवल-पढ़ने के लिए) | BQ-001…BQ-008 के विरुद्ध JSON/YAML बोलीदाता योग्यता सूचियों (`file` या `material`) का मूल्यांकन करता है |

सभी 8 नियमों, वैधानिक संदर्भों और कॉन्फ़िग कुंजियों के लिए [docs/configuration.md](docs/configuration.md) देखें।

## कॉन्फ़िगरेशन

`rules/bid-qual-check.yaml` के साथ तुरंत काम करता है। `cordis.patch.yml` में `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes`, या `timeoutMs` (डिफ़ॉल्ट `120000`) को ओवरराइड करें। पूर्ण विवरण [docs/configuration.md](docs/configuration.md) में हैं।

## सुरक्षा सीमाएँ, अनुमतियाँ और ज्ञात सीमाएँ

- **केवल-पढ़ने के लिए और ऑफ़लाइन**: स्रोत फ़ाइलों को कभी संशोधित नहीं करता, शून्य नेटवर्क कॉल करता है, और कोई बाहरी मॉडल कॉल नहीं करता।
- **केवल चेकलिस्ट पूर्व-जांच**: बोलीदाता पात्रता, पास/फ़ेल योग्यता या बोली अस्वीकृति तय नहीं करता—ये निर्णय केवल योग्यता समीक्षा समिति के हैं।
- **उद्धरण पारदर्शिता**: बिना शब्दशः वैधानिक अंश वाले नियमों को तदनुसार लेबल किया जाता है और `check:citations` व स्वचालित परीक्षणों द्वारा लागू किया जाता है।

## संगतता

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-alpha.1 <0.5.0-0` · Node.js `>=24.9.0 <25` · ऑफ़लाइन केवल-पढ़ने वाला नियम चेकर
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm कुल डाउनलोड: **6,037** (2026-10-07 से 2026-12-21, [आधिकारिक API](https://api.npmjs.org/downloads/point/2026-10-07:2026-12-21/dsh-bid-qual-check); npm आधिकारिक गणना, CI/मिरर/बॉट सहित)
<!-- /automd:npm-downloads -->

## विस्तार और उन्नत उपयोग

- संस्थागत निर्णय जांच सक्रिय करने के लिए `BQ-004` `values` (जैसे `["符合", "不符合", "需澄清"]`) भरें।
- [dsh-check-pack](https://github.com/PerryLink/dsh-check-pack) (`./install-pack.sh --pack tender`) के माध्यम से संपूर्ण `tender` सुइट के साथ इंस्टॉल करें।

## सामान्य प्रश्न

**प्र: त्वरित शुरुआत नमूना `skipped: 1` क्यों रिपोर्ट करता है?**
उ: `BQ-004` आपके संगठन की निर्णय शब्दावली (`values`) पर निर्भर करता है, जो कॉन्फ़िगर होने तक डिफ़ॉल्ट रूप से खाली रहती है।

**प्र: यदि सूची में कोई "साक्ष्य" कॉलम ही न हो तो क्या होता है?**
उ: `BQ-003` लागू नहीं के रूप में `skipped` रिपोर्ट करता है; यदि कॉलम खाली सेल के साथ मौजूद है, तो प्रत्येक खाली पंक्ति रिपोर्ट की जाती है।

**प्र: क्या `BQ-007` अतिरिक्त रिक्त स्थान वाले डुप्लिकेट ID जैसे `3` और ` 3 ` पकड़ता है?**
उ: हाँ। अनुक्रम विशिष्टता की जांच करते समय व्हाइटस्पेस को नज़रअंदाज़ किया जाता है।

## पारिस्थितिकी तंत्र और अंतरसंचालनीयता

- [dsh-check-pack](https://github.com/PerryLink/dsh-check-pack) में `tender` डोमेन पैक का हिस्सा; [dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck) और [dsh-tender-requirements](https://github.com/PerryLink/dsh-tender-requirements) के साथ जुड़ता है।
- [docs/family.md](docs/family.md) में सभी 99 PerryLink DSH प्लगइन देखें।

## विकास और लाइसेंस

```bash
pnpm install
pnpm run check
```

`pnpm run check` `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile` चलाता है।

[Apache-2.0](LICENSE) के तहत लाइसेंस प्राप्त।

<!-- automd:footer -->
