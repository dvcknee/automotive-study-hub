# Automotive Study Hub

**Live site:** https://dvcknee.github.io/automotive-study-hub/

Personal study notes and exam-prep hub for **Digital Automotive Technology** courses at FPT University, built with VitePress and deployed on GitHub Pages.

> **Transparency note:** Most subject notes, glossaries, and practice MCQs in this repository were synthesized using an AI-assisted workflow (NotebookLM from course slides/textbooks + formula/technical review) to speed up personal study and quick lookup, rather than written completely by hand. Because official course slides for `FSD201` are not yet published on FPTU FLM, its 6 chapters are explicitly labeled as a **Pre-Syllabus Reference Pack** grounded in verified public documentation ([Autoware Foundation Architecture v1](https://autowarefoundation.github.io/autoware-documentation/main/design/autoware-architecture-v1/) and [Algorithms for Automated Driving](https://thomasfermi.github.io/Algorithms-for-Automated-Driving/)).

---

## Core Automotive Subjects (13 Courses · 156 Chapters · 490 MCQs)

> **Scope note:** This hub intentionally curates only core **Digital Automotive & Embedded Engineering** courses from the curriculum (general education and foundational software engineering courses are omitted, which is why semester numbers are non-consecutive).

### 1. Vehicle Systems & Dynamics
| Code | Subject | Term | Contents |
| :---: | :--- | :---: | :--- |
| [**ASI101**](https://dvcknee.github.io/automotive-study-hub/asi101/) | Introduction to Automotive System | Sem 1 | 18 chapters + formula appendix |
| [**MSA201**](https://dvcknee.github.io/automotive-study-hub/msa201/) | Modeling & Simulation for Automotive Systems | Sem 4 | 13 chapters, 65 practice MCQs |

### 2. Electrical, Circuits & Control
| Code | Subject | Term | Contents |
| :---: | :--- | :---: | :--- |
| [**EEI101**](https://dvcknee.github.io/automotive-study-hub/eei101/) | Electrical & Electronics Engineering | Sem 1 | 14 chapters |
| [**DIC201**](https://dvcknee.github.io/automotive-study-hub/dic201/) | Digital Circuits | Sem 3 | 14 chapters (notes + slide viewer) |
| [**MCE201**](https://dvcknee.github.io/automotive-study-hub/mce201/) | Measurement & Control Engineering | Sem 4 | 12 chapters |
| [**AEE301**](https://dvcknee.github.io/automotive-study-hub/aee301/) | Automotive Electricity & Electronics | Sem 5 | 15 chapters, 75 practice MCQs |

### 3. Embedded Systems, RTOS & Classic AUTOSAR
| Code | Subject | Term | Contents |
| :---: | :--- | :---: | :--- |
| [**EBS211**](https://dvcknee.github.io/automotive-study-hub/ebs211/) | Embedded Systems (NXP S32K144 / ARM Cortex-M4F) | Sem 3 | 9 chapters, 45 practice MCQs |
| [**EBS311**](https://dvcknee.github.io/automotive-study-hub/ebs311/) | Advanced Embedded Systems (FlexCAN & FreeRTOS) | Sem 4 | 12 chapters, 60 practice MCQs |
| [**PEB301**](https://dvcknee.github.io/automotive-study-hub/peb301/) | Practice of Embedded System (MaaZEDU S32K144) | Sem 5 | 7 lab modules, 35 practice MCQs |
| [**ATS301**](https://dvcknee.github.io/automotive-study-hub/ats301/) | AUTOSAR Design and Modeling (Classic AUTOSAR) | Sem 6 | 5 parts (S1–60 + 30 CQs), 25 practice MCQs |

### 4. Autonomous Driving, Embedded Linux & Signal Processing
| Code | Subject | Term | Contents |
| :---: | :--- | :---: | :--- |
| [**FSD201**](https://dvcknee.github.io/automotive-study-hub/fsd201/) | Fundamentals of Self-Driving Cars *(Pre-Syllabus Ref)* | Sem 5 | 6 chapters, 30 practice MCQs (Autoware v1 & Open AD) |
| [**LOS201**](https://dvcknee.github.io/automotive-study-hub/los201/) | Linux & Open Source Platform (Yocto / PREEMPT_RT) | Sem 5 | 19 chapters, 95 practice MCQs |
| [**DGT302**](https://dvcknee.github.io/automotive-study-hub/dgt302/) | Digital Signal Processing (Proakis & Manolakis) | Sem 5 | 12 chapters, 60 practice MCQs |

---

## Site Setup

- **Framework:** VitePress + Vue 3
- **Math rendering:** Built-in LaTeX math (`markdown.math: true`) for equations and transforms
- **Theming:** Per-subject scoped CSS (`docs/.vitepress/theme/subject-*.css`) switched via `ThemeLayout.vue`
- **Homepage sync:** `docs/.vitepress/theme/subjects.ts` drives all 13 homepage subject sections, scroll rail, and footer
- **Search, CI/CD & Security:** Local full-text search (`Ctrl + K`), automated GitHub Pages deployment with least-privilege permissions, strict CSP/iframe sandboxing, and weekly Dependabot updates

```text
automotive-study-hub/
├── .github/
│   ├── dependabot.yml       # Weekly npm & GitHub Actions security checks
│   └── workflows/           # Least-privilege GitHub Pages deploy workflow
└── docs/
    ├── .vitepress/
    │   ├── config.mts       # Nav, sidebars, CSP headers & subject page classes
    │   └── theme/           # subjects.ts, HomeLanding.vue, SubjectLanding.vue, subject-*.css
    ├── public/images/       # Cover photography for all 13 homepage sections
    └── <subject-code>/      # Chapter markdown files & subject index pages
```

---

## Run Locally

Requires Node.js 18+.

```bash
npm install
npm run docs:dev      # local dev server
npm run docs:build    # production static build
npm run docs:preview  # preview production build
```

---

## Disclaimer

Compiled strictly for personal study and coursework review.
