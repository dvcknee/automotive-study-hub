# Automotive Study Hub

**Live site:** https://dvcknee.github.io/automotive-study-hub/

Personal study notes and exam-prep hub for **Digital Automotive Technology** courses at FPT University, built with VitePress and deployed on GitHub Pages.

> **Transparency note:** Most subject notes, glossaries, and practice MCQs in this repository were synthesized using an AI-assisted workflow (NotebookLM from course slides/textbooks + formula/technical review) to speed up personal study and quick lookup, rather than written completely by hand.

---

## Subjects Included (11 Courses)

| Semester | Code | Subject | Contents |
| :---: | :---: | :--- | :--- |
| Sem 1 | **ASI101** | Introduction to Automotive System | 18 chapters + formula appendix |
| Sem 1 | **EEI101** | Electrical & Electronics Engineering | 14 chapters |
| Sem 3 | **DIC201** | Digital Circuits | 14 chapters (notes + slide viewer) |
| Sem 3 | **EBS211** | Embedded Systems (NXP S32K144 / Cortex-M4F) | 9 chapters, 45 practice MCQs |
| Sem 4 | **MCE201** | Measurement & Control Engineering | 12 chapters |
| Sem 4 | **EBS311** | Advanced Embedded Systems (FlexCAN & FreeRTOS) | 12 chapters, 60 practice MCQs |
| Sem 4 | **MSA201** | Modeling & Simulation for Automotive Systems | 13 chapters, 65 practice MCQs |
| Sem 5 | **AEE301** | Automotive Electricity & Electronics | 15 chapters, 75 practice MCQs |
| Sem 5 | **PEB301** | Practice of Embedded System (MaaZEDU S32K144) | 7 lab modules, 35 practice MCQs |
| Sem 5 | **LOS201** | Linux & Open Source Platform (Yocto / PREEMPT_RT) | 19 chapters, 95 practice MCQs |
| Sem 5 | **DGT302** | Digital Signal Processing (Proakis & Manolakis) | 12 chapters, 60 practice MCQs |

---

## Site Setup

- **Framework:** VitePress + Vue 3
- **Math rendering:** Built-in LaTeX math (`markdown.math: true`) for equations and transforms
- **Theming:** Per-subject scoped CSS (`docs/.vitepress/theme/subject-*.css`) switched via `ThemeLayout.vue`
- **Homepage sync:** `docs/.vitepress/theme/subjects.ts` drives the homepage subject sections and footer
- **Search & Deploy:** Local full-text search (`Ctrl + K`) and automatic GitHub Pages deployment via GitHub Actions

```text
automotive-study-hub/
├── .github/workflows/       # GitHub Pages deploy workflow
└── docs/
    ├── .vitepress/
    │   ├── config.mts       # Nav, sidebars, and subject page classes
    │   └── theme/           # subjects.ts, HomeLanding.vue, SubjectLanding.vue, subject-*.css
    ├── public/images/       # Cover images for homepage sections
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
