# Anuj Chaudhary — Machine Learning & AI Engineer

[![Open to Work](https://img.shields.io/badge/Status-Open%20to%20work-138053?style=flat-square)](https://anuj-iitk.pages.dev/#contact)
[![Primary Website](https://img.shields.io/badge/Primary-anuj--iitk.pages.dev-163EA5?style=flat-square)](https://anuj-iitk.pages.dev/)
[![IIT Kanpur](https://img.shields.io/badge/IIT%20Kanpur-B.Tech%202026-495463?style=flat-square)](https://www.iitk.ac.in/)

## Live Portfolio

- **Primary Website (Cloudflare Pages):** [https://anuj-iitk.pages.dev/](https://anuj-iitk.pages.dev/)
- **Secondary Mirror (Vercel):** [https://my-portfolio-blush-psi-24.vercel.app/](https://my-portfolio-blush-psi-24.vercel.app/)

Both websites serve the same verified application and designate `https://anuj-iitk.pages.dev/` as the canonical origin.

## Portfolio Preview

### Desktop Paper & Blueprint Themes

| Paper (default) | Blueprint (`warm-ink`) |
| --- | --- |
| ![Desktop Paper theme](docs/images/desktop-paper.png) | ![Desktop Blueprint theme](docs/images/desktop-blueprint.png) |

### Interactive Courthouse, Magnifier & Entity Highlighting

| Interactive Courthouse (`Competition case`) | Magnifier & Entity Highlighting (`High Court of Bombay`) |
| --- | --- |
| ![Interactive courthouse visualization](docs/images/courthouse-competition-case.png) | ![Magnifier and entity highlighting](docs/images/court-in-type-magnifier.png) |

### Mobile Experience & Project Filtering Interface

| Mobile Layout (`390×844`) | Role-Based Project Filtering (`#explore`) |
| --- | --- |
| ![Mobile Paper layout](docs/images/mobile-paper.png) | ![Project filtering interface](docs/images/project-filtering.png) |

## About the Portfolio

I graduated from IIT Kanpur in 2026 (B.Tech in Mechanical Engineering) and focus on machine learning research, legal NLP, language model evaluation, and applied AI engineering. This repository implements **Court in Type**, a research-first portfolio designed to let recruiters, ML engineers, and research supervisors inspect actual project methodology, source alignment exercises, and pinned repository evidence instead of static marketing cards.

## Court in Type — Interactive Legal NLP Experience

The opening centerpiece pairs a real Indian court excerpt with a layered HTML5 Canvas courthouse engraving. Dragging the scanner line wipes smoothly between fine architectural linework and clipped text drawn from the active judgment excerpt.

- **Three prepared excerpts:** `Writ petition`, `Competition case`, and `Tax appeal` (stored in `src/data/courtCases.json`).
- **Five-stage NLP task ruler:** **Words**, **Role**, **Entities**, **Statutes**, and **Summary**.
- **Source-to-pin tracing:** Dynamic SVG connectors link each highlighted phrase through the courthouse to its output pin; selecting a phrase pins it and displays exact `[start, end)` character offsets within the excerpt.
- **Docked text magnifier:** Enlarges the active dome and scanner region inside the left column with zero layout shift at `1440×900`.
- **Honest disclosure:** Outputs and briefs are explicitly labeled `Prepared example · No live model runs here`—no fabricated live-inference claims.

## Research and Engineering Projects

All 12 curated portfolio projects, ordered to prioritize ML research, NLP, GenAI, and ML engineering:

### 1. Legal language modeling
- **Problem addressed:** Modeling long Indian court judgments and verifying how predicted entity spans align with character offsets in source text.
- **Technical approach:** Decoder Transformer using alternating local-window (`256` recent tokens) and full-prefix attention layers, evaluated on span-alignment edge cases.
- **Personal implementation:** Trained the architecture with grouped-query attention (GQA), RoPE, SwiGLU, AMP, and `np.memmap`, and built the interactive `Railway Board` alignment exercise (`[1963, 1976)` vs `[1963, 1977)`).
- **Technologies used:** Python, PyTorch, GQA, RoPE, SwiGLU, AMP, `np.memmap`.
- **Key learning or engineering insight:** One trailing character in tokenizer coverage turns a human-exact entity boundary into an off-by-one mismatch unless span alignment is audited explicitly.
- **Verified supporting evidence:** [NER notebook](https://github.com/Anuj52/cs781-project/blob/8350f7587d858780e83af08d0090e19195ad129d/code/phase2/phase2-arch4-ner.ipynb) · [Training notebook](https://github.com/Anuj52/cs781-project/blob/8350f7587d858780e83af08d0090e19195ad129d/code/phase1/train-arch4-t4-v4-1.ipynb)

### 2. Autoregressive vs. masked diffusion
- **Problem addressed:** Understanding how masked diffusion models compare with autoregressive decoding when the missing code gap length increases.
- **Technical approach:** Controlled evaluation of the same diffusion model under two gap lengths (`1×` exact token count and `1.5×` rounded token count) between fixed surrounding lines.
- **Personal implementation:** Ran the comparative evaluation harness and recorded structured outputs to inspect where performance shifted.
- **Technologies used:** Python, Evaluation harness, JSON reporting.
- **Key learning or engineering insight:** Evaluation advantages depend heavily on task framing; knowing the true missing length favors infilling models, so length estimation should be tested separately.
- **Verified supporting evidence:** [summary.json](https://github.com/Anuj52/cs787-diffusion-conversion/blob/3bf09bcd4ebc3c7899a65ec77a45e3ba7fdadd66/results/summary.json) · [tasks.py](https://github.com/Anuj52/cs787-diffusion-conversion/blob/3bf09bcd4ebc3c7899a65ec77a45e3ba7fdadd66/eval/tasks.py#L87-L112)

### 3. Six-bit quantization
- **Problem addressed:** Checking whether calibration-set scale optimization generalizes to held-out columns in low-bit numeric formats.
- **Technical approach:** Comparison of weight-error vs output-error scale selection on `E2M3` using split even (calibration) and odd (held-out) columns.
- **Personal implementation:** Worked on scale selection (`scale_opt.py`) and reference tests across `MXFP6`, `MXINT6`, and `BFP6` for our team's quantization library.
- **Technologies used:** Python, PyTorch, MXFP6, MXINT6, BFP6, unit testing.
- **Key learning or engineering insight:** A better fit on calibration columns does not automatically transfer to held-out inputs; low-bit scale choices require out-of-sample checks.
- **Verified supporting evidence:** [scale_study.md](https://github.com/Anuj52/cs611-g8/blob/d9d8d1e7c874f2439c65430e9ce0b12f14f66087/results/scale_study.md) · [scale_opt.py](https://github.com/Anuj52/cs611-g8/blob/d9d8d1e7c874f2439c65430e9ce0b12f14f66087/scale_opt.py)

### 4. Grounded or Not?
- **Problem addressed:** Verifying whether generated answers are actually supported by cited source passages.
- **Technical approach:** Deterministic claim-checking logic paired with targeted boundary and negative test cases.
- **Personal implementation:** Implemented `checker.py` and automated verification tests in `test_checker.py` (including the sealed-boxes boundary test).
- **Technologies used:** Python, unit testing, citation verification.
- **Key learning or engineering insight:** Groundedness checks need explicit negative tests to catch plausible answers that overstate or omit constraints from the source text.
- **Verified supporting evidence:** [test_checker.py](https://github.com/Anuj52/grounded-or-not/blob/222fbbf83cab9cdb425ec6b1315dfc137e177388/test_checker.py) · [checker.py](https://github.com/Anuj52/grounded-or-not/blob/222fbbf83cab9cdb425ec6b1315dfc137e177388/checker.py)

### 5. Academic-manual assistant
- **Problem addressed:** Answering student-policy questions accurately from IIT Kanpur academic-manual passages without unsupported claims.
- **Technical approach:** Retrieval-augmented workflow pairing cited manual excerpts with groundedness verification checks.
- **Personal implementation:** Built the coursework assistant case study connecting retrieved policy passages with answer checking.
- **Technologies used:** RAG, retrieval, groundedness evaluation.
- **Key learning or engineering insight:** Showing the exact retrieved rule beside the answer lets users audit policy edge cases directly rather than trusting a fluent summary.
- **Verified supporting evidence:** [Portfolio case study](https://anuj-iitk.pages.dev/#grounding-assistant) *(coursework case study)*

### 6. English to Hindi and Bengali
- **Problem addressed:** Measuring translation quality for morphologically rich Indian languages where word endings shift across predictions.
- **Technical approach:** Neural machine translation evaluated with both token-sequence (`BLEU`) and character-sequence (`chrF`) metrics.
- **Personal implementation:** Trained English-to-Hindi and English-to-Bengali models and analyzed metric differences across outputs.
- **Technologies used:** Python, NMT, BLEU, chrF.
- **Key learning or engineering insight:** Shared stems produce character-level matches even when word endings differ, and simultaneous changes in model size and tokenization limit cross-run attribution.
- **Verified supporting evidence:** [cs779-reports.pdf](https://github.com/Anuj52/Neural-Machine-Translation-for-Indian-Languages-Report/blob/814214bc1d9f3cd857d1b825632681695047ebc8/cs779-reports.pdf)

### 7. Reinforcement learning in HackBio
- **Problem addressed:** Building testable PyTorch RL agent logic inside a team bacterial-evolution simulator.
- **Technical approach:** Policy/value agent module verified through focused unit tests covering tensor shapes, replay buffer behavior, action selection, and reward shaping.
- **Personal implementation:** Built the RL agent (`rl_agent.py`) and unit tests (`tests/test_rl_agent.py`) checking output shape/NaNs, replay capacity, sampling size, single vs. batch action selection, and survival/division/death rewards.
- **Technologies used:** PyTorch, Python, unit testing, agent simulation.
- **Key learning or engineering insight:** Testing numerical invariants (shapes, NaN guards, buffer capacity, reward signs) separately catches silent RL bugs before long simulation runs.
- **Verified supporting evidence:** [test_rl_agent.py](https://github.com/Anuj52/HackBio/blob/7195a0eac5d56384dab9608ded5337afada2be1f/tests/test_rl_agent.py) · [rl_agent.py](https://github.com/Anuj52/HackBio/blob/7195a0eac5d56384dab9608ded5337afada2be1f/rl_agent.py)

### 8. Comparing feature representations
- **Problem addressed:** Testing whether combining embeddings with additional engineered feature sets improves classification performance.
- **Technical approach:** Team study comparing embeddings alone against combined feature sets across validation splits.
- **Personal implementation:** Reduced embedding dimensions with PCA before fitting the support vector machine and documented the comparison against logistic regression on combined features.
- **Technologies used:** Python, PCA, SVM, Logistic Regression.
- **Key learning or engineering insight:** Changing both the feature set and classifier in the same experiment confounds attribution; isolate one variable per run to measure real feature gains.
- **Verified supporting evidence:** [Project_report.pdf](https://github.com/Anuj52/cs771-project/blob/ccba7debad8e7cfe0687ac73059284b08f18e255/Project_report.pdf)

### 9. Google Trends visual analytics
- **Problem addressed:** Exploring how apparent trends in regional search interest shift when changing the selected date range.
- **Technical approach:** Linked map-and-timeline visualization keeping the selected region fixed while varying the date window.
- **Personal implementation:** Built a Flask endpoint serving coordinated data to both interactive JavaScript views.
- **Technologies used:** Python, Flask, JavaScript, visual analytics.
- **Key learning or engineering insight:** Linked interactive views expose date-range sensitivity immediately compared with static aggregate charts.
- **Verified supporting evidence:** [CS-661_project](https://github.com/Anuj52/CS-661_project/tree/f1cfecde9ec2033437d13a922296c09517d7cdd2/Visual%20Analytics%20System%20based%20on%20Google%20Trends%20Visualization)

### 10. Inventory and orders
- **Problem addressed:** Coordinating product stock tracking and order workflows in a full-stack web application.
- **Technical approach:** Structured frontend/backend CRUD workflow for inventory items and order lifecycle management.
- **Personal implementation:** Built end-to-end inventory and order management features.
- **Technologies used:** Full-stack web stack.
- **Key learning or engineering insight:** Keeping order and stock state transitions consistent reduces mismatch bugs across user views.
- **Verified supporting evidence:** [inventory-management-system](https://github.com/Anuj52/inventory-management-system/tree/1d83972f31dea704e9e8c8cbfcf16875b3b09215)

### 11. SuperDoc equation import
- **Problem addressed:** Preserving mathematical equations faithfully when importing DOCX documents into the editor.
- **Technical approach:** Targeted open-source contribution inside `superdoc/docx-editor`.
- **Personal implementation:** Implemented and submitted equation-import handling via pull request.
- **Technologies used:** TypeScript, DOCX parsing, open-source workflow.
- **Key learning or engineering insight:** Small, well-scoped fixes against existing document-editor abstractions are easier for maintainers to review and keep regression-free.
- **Verified supporting evidence:** [PR #2784](https://github.com/superdoc/docx-editor/pull/2784) · [Changed files](https://github.com/superdoc/docx-editor/pull/2784/files)

### 12. Networking lab
- **Problem addressed:** Tracking per-client socket connections, TCP handshakes, and DNS resolution from first principles.
- **Technical approach:** Modular systems exercises covering concurrent message routing, handshake simulation, and DNS lookup.
- **Personal implementation:** Built a multithreaded C++ chat server supporting groups and private messages alongside TCP handshake and DNS resolver labs.
- **Technologies used:** C++, TCP, Sockets, DNS, multithreading.
- **Key learning or engineering insight:** Explicit connection lookup highlights how disconnected clients affect private-message routing under concurrency.
- **Verified supporting evidence:** [Chat Server](https://github.com/Anuj52/cs425-project/tree/8a2d288d21634412d00bdad3ca54f8de0757504c/Chat%20Server%20with%20Groups%20and%20Private%20Messages-A1) · [TCP](https://github.com/Anuj52/cs425-project/tree/8a2d288d21634412d00bdad3ca54f8de0757504c/tcp-handshake-simulator) · [DNS](https://github.com/Anuj52/cs425-project/tree/8a2d288d21634412d00bdad3ca54f8de0757504c/DNS%20Resolver)

*Three older public projects (`election-dashboard`, `pdf-tools-gui`, `Black-Friday-Sales-Data-Analysis`) remain preserved separately inside the collapsible **Earlier work (3)** section.*

## Technology Stack

Verified directly from `package.json`:

- **Framework & Language:** React `^18.2.0`, React DOM `^18.2.0`, TypeScript `~5.9.3`
- **Build & Styling:** Vite `^7.2.4`, Tailwind CSS `^4.1.17` (`@tailwindcss/postcss`), PostCSS `^8.5.6`, Autoprefixer `^10.4.22`
- **UI & Contact:** `lucide-react` `^0.395.0`, `@emailjs/browser` `^4.4.1` (with `mailto:` fallback)
- **Linting & Tooling:** ESLint `^9.39.1`, `typescript-eslint` `^8.46.4`, `scripts/design-tokens.mjs`
- **Fonts:** `Inter` (display/headings), `DM Sans` (body/controls), `Lora` (legal excerpts), `DM Mono` (offsets/labels)

## System Architecture

```mermaid
flowchart TD
  subgraph Sources["Data & Tokens (src/data/, src/styles/)"]
    CC["courtCases.json / .ts"]
    SW["selectedWork.json / .ts"]
    PI["projectIndex.json / .ts"]
    SK["skills.json / .ts"]
    PR["profile.json / .ts"]
    TK["styles/tokens.css + index.css"]
  end

  subgraph Shell["React Application (src/App.tsx)"]
    NB["Navbar + Theme Toggle"]
    HR["Hero + Open to work Badge"]
    CT["CourtInType"]
    CA["CourthouseArt (Canvas)"]
    TP["TracePaths (SVG)"]
    MP["MagnifierPopover (Canvas)"]
    SEL["SelectedWork + ProjectIndex"]
    SKC["Skills (13 rows)"]
    AB["About + CourseworkSelector (7)"]
    CO["Contact + ContactForm"]
  end

  CC --> CT
  PR --> HR
  PR --> AB
  PR --> CO
  SW --> SEL
  PI --> SEL
  SK --> SKC
  TK --> Shell

  HR --> CT
  CT --> CA
  CT --> TP
  CT --> MP
  SKC -->|"Jump & return #skills"| SEL
  AB -->|"Coursework jump & return #about"| SEL
```

## Interactive Features

- **Role-based project discovery:** Reorders the 12 curated projects across `Research / RA`, `ML Engineering`, `GenAI`, `Data Science`, `Data Analytics`, `Full-stack`, and `All projects` with live text search.
- **Shareable URL restoration:** Preserves `?source`, `?role`, and `?q` across `#projects`, `#skills`, `#about`, and project anchors, leaving the URL unchanged during passive scrolling.
- **Bi-directional Skills & Coursework jumps:** Selecting a proof link from `#skills` or `#about` navigates straight to the target project and returns focus to the originating link on Back.
- **Configurable Open to work badge:** Single boolean toggle (`openToWork`) inside `src/data/profile.json`; setting it to `false` removes the badge with zero leftover gap.
- **Dual themes:** Paper (default) and Blueprint (`data-theme="warm-ink"`) persisted in `localStorage`.

## Accessibility and Performance

- **Contrast verification:** `npm run tokens:check` validates 28 foreground/background pairs per palette against WCAG AA/AAA thresholds (`4.5:1` text, `3:1` UI).
- **Keyboard & ARIA:** Full `Tab`, `Enter`, `Space`, `Escape`, `ArrowLeft`/`ArrowRight`, `Home`/`End` support, visible `:focus-visible` outlines, `aria-expanded`, `aria-pressed`, `aria-controls`, and `44px` minimum hit areas.
- **Reduced motion:** Respects `prefers-reduced-motion: reduce` with instant transitions and discrete `Next view` stepping.
- **Canvas efficiency:** `CourthouseArt.tsx` avoids idle redraw loops; `MagnifierPopover.tsx` crops from the existing composite canvas without allocating new canvases on drag frames.
- **Responsive stability:** Verified with zero horizontal overflow in both themes down to `320px`.

## Local Development

**Prerequisites:** Node.js `22+` (verified on `v22.14.0`) and npm `11+` (verified on `11.2.0`).

```bash
npm ci                 # Install locked dependencies
npm run dev            # Start Vite dev server
npm run tokens:check   # Validate WCAG contrast pairs and design/ exports
npm run lint           # Run ESLint across the repository
npm run build          # Type-check (tsc -b) and build dist/
npm run preview        # Preview dist/ locally
npm run tokens         # Regenerate design/ exports from src/styles/tokens.css
```

Optional EmailJS configuration (never commit `.env`):

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

## Project Structure

```text
src/
├── assets/court/        # Engraved courthouse layers, grain, guides, type mask, AC mark
├── components/
│   ├── court/           # AcMark, CourtInType, CourthouseArt, MagnifierPopover, TracePaths
│   ├── work/            # SelectedWork, ProjectIndex, RoleConnector, CourseworkSelector, figures
│   ├── Navbar.tsx       # Navigation, theme switch, GitHub, Email me
│   ├── Hero.tsx         # Identity masthead, Open to work badge, CourtInType mount
│   ├── OpenSource.tsx   # SuperDoc contribution section
│   ├── Skills.tsx       # 13 evidence-linked skill rows
│   ├── About.tsx        # IIT Kanpur degree & 7-course selector
│   ├── Contact.tsx      # mailto:, copy email, expandable EmailJS form
│   └── Footer.tsx       # Minimal footer & back-to-top link
├── data/                # Structured JSON content + typed TypeScript resolvers
├── styles/tokens.css    # Paper & Blueprint design tokens
├── constants.ts         # Public Gmail contact, social links, Earlier work records
├── index.css            # Base styles, court & availability badge variables
└── App.tsx              # Root layout and theme persistence
docs/images/             # Verified production screenshots referenced by this README
design/                  # Generated contrast report, tokens.json, swatches, og-image.html
scripts/design-tokens.mjs
```

## Content Management

| Content | File |
| --- | --- |
| Availability badge (`openToWork`, `label`) | `src/data/profile.json` |
| About bio, education & 7 courses | `src/data/profile.json` |
| Contact labels & intent line | `src/data/profile.json` |
| Public Gmail address & social URLs | `src/constants.ts`, `index.html` |
| Court in Type excerpts & offsets | `src/data/courtCases.json` |
| Selected Work case studies & evidence | `src/data/selectedWork.json` |
| Role priorities, index & additional projects | `src/data/projectIndex.json` |
| Skills & linked evidence | `src/data/skills.json` |
| Palette & badge tokens | `src/styles/tokens.css`, `src/index.css` |

## Deployment

| Platform | Role | Setup | Canonical Origin |
| --- | --- | --- | --- |
| **Cloudflare Pages** | **Primary** | Free-tier static Direct Upload (`anuj-iitk`) | `https://anuj-iitk.pages.dev/` |
| **Vercel** | **Secondary mirror** | Independent existing project (`my-portfolio-blush-psi-24.vercel.app`) | `https://anuj-iitk.pages.dev/` |

### Synchronization Workflow
1. Run `npm run tokens:check && npm run lint && npm run build`.
2. Deploy to **Vercel** via the connected repository workflow to keep the secondary mirror synchronized.
3. Archive the **contents** of `dist/` (`index.html` at ZIP root next to `assets/`) and upload via **Cloudflare Pages → `anuj-iitk` → Create deployment → Upload assets**.
4. Verify both live URLs independently (HTTPS `200`, `Open to work` badge, Paper & Blueprint themes, courthouse magnifier, projects/search, canonical tag, and zero console errors).

## Contact

- **Primary Portfolio:** [https://anuj-iitk.pages.dev/#contact](https://anuj-iitk.pages.dev/#contact)
- **Email:** [anujmtr07@gmail.com](mailto:anujmtr07@gmail.com)
- **GitHub:** [https://github.com/Anuj52](https://github.com/Anuj52)
- **LinkedIn:** [https://www.linkedin.com/in/anuj-chaudhary-44907421b/](https://www.linkedin.com/in/anuj-chaudhary-44907421b/)

*(No software license file is included in this repository.)*
