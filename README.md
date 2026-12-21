# Anuj Chaudhary — Machine Learning & AI Engineering Portfolio

[![Primary Website — Cloudflare Pages](https://img.shields.io/badge/Live-anuj--iitk.pages.dev-163EA5?style=flat-square)](https://anuj-iitk.pages.dev/)
[![Open to Work](https://img.shields.io/badge/Status-Open%20to%20work-138053?style=flat-square)](https://anuj-iitk.pages.dev/#contact)
[![IIT Kanpur 2026](https://img.shields.io/badge/IIT%20Kanpur-B.Tech%202026-495463?style=flat-square)](https://www.iitk.ac.in/)

**Primary Website (Cloudflare Pages):** [https://anuj-iitk.pages.dev/](https://anuj-iitk.pages.dev/)

**Secondary Mirror (Vercel):** [https://my-portfolio-blush-psi-24.vercel.app/](https://my-portfolio-blush-psi-24.vercel.app/)

I train language models on Indian court judgments, study what they miss in long documents, and build tools to verify model outputs against their sources. This repository powers my research-first **Court in Type** portfolio—built with React, TypeScript, Tailwind CSS, and Vite—with interactive legal NLP demonstrations, pinned code evidence, role-based project exploration, and coursework records.

---

## Portfolio Preview

### Desktop — Paper & Blueprint Themes

| Paper (default) | Blueprint (`warm-ink`) |
| --- | --- |
| ![Desktop Paper theme](docs/images/desktop-paper.png) | ![Desktop Blueprint theme](docs/images/desktop-blueprint.png) |

### Interactive Court in Type & Mobile Layout

| Pinned Entity & Magnifier (`1440×900`) | Mobile Paper (`390×844`) |
| --- | --- |
| ![Court in Type pinned entity and magnifier](docs/images/court-in-type-magnifier.png) | ![Mobile Paper layout](docs/images/mobile-paper.png) |

---

## Key Features

- **Interactive Court in Type Courthouse Visualization**: A layered HTML5 Canvas illustration where dragging a vertical scanner wipes between an engraved courthouse and clipped text from the active legal passage.
- **Five-Stage NLP Task Scanner**: Continuous ruler scrubbing and direct selection across **Words**, **Role**, **Entities**, **Statutes**, and **Summary** across three prepared Indian judgment excerpts (`Writ petition`, `Competition case`, and `Tax appeal`). All outputs are explicitly disclosed as prepared examples with zero live-inference claims.
- **Entity Highlighting & Source Tracing**: Dynamic SVG connector paths (`TracePaths.tsx`) link each source phrase in the excerpt through the courthouse to its output pin, showing exact `[start, end)` character offsets when pinned.
- **Interactive Text Magnifier**: Compact nonmodal crop docked inside the left excerpt column (`MagnifierPopover.tsx`) for inspecting clipped type across the scanner line without shifting the hero layout.
- **Paper & Blueprint Themes**: Warm archival paper default (`#F9F9F5`, cobalt `#163EA5`, vermilion `#F45022`) and dark blueprint alternate (`#081D49`, ice blue `#C0E3FF`, coral `#FF9957`), persisted in `localStorage` and validated for WCAG AA/AAA contrast via `npm run tokens:check`.
- **Research-Focused Case Studies**: Expandable narratives covering legal language modeling (including the `Railway Board` token alignment exercise and twelve-layer context diagram), autoregressive vs. masked diffusion evaluation, and groundedness checking (`Grounded or Not?` and academic-manual assistant).
- **Role-Based Project Filtering & Search**: Reorders 12 curated projects by role (`Research / RA`, `ML Engineering`, `GenAI`, `Data Science`, `Data Analytics`, `Full-stack`, and `All projects`) with live full-text search and shareable URL query/hash restoration.
- **Skills & Coursework Explorer**: Interactive mapping from 13 skills and 7 IIT Kanpur courses (`CS781`, `CS787`, `CS779`, `CS771`, `CS611`, `CS661`, `CS425`) straight into pinned project evidence with bi-directional `Back to skills` / `Back to About` navigation.
- **Configurable “Open to work” Badge**: Data-driven availability pill in the hero (`src/data/profile.json`) with `32px` visible height, `44px` minimum interactive hit area, and smooth navigation to `#contact`.
- **Keyboard Accessibility & Reduced Motion**: Complete keyboard controls (`Tab`, `Enter`, `Space`, `Escape`, `ArrowLeft`/`ArrowRight`, `Home`/`End`), visible `:focus-visible` outlines, ARIA expanded/pressed states, and `prefers-reduced-motion: reduce` support (instant transitions and discrete `Next view` stepping).
- **Responsive Layouts**: Verified with zero horizontal overflow across desktop, tablet, and narrow mobile viewports down to `320px`.

---

## Research and Engineering Projects

All 12 curated portfolio entries (prioritizing ML research, NLP, GenAI, and ML engineering):

| Project | Research or Engineering Problem | Core Technologies | What I Implemented | Evidence |
| --- | --- | --- | --- | --- |
| **Legal language modeling** | Modeling long Indian court judgments and aligning predicted entity spans to source text | PyTorch, GQA, RoPE, SwiGLU, AMP, `np.memmap` | Trained a decoder with alternating local-window and full-prefix attention layers and audited character-vs-token span alignment (`[1963, 1976)` vs `[1963, 1977)`) | [NER notebook](https://github.com/Anuj52/cs781-project/blob/8350f7587d858780e83af08d0090e19195ad129d/code/phase2/phase2-arch4-ner.ipynb) · [Training notebook](https://github.com/Anuj52/cs781-project/blob/8350f7587d858780e83af08d0090e19195ad129d/code/phase1/train-arch4-t4-v4-1.ipynb) |
| **Autoregressive vs. masked diffusion** | Comparing how autoregressive and masked diffusion models behave under different missing-code gap lengths | Python, Evaluation harness, JSON reporting | Evaluated the same diffusion model across two gap-length settings (`1×` and `1.5×` rounded token count) and inspected where its advantage disappeared | [summary.json](https://github.com/Anuj52/cs787-diffusion-conversion/blob/3bf09bcd4ebc3c7899a65ec77a45e3ba7fdadd66/results/summary.json) · [tasks.py](https://github.com/Anuj52/cs787-diffusion-conversion/blob/3bf09bcd4ebc3c7899a65ec77a45e3ba7fdadd66/eval/tasks.py#L87-L112) |
| **Six-bit quantization** | Testing whether calibration-set scale optimization transfers to held-out columns in low-bit formats | Python, PyTorch, MXFP6, MXINT6, BFP6 | Built scale selection and reference tests for our team's six-bit quantization library and compared weight-error vs output-error scales on `E2M3` | [scale_study.md](https://github.com/Anuj52/cs611-g8/blob/d9d8d1e7c874f2439c65430e9ce0b12f14f66087/results/scale_study.md) · [scale_opt.py](https://github.com/Anuj52/cs611-g8/blob/d9d8d1e7c874f2439c65430e9ce0b12f14f66087/scale_opt.py) |
| **Grounded or Not?** | Verifying whether generated answers are supported by their cited source passages | Python, Unit testing, Citation checking | Built a claim-verification checker and automated tests (`test_checker.py`) including negative/sealed-box boundary checks | [test_checker.py](https://github.com/Anuj52/grounded-or-not/blob/222fbbf83cab9cdb425ec6b1315dfc137e177388/test_checker.py) · [checker.py](https://github.com/Anuj52/grounded-or-not/blob/222fbbf83cab9cdb425ec6b1315dfc137e177388/checker.py) |
| **Academic-manual assistant** | Grounding student-policy Q&A in IIT Kanpur academic-manual passages | RAG, Retrieval, Groundedness checks | Coursework assistant pairing retrieved manual excerpts with answer-grounding checks *(coursework case study)* | [Portfolio case study](https://anuj-iitk.pages.dev/#grounding-assistant) |
| **English to Hindi and Bengali** | Understanding how evaluation metrics behave when translations change morphological endings | Python, NMT, BLEU, chrF | Trained English-to-Hindi and English-to-Bengali translation models and contrasted token-level BLEU with character-level chrF | [cs779-reports.pdf](https://github.com/Anuj52/Neural-Machine-Translation-for-Indian-Languages-Report/blob/814214bc1d9f3cd857d1b825632681695047ebc8/cs779-reports.pdf) |
| **Reinforcement learning in HackBio** | Controlling simulated bacterial evolution with a testable PyTorch RL agent | PyTorch, Unit tests, Agent simulation | Implemented the RL agent and unit tests verifying output shape/NaNs, replay capacity, sampling size, single/batch action selection, and survival/division/death rewards | [test_rl_agent.py](https://github.com/Anuj52/HackBio/blob/7195a0eac5d56384dab9608ded5337afada2be1f/tests/test_rl_agent.py) · [rl_agent.py](https://github.com/Anuj52/HackBio/blob/7195a0eac5d56384dab9608ded5337afada2be1f/rl_agent.py) |
| **Comparing feature representations** | Evaluating whether combining embeddings and engineered features improves classification | Python, PCA, SVM, Logistic Regression | Compared embedding features and combined feature sets in a team ML study while documenting classifier-confounding limits | [Project_report.pdf](https://github.com/Anuj52/cs771-project/blob/ccba7debad8e7cfe0687ac73059284b08f18e255/Project_report.pdf) |
| **Google Trends visual analytics** | Separating regional patterns from date-range sensitivity in search interest data | Python, Flask, JavaScript, Interactive maps | Built linked regional map and timeline views backed by a Flask endpoint so date ranges can vary while holding a region fixed | [CS-661_project](https://github.com/Anuj52/CS-661_project/tree/f1cfecde9ec2033437d13a922296c09517d7cdd2/Visual%20Analytics%20System%20based%20on%20Google%20Trends%20Visualization) |
| **Inventory and orders** | Managing stock, orders, and workflows in a full-stack application | Full-stack web stack | Implemented end-to-end inventory tracking and order management workflows | [inventory-management-system](https://github.com/Anuj52/inventory-management-system/tree/1d83972f31dea704e9e8c8cbfcf16875b3b09215) |
| **SuperDoc equation import** | Preserving mathematical equations accurately when importing DOCX documents | TypeScript, Open source PR | Contributed equation-import handling to the open-source `superdoc/docx-editor` repository | [PR #2784](https://github.com/superdoc/docx-editor/pull/2784) · [Changed files](https://github.com/superdoc/docx-editor/pull/2784/files) |
| **Networking lab** | Tracking per-client sockets, TCP handshakes, and DNS resolution from first principles | C++, TCP, Sockets, DNS | Built a multithreaded chat server supporting groups and private messages alongside TCP handshake and DNS resolver exercises | [Chat Server](https://github.com/Anuj52/cs425-project/tree/8a2d288d21634412d00bdad3ca54f8de0757504c/Chat%20Server%20with%20Groups%20and%20Private%20Messages-A1) · [TCP](https://github.com/Anuj52/cs425-project/tree/8a2d288d21634412d00bdad3ca54f8de0757504c/tcp-handshake-simulator) · [DNS](https://github.com/Anuj52/cs425-project/tree/8a2d288d21634412d00bdad3ca54f8de0757504c/DNS%20Resolver) |

*Three older public projects (`election-dashboard`, `pdf-tools-gui`, `Black-Friday-Sales-Data-Analysis`) are preserved separately in the collapsible **Earlier work (3)** section inside the portfolio.*

---

## Technical Architecture

### Stack (`package.json`)
- **UI & Build**: React `18.2`, TypeScript `5.9`, Vite `7.2`, Tailwind CSS `4.1` (`@tailwindcss/postcss`)
- **Icons & Contact**: `lucide-react` `0.395`, `@emailjs/browser` `4.4` (with direct `mailto:` fallback)
- **Quality & Design Checks**: ESLint `9.39`, `typescript-eslint`, `scripts/design-tokens.mjs` (WCAG contrast verifier & token exporter)
- **Typography**: `Inter` (display/headings), `DM Sans` (body/controls), `Lora` (legal excerpts), `DM Mono` (offsets/labels)

### Architecture Overview

```mermaid
flowchart TD
  subgraph Data["src/data/ & src/styles/"]
    CC["courtCases.json / .ts"]
    SW["selectedWork.json / .ts"]
    PI["projectIndex.json / .ts"]
    SK["skills.json / .ts"]
    PR["profile.json / .ts"]
    TK["styles/tokens.css + index.css"]
  end

  subgraph App["React App (src/App.tsx)"]
    NB["Navbar + Theme Toggle"]
    HR["Hero + Open to work Badge"]
    CT["CourtInType"]
    CA["CourthouseArt (Canvas)"]
    TP["TracePaths (SVG)"]
    MP["MagnifierPopover (Canvas)"]
    SEL["SelectedWork + ProjectIndex"]
    SKC["Skills"]
    AB["About + CourseworkSelector"]
    CO["Contact + ContactForm"]
  end

  CC --> CT
  PR --> HR
  PR --> AB
  PR --> CO
  SW --> SEL
  PI --> SEL
  SK --> SKC
  TK --> App

  HR --> CT
  CT --> CA
  CT --> TP
  CT --> MP
  SKC -->|"Jump & return hash"| SEL
  AB -->|"Coursework jump & return"| SEL
```

### Structure
```text
src/
├── assets/court/        # Courthouse engraving, grain, guides, type mask, AC mark
├── components/
│   ├── court/           # AcMark, CourtInType, CourthouseArt, MagnifierPopover, TracePaths
│   ├── work/            # SelectedWork, ProjectIndex, RoleConnector, figures, CourseworkSelector, SkillExample
│   ├── Navbar.tsx       # Navigation, theme switch, GitHub, Email me
│   ├── Hero.tsx         # Identity masthead, Open to work badge, CourtInType mount
│   ├── OpenSource.tsx   # SuperDoc contribution section
│   ├── Skills.tsx       # 13 evidence-linked skill rows
│   ├── About.tsx        # Education & 7-course interactive selector
│   ├── Contact.tsx      # Reachable mailto:, copy email, expandable EmailJS form
│   └── Footer.tsx       # Minimal footer and back-to-top link
├── data/                # Structured JSON sources + typed TypeScript resolvers
├── styles/tokens.css    # Paper & Blueprint palette tokens, spacing, radius, type scale
├── constants.ts         # Public contact links & Earlier work records
├── index.css            # Base styles, court & availability semantic variables
└── App.tsx              # Root layout and theme persistence
docs/images/             # Verified production screenshots referenced by this README
design/                  # Generated contrast-report.md, tokens.json, swatches/*.svg
scripts/design-tokens.mjs
```

### Engineering Notes
- **Canvas Rendering & Performance**: `CourthouseArt.tsx` composites engraving layers and clipped text only when state or theme changes (zero idle redraw loops). `MagnifierPopover.tsx` crops the existing composite canvas without spawning extra canvas allocations per drag frame.
- **Theme & Design Token System**: `src/styles/tokens.css` defines `Paper` (default) and `Blueprint` (`data-theme="warm-ink"`). `npm run tokens:check` validates all 28 foreground/background contrast pairs per palette (`4.5:1` text, `3:1` UI).
- **Navigation & URL State**: Hash/query coordination in `SelectedWork.tsx` preserves `?source`, `?role`, and `?q` across `#skills`, `#about`, `#projects`, and project anchors while leaving the URL untouched during passive scrolling.

---

## Local Development

### Prerequisites
- Node.js `22+` (verified on `v22.14.0`) and npm `11+` (verified on `11.2.0`)

### Commands
```bash
npm ci                 # Install locked dependencies
npm run dev            # Start Vite development server
npm run tokens:check   # Validate WCAG contrast pairs & design/ exports
npm run lint           # Run ESLint across the repository
npm run build          # Type-check (tsc -b) and build production dist/
npm run preview        # Serve the built dist/ bundle locally
```

To regenerate `design/` exports after editing `src/styles/tokens.css`:
```bash
npm run tokens
```

Optional EmailJS form variables (never commit `.env`):
```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

---

## Content Management

| What to Update | Source File |
| --- | --- |
| **Open to work badge (`openToWork`, `label`)** | `src/data/profile.json` |
| **About text, education & 7 courses** | `src/data/profile.json` |
| **Contact copy & labels** | `src/data/profile.json` |
| **Primary public email & social links** | `src/constants.ts`, `index.html` (JSON-LD & `<noscript>`) |
| **Court in Type excerpts & prepared task spans** | `src/data/courtCases.json` |
| **Selected Work stories & evidence links** | `src/data/selectedWork.json` |
| **Role orders, project index & additional projects** | `src/data/projectIndex.json` |
| **Skills & linked proof records** | `src/data/skills.json` |
| **Theme colors & availability badge colors** | `src/styles/tokens.css`, `src/index.css` |

---

## Deployment

| Platform | Role | Hosting Setup | Canonical Origin |
| --- | --- | --- | --- |
| **Cloudflare Pages** | **Primary** | Free-tier static Direct Upload (`anuj-iitk` → `https://anuj-iitk.pages.dev/`) | `https://anuj-iitk.pages.dev/` |
| **Vercel** | **Secondary mirror** | Existing independent project (`https://my-portfolio-blush-psi-24.vercel.app/`) | `https://anuj-iitk.pages.dev/` |

### Keeping Both Websites Synchronized
1. Run `npm run tokens:check && npm run lint && npm run build`.
2. Deploy to **Vercel** via the existing connected branch/workflow to update the secondary mirror.
3. Package the **contents** of `dist/` (with `index.html` at the ZIP root next to `assets/`) and upload it via **Cloudflare Pages → `anuj-iitk` → Create deployment → Upload assets**.
4. Verify both live URLs independently (HTTPS `200`, `Open to work` badge, Paper/Blueprint themes, courthouse magnifier, projects/search, and zero console errors).

---

## Contact

- **Portfolio:** [https://anuj-iitk.pages.dev/#contact](https://anuj-iitk.pages.dev/#contact)
- **Email:** [anujmtr07@gmail.com](mailto:anujmtr07@gmail.com)
- **GitHub:** [https://github.com/Anuj52](https://github.com/Anuj52)
- **LinkedIn:** [https://www.linkedin.com/in/anuj-chaudhary-44907421b/](https://www.linkedin.com/in/anuj-chaudhary-44907421b/)

*(Note: No software license file is included in this repository.)*
