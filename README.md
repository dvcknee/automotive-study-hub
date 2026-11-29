# Automotive Study Hub

> **Live Site:** [https://dvcknee.github.io/automotive-study-hub/](https://dvcknee.github.io/automotive-study-hub/)

A structured, multi-subject engineering knowledge base for **Digital Automotive Technology** (FPT University), built with **VitePress**, **Vue 3**, **LaTeX math rendering**, and automated **GitHub Pages CI/CD**.

Designed for focused self-study, exam preparation, and bridging university fundamentals with hands-on **Embedded Automotive** (STM32 / NXP S32K144, CAN Bus, FreeRTOS, Classic AUTOSAR-inspired architecture, and ROS 2).

---

## Subject Catalog (11 Subjects · 145 Chapters · 435 FE MCQs)

| Semester | Code | Subject | Coverage | Format |
| :---: | :---: | :--- | :--- | :--- |
| **Sem 1** | **ASI101** | Introduction to Automotive System | 18 chapters + Formula Appendix | Theory |
| **Sem 1** | **EEI101** | Electrical & Electronics Engineering | 14 chapters | Theory |
| **Sem 3** | **DIC201** | Digital Circuits | 14 chapters | Dual-View (Notes + Slides) |
| **Sem 3** | **EBS211** | Embedded Systems (NXP S32K144 / Cortex-M4F) | 9 chapters · 45 MCQs | Mentor Audited |
| **Sem 4** | **MCE201** | Measurement & Control Engineering | 12 chapters | Theory (Swiss Editorial) |
| **Sem 4** | **EBS311** | Advanced Embedded Systems (FlexCAN & FreeRTOS) | 12 chapters · 60 MCQs | Mentor Audited |
| **Sem 4** | **MSA201** | Modeling & Simulation for Automotive Systems | 13 chapters · 65 MCQs | Mentor Audited |
| **Sem 5** | **AEE301** | Automotive Electricity & Electronics | 15 chapters · 75 MCQs | Mentor Audited |
| **Sem 5** | **PEB301** | Practice of Embedded System (MaaZEDU S32K144) | 7 modules · 35 MCQs | Mentor Audited |
| **Sem 5** | **LOS201** | Linux & Open Source Platform (Yocto / PREEMPT_RT) | 19 chapters · 95 MCQs | Mentor Audited |
| **Sem 5** | **DGT302** | Digital Signal Processing (Proakis & Manolakis) | 12 chapters · 60 MCQs | Mentor Audited |

---

## Architecture & Key Features

- **Per-Subject Scoped Themes:** Each subject has its own distinct color palette and typography (`docs/.vitepress/theme/subject-<code>.css`), dynamically applied via `transformPageData` and `ThemeLayout.vue`.
- **Single-Source Subject Registry:** Adding a new subject to `docs/.vitepress/theme/subjects.ts` automatically generates its numbered editorial story section, scroll-rail entry, and footer link on the homepage (`HomeLanding.vue`).
- **LaTeX Math & Engineering Diagrams:** Full equation rendering (`markdown.math: true`) for control theory, multibody dynamics (MBS), Pacejka tire models, DSP transforms, and circuit analysis, paired with custom SVG architecture diagrams.
- **Instant Local Search:** Built-in full-text search (`Ctrl + K`) across all 145 chapters and glossaries.
- **Automated Deployment:** Pushes to `main` automatically build and deploy to GitHub Pages via GitHub Actions.

---

## Project Structure

```text
automotive-study-hub/
├── .github/workflows/        # GitHub Pages CI/CD pipeline
└── docs/
    ├── .vitepress/
    │   ├── config.mts        # Navigation, per-subject sidebars & page classes
    │   └── theme/
    │       ├── subjects.ts           # Single source of truth for homepage & footer
    │       ├── HomeLanding.vue       # Editorial landing page (01..11 alternating stories)
    │       ├── SubjectLanding.vue    # Reusable subject overview & SVG diagrams
    │       ├── ThemeLayout.vue       # Dynamic subject theme synchronization
    │       └── subject-*.css         # Scoped per-subject stylesheets
    ├── public/images/        # Editorial cover photography (hero & sec-*.jpg)
    ├── asi101/ ... msa201/   # Audited Markdown chapters & landing pages
    └── index.md              # Hub homepage entry
```

---

## Local Development

**Prerequisites:** Node.js 18+ and npm.

```bash
# Install dependencies
npm install

# Start local dev server with hot reload
npm run docs:dev

# Build production static site
npm run docs:build

# Preview production build locally
npm run docs:preview
```

---

## Disclaimer

All study notes, summaries, glossaries, and practice MCQs in this repository are compiled strictly for **personal study and exam preparation** in Digital Automotive Engineering.
