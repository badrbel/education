# Education Intelligence Platform
### منصة الذكاء الاصطناعي لهندسة وتدقيق المحتوى التعليمي

[![Architecture](https://img.shields.io/badge/Architecture-Multi--Agent_Pipeline-0A66C2?style=flat-square)](#system-architecture--بنية-النظام)
[![Verification](https://img.shields.io/badge/Quality_Gate-12--Criteria_Zero_Hallucination-10B981?style=flat-square)](#12-point-verification-engine--محرك-التدقيق)
[![Runtime](https://img.shields.io/badge/Stack-JavaScript_%7C_Node.js_%7C_HTML5-6366F1?style=flat-square)](#quick-start--التشغيل-السريع)
[![Bilingual](https://img.shields.io/badge/Language-Arabic_%7C_French_%7C_English-F59E0B?style=flat-square)](#overview--نظرة-عامة)

---

## Overview // نظرة عامة

**Education Intelligence Platform** is an end-to-end educational content engineering and curriculum orchestration system. It combines a **multi-agent data harvesting and verification pipeline** (`agents/`, `pipeline/`) with a high-performance interactive learning interface (`index.html`, `app.js`, `server.js`).

Rather than relying on unverified scraping or raw LLM generation, this platform enforces a strict **12-point deterministic quality gate** to eliminate cross-level curriculum leakage, broken resources, and AI hallucinations before publishing structured lessons, summaries, exercises, and exam dossiers.

**منصة هندسة المحتوى التعليمي الذكي** هي منظومة متكاملة تجمع بين **خط أنابيب متعدد الوكلاء (`agents/` و `pipeline/`)** لاستخلاص وتصنيف الموارد التعليمية، وبين **واجهة تعليمية تفاعلية** تعرض الدروس، الملخصات، التمارين، والشروحات المرئية بعد مرورها عبر محرك تدقيق صارم من 12 معياراً لضمان دقة المناهج وانعدام الهلوسة (Zero Hallucination).

---

## System Architecture // بنية النظام

```text
education/
├── agents/                          # Specialized AI agents for curriculum mapping & auditing
├── pipeline/                        # Automated ingestion, deduplication & verification workflows
├── data/                            # Structured curriculum modules & subject taxonomies
├── assets/ & thumbnails/            # Optimized visual assets & media previews
├── index.html                       # Interactive Student & Educator Command UI
├── app.js                           # Client-side state engine, filtering & lesson player
├── styles.css                       # Responsive RTL/LTR design system
├── server.js                        # Lightweight Node.js local development server
└── *_REPORT.md                      # Automated data completeness & quality audit logs
```

---

## 12-Point Verification Engine // محرك التدقيق (12 معياراً)

Every educational resource processed by the pipeline is validated against 12 automated criteria prior to deployment:

1. **Curriculum Level Alignment:** Strict verification against target grade syllabi.
2. **Subject Classification:** Accurate mapping across core academic subjects.
3. **Lesson ID Integrity:** Direct binding to canonical lesson identifiers (`lessonId`).
4. **Resource Type Validation:** Categorization into `video`, `exam`, `summary`, `exercise`, or `review`.
5. **Direct URL Resolution:** Elimination of search redirect URLs or generic channel links.
6. **Zero Search-Query Leakage:** Rejection of unverified query strings.
7. **Media Identifier Validation:** Cryptographic/format validation of media IDs and thumbnails.
8. **Duplicate Suppression:** Cross-lesson deduplication of identical resources.
9. **Educator & Source Attribution:** Verification of subject-matter specialization.
10. **Zero-Hallucination Policy:** Strict schema enforcement with no synthetic placeholder URLs.
11. **Cross-Level Leakage Prevention:** Automated filtering of adjacent grade material.
12. **Title-to-Lesson Semantic Coherence:** Verification that content titles match the assigned lesson scope.

---

## Quick Start // التشغيل السريع

```bash
# Run the local development server
node server.js
```

Or open `index.html` directly in any modern browser.

---

<div align="center">

**Engineered by [Belaidouni Badr Islam](https://github.com/badrbel)**  
*Research. Engineer. Experiment. Build.*

</div>
