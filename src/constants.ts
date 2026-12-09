import type {
  EducationEntry,
  EngineeringPrinciple,
  LeadershipRole,
  OpenSourceContribution,
  Project,
  ProjectCategory,
  SkillGroup,
} from './types';

export const PERSONAL_INFO = {
  name: 'Anuj Chaudhary',
  eyebrow: 'IIT Kanpur · Class of 2026',
  roleLine: 'Machine Learning, Generative AI, Systems & Full-Stack Engineering',
  introShort:
    'I build language models, low-precision systems, and full-stack AI software — from pretraining custom Transformers and converting AR LLMs to diffusion models, to shipping live full-stack web products.',
  availability:
    'IIT Kanpur ’26 graduate — available immediately (open to relocation) for ML, GenAI / Applied AI, Data Science, and Full-Stack AI Engineering roles.',
  email: 'anujmtr07@gmail.com',
  academicEmail: 'anujc21@iitk.ac.in',
  phone: '+91-6396178114',
  githubLabel: 'github.com/Anuj52',
  githubUrl: 'https://github.com/Anuj52',
  linkedinLabel: 'linkedin.com/in/anuj-chaudhary-44907421b',
  linkedinUrl: 'https://www.linkedin.com/in/anuj-chaudhary-44907421b/',
};

export const CORE_STACK: string[] = [
  'Python',
  'PyTorch',
  'Hugging Face',
  'LoRA / RAG',
  'TypeScript',
  'Next.js',
  'FastAPI',
  'PostgreSQL',
  'Docker',
  'C++',
];

export const CATEGORY_TABS: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ml-nlp', label: 'ML & NLP' },
  { id: 'systems-fullstack', label: 'Systems & Full-Stack' },
  { id: 'data-analytics', label: 'Data & Analytics' },
];

export const PROJECTS: Project[] = [
  {
    id: 'cs781-project',
    title: 'Legal-Domain LLM Suite',
    shortCategory: 'ML & LLMs',
    year: '2026',
    context: 'CS781 Capstone · IIT Kanpur',
    categories: ['ml-nlp'],
    featured: true,
    tagline: '4 scratch PyTorch Transformers trained on 157k Indian court documents.',
    highlight: '0.711 Macro-F1',
    summary:
      'Pretrained four custom PyTorch decoder architectures from scratch (zero external weights) on a single 16 GB T4 GPU over Indian Acts, Supreme Court judgments, and Tribunal orders, then adapted the backbone across six downstream legal NLP tasks.',
    technicalNotes: [
      'Corpus & Tokenizer: Built a streaming uint16 np.memmap pipeline over 157k+ legal documents (530M+ tokens) and trained a custom 40k Byte-Level BPE tokenizer with OCR noise filtering to reduce 3-byte UTF-8 Devanagari subword fragmentation.',
      'Scratch Pretraining: Implemented and ablated 4 PyTorch decoders (88M–243M) comparing GQA, RoPE, SwiGLU, and a 12-layer hybrid local-global sliding-window attention layout (L-L-G) on a single T4 GPU.',
      'Legal NER, PEFT & Distillation: Diagnosed leading-space BPE subword boundary shifts corrupting strict span alignment and fixed them via deterministic byte-offset alignment; adapted with LoRMA/AdaLoRA + focal loss (+0.22 Strict Macro-F1), then distilled 12L -> 6L retaining 95% accuracy at 2x KV-cached speed.',
      'Long Appeals, Discourse & Retrieval: Mitigated head-only truncation on lengthy appeals via 4-zone hierarchical slicing (Head, Mid-1, Mid-2, Tail) + BitFit + tail TF-IDF (0.71 Macro-F1); added predecessor-conditioned Rhetorical Roles, per-statute dev-set threshold calibration across 100 imbalanced statutes, and hybrid distilled Bi-Encoder + BM25 + 2-hop citation graph diffusion.',
    ],
    stack: ['PyTorch', 'GQA / RoPE / SwiGLU', 'Byte-Level BPE', 'LoRMA / AdaLoRA / BitFit', 'BM25 + Graph Diffusion', 'Distillation'],
    codeUrl: 'https://github.com/Anuj52/cs781-project',
  },
  {
    id: 'cs787-diffusion-conversion',
    title: 'AR-to-Diffusion LLM Conversion & Eval Suite',
    shortCategory: 'Diffusion LLMs',
    year: '2026',
    context: 'CS787 · Generative AI',
    categories: ['ml-nlp'],
    featured: true,
    tagline: 'Controlled 8-arm study testing when LoRA AR-to-diffusion conversion helps vs. data-shift drops.',
    highlight: '+0.14 infilling',
    summary:
      'Reproduced Bring Your Own Diffusion (BYOD) LoRA conversion on Qwen2.5-7B and Ministral-8B to test when cheap autoregressive-to-diffusion adaptation helps versus where regressions stem from fine-tuning data shift.',
    technicalNotes: [
      'Controlled 8-Arm Evaluation: Benchmarked originals, LoRA diffusion conversions, same-data AR controls, and native LLaDA-8B across maths, knowledge, code generation, infilling, and reversal-curse probes with paired statistical significance tests.',
      'Where Diffusion Helped: Conversions beat the same-data AR control on single-line code infilling (+0.14), stayed close on knowledge tasks, and exposed denoising steps as a length-independent compute dial; native LLaDA-8B was the strongest infiller.',
      'Where It Lagged: Quantified a 30–46 point open-ended code-generation drop, KV-cache-free throughput overhead, and exact gap-length sensitivity; the same-data AR control isolated fine-tuning data shift as the main driver of the GSM8K maths drop (0.92 -> 0.50).',
    ],
    stack: ['PyTorch', 'LoRA', 'Qwen2.5-7B', 'Ministral-8B', 'LLaDA-8B', 'Paired Eval'],
    codeUrl: 'https://github.com/Anuj52/cs787-diffusion-conversion',
  },
  {
    id: 'cs611-g8',
    title: '6-Bit Microscaling Quantization',
    shortCategory: 'Quantization',
    year: '2026',
    context: 'CS611 · Group Project',
    categories: ['ml-nlp', 'systems-fullstack'],
    featured: true,
    tagline: 'Bit-exact OCP MXFP6/MXINT6/BFP6 quantizers and an 11x faster shared-histogram format selector.',
    highlight: '11x faster selector',
    summary:
      'Designed an additive shared-histogram format selector and bit-exact Python/NumPy quantizer library comparing OCP MXFP6 (E3M2, E2M3, E4M1), MXINT6, and BFP6 across heavy-tailed and sparse weight regimes without exhaustive quantization.',
    technicalNotes: [
      'Shared-Histogram Format Selector: Built an additive histogram sketch over each weight’s octave offset below its block maximum and its mantissa to compute exact activation-weighted output error across all 5 formats without quantizing; matched brute force on 1,000 random matrices across 9 activation families and 4096x4096 layers, with an importance-sampled certified variant running 11x faster while rounding only 0.03% of blocks.',
      'Bit-Exact Quantizers & Regime Analysis: Implemented shared power-of-two scales, round-to-nearest-even, and saturation cross-checked against an independent exact-fraction reference (50/50 pytest); showed how large outliers favor wider exponents, high sparsity favors integer grids, and BFP’s 4-bit block exponent saturates on large activations.',
    ],
    stack: ['Python', 'NumPy', 'MXFP6 / MXINT6 / BFP6', 'Importance Sampling', 'pytest'],
    codeUrl: 'https://github.com/Anuj52/cs611-g8',
    previewImage: '/previews/cs611-scale-tradeoff.png',
    previewAlt:
      'Clipping versus resolution scale tradeoff across 6-bit microscaling quantization formats (MXFP6, MXINT6, BFP6)',
  },
  {
    id: 'election-dashboard',
    title: 'Electoral Swing Dashboard',
    shortCategory: 'Web App',
    year: '2026',
    context: 'Deployed Web App',
    categories: ['data-analytics', 'systems-fullstack'],
    featured: true,
    tagline: 'Live 430+ constituency choropleth analytics and vote-swing simulator.',
    highlight: 'Live on Vercel',
    summary:
      'Built and deployed a 6-route Next.js and TypeScript analytics platform comparing 2021 vs. 2026 results across West Bengal (293 seats) and Kerala with interactive choropleth maps, margin plots, deletion-risk views, and swing simulation.',
    technicalNotes: [
      'Unified constituency CSV and GeoJSON datasets across 430+ assembly seats with filterable explorer views and KPI summary breakdowns.',
      'Built interactive Leaflet GeoJSON choropleths paired with Recharts margin and seat-share visualizations.',
      'Implemented real-time stateful vote-swing scenario modeling backed by DashboardContext.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Leaflet', 'Recharts'],
    codeUrl: 'https://github.com/Anuj52/election-dashboard',
    liveUrl: 'https://election-dashboard-seven.vercel.app',
    liveLabel: 'Live app',
    previewImage: '/previews/election-dashboard.png',
    previewAlt: 'Electoral Swing Dashboard showing West Bengal constituency results and margin table',
  },
  {
    id: 'hackbio',
    title: 'Bacterial Evolution RL Simulator',
    shortCategory: 'RL Simulation',
    year: '2026',
    context: 'Bio-RL · Team Project',
    categories: ['ml-nlp', 'systems-fullstack'],
    featured: false,
    tagline: 'Dueling Double DQN controlling 300+ agents with real-time Canvas streaming.',
    highlight: '+11.7% resistance',
    summary:
      'Refactored a spatial Mesa agent-based bacterial evolution simulator into a PyTorch Dueling Double DQN pipeline controlling 300+ agents under antibiotic stress, paired with a real-time Flask-SocketIO and HTML5 Canvas telemetry UI.',
    technicalNotes: [
      'Formulated sequential antibiotic dosing as a 14-dimensional continuous state / 7-action discrete MDP, decoupling state-value V(s) and action-advantage A(s,a) in DuelingDQNetwork.',
      'Integrated Double DQN target updates and a custom binary SumTree Prioritized Experience Replay buffer, improving learned colony survival by 11.7% over a non-RL baseline.',
      'Containerized the Flask-SocketIO and HTML5 Canvas simulation dashboard in Docker, backed by 49 passing core pytest tests.',
    ],
    stack: ['PyTorch', 'Dueling Double DQN', 'Mesa ABM', 'Flask-SocketIO', 'HTML5 Canvas', 'Docker'],
    codeUrl: 'https://github.com/Anuj52/HackBio',
  },
  {
    id: 'inventory-management-system',
    title: 'Transactional Inventory & Order Platform',
    shortCategory: 'Full-Stack',
    year: '2026',
    context: 'Full-Stack System',
    categories: ['systems-fullstack', 'data-analytics'],
    featured: false,
    tagline: 'Containerized FastAPI, PostgreSQL & React order system with atomic rollbacks.',
    highlight: 'Docker Compose',
    summary:
      'Engineered a containerized inventory and order operations platform using FastAPI, SQLAlchemy, Pydantic, PostgreSQL, and an nginx-served React + Recharts UI enforcing atomic stock accounting and cancellation rollback.',
    technicalNotes: [
      'Modeled normalized PostgreSQL tables (Product, Customer, Order, OrderItem) with Pydantic schema validation and duplicate-SKU protection.',
      'Enforced transactional multi-item order workflows covering atomic stock deduction, unit-price snapshotting, and automatic inventory restoration upon cancellation.',
      'Added a Recharts operations dashboard highlighting low-stock risk (5 or fewer units) and live order telemetry inside Docker Compose.',
    ],
    stack: ['FastAPI', 'SQLAlchemy', 'PostgreSQL', 'React', 'Recharts', 'Docker Compose'],
    codeUrl: 'https://github.com/Anuj52/inventory-management-system',
    liveUrl: 'https://inventory-management-system-1-x2po.onrender.com/',
    liveLabel: 'Live demo',
  },
  {
    id: 'cs779-nmt',
    title: 'English–Hindi & English–Bengali NMT from Scratch',
    shortCategory: 'NLP Study',
    year: '2025',
    context: 'CS779 · Statistical NLP',
    categories: ['ml-nlp'],
    featured: false,
    tagline: 'Scratch GRU/LSTM & 4+4 Transformer study across 149.6k Indic pairs.',
    highlight: '149.6k pairs',
    summary:
      'Evaluated scratch GRU/LSTM Seq2Seq, Bahdanau Attention, and 4+4 Transformer architectures across 149,646 EN–HI and EN–BN parallel sentence pairs with pretrained language models prohibited.',
    technicalNotes: [
      'Benchmarked 80,797 EN–HI and 68,849 EN–BN pairs comparing word vocabularies (63.5k EN / 41.1k BN / 36.5k HI) against Word2Vec and BPE segmentation.',
      'Found that BPE fragmentation degraded Indic alignment (0.08–0.24 BLEU), whereas reduced 4L-4L word-level Transformers (d_model=384, Noam schedule, label smoothing 0.1) reached 0.31–0.35 scores.',
      'Analyzed BLEU collapse on morphologically rich Indic targets alongside character-level ChrF (~0.20).',
    ],
    stack: ['PyTorch', 'Transformers', 'Seq2Seq / Bahdanau', 'BPE vs Word', 'BLEU / ChrF'],
    codeUrl: 'https://github.com/Anuj52/Neural-Machine-Translation-for-Indian-Languages-Report',
    reportUrl:
      'https://github.com/Anuj52/Neural-Machine-Translation-for-Indian-Languages-Report/blob/main/cs779-reports.pdf',
  },
  {
    id: 'pdf-tools-gui',
    title: 'Offline Desktop PDF Suite & CI Pipeline',
    shortCategory: 'Desktop App',
    year: '2025–2026',
    context: 'Desktop Tooling',
    categories: ['systems-fullstack'],
    featured: false,
    tagline: 'Threaded Windows PDF/Word suite with automated GitHub Actions installer builds.',
    highlight: '3 releases',
    summary:
      'Threaded Windows PDF and Word utility (drag-and-drop merge/split, password removal, image export, batch .docx-to-PDF) automated via GitHub Actions PyInstaller + Inno Setup releases.',
    technicalNotes: [
      'Built drag-and-drop merge/split, password removal, image export, and batch .docx-to-PDF conversion preserving folder hierarchy.',
      'Automated multi-stage GitHub Actions PyInstaller + Inno Setup pipelines shipping 3 tagged Windows installer builds (v1.0.12–v1.0.14).',
    ],
    stack: ['Python', 'CustomTkinter', 'PyMuPDF', 'GitHub Actions'],
    codeUrl: 'https://github.com/Anuj52/pdf-tools-gui',
    liveUrl: 'https://github.com/Anuj52/pdf-tools-gui/releases',
    liveLabel: 'Releases',
  },
  {
    id: 'cs661-trends',
    title: 'Visual Analytics Dashboard for Google Trends',
    shortCategory: 'Data Viz',
    year: '2025',
    context: 'CS661 · IIT Kanpur',
    categories: ['data-analytics'],
    featured: false,
    tagline: 'Coordinated D3.js choropleth & time-series dashboard over 110k+ records.',
    highlight: '110k+ records',
    summary:
      'Python-Flask REST API serving 2004–2013 global Google Trends records (110k+ rows) into a coordinated D3.js interface with world choropleths, time-series charts, breakdowns, and word clouds.',
    technicalNotes: [
      'Processed 2004–2013 global Google Trends CSV datasets into structured Flask JSON APIs with dynamic query filtering.',
      'Built coordinated D3.js choropleth maps, time-series line charts, bar/pie breakdowns, and word clouds.',
    ],
    stack: ['Python', 'Pandas', 'Flask', 'D3.js', 'GeoJSON'],
    codeUrl:
      'https://github.com/Anuj52/CS-661_project/tree/main/Visual%20Analytics%20System%20based%20on%20Google%20Trends%20Visualization',
  },
  {
    id: 'cs425-project',
    title: 'Multithreaded Chat, DNS Resolver & Raw TCP',
    shortCategory: 'Systems',
    year: '2025',
    context: 'CS425 · Computer Networks',
    categories: ['systems-fullstack'],
    featured: false,
    tagline: 'C++20 POSIX TCP chat server, dnspython resolver, and raw-socket TCP handshake.',
    highlight: 'C++20 POSIX',
    summary:
      'Systems networking suite implementing a multithreaded C++20 POSIX TCP chat server, an iterative/recursive dnspython resolver, and a C++17 raw-socket three-way handshake simulator.',
    technicalNotes: [
      'Built a multithreaded C++20 POSIX TCP chat server handling concurrent client connections.',
      'Implemented iterative/recursive DNS resolution in Python and a C++17 raw-socket three-way TCP handshake simulator.',
    ],
    stack: ['C++20', 'C++17', 'POSIX Sockets', 'dnspython'],
    codeUrl: 'https://github.com/Anuj52/cs425-project',
  },
  {
    id: 'cs771-project',
    title: 'Feature Geometry & Continual Learning',
    shortCategory: 'ML Research',
    year: '2024',
    context: 'CS771 · Prof. Piyush Rai',
    categories: ['ml-nlp', 'data-analytics'],
    featured: false,
    tagline: 'PCA-SVM (99.1%), <10k-param Conv1D, and 10-dataset ResNet20 continual learning.',
    highlight: '99.12% PCA-SVM',
    summary:
      'Benchmarked Logistic Regression, PCA-SVM, XGBoost, and a <10k-parameter Conv1D across emoticon, dense embedding, and digit sequences (up to 99.12%), plus a 10-dataset ResNet20 continual learning pipeline.',
    technicalNotes: [
      'Reached 93.25% accuracy on emoticon sequences (LogReg), 99.12% on dense embeddings (PCA-SVM), 87.14% on digit strings (<10k-param Conv1D), and 98.51% on combined PCA features.',
      'Implemented a sequential 10-dataset ResNet20 continual learning pipeline with a Gaussian Generative Classifier and knowledge-distilled pseudo-label updates.',
    ],
    stack: ['PyTorch', 'Scikit-learn', 'TensorFlow', 'PCA', 'ResNet20'],
    codeUrl: 'https://github.com/Anuj52/cs771-project',
    reportUrl: 'https://github.com/Anuj52/cs771-project/blob/main/Project_report.pdf',
  },
  {
    id: 'black-friday-eda',
    title: 'Black Friday Retail Sales & Customer EDA',
    shortCategory: 'Data Analytics',
    year: '2024',
    context: 'Retail Analytics',
    categories: ['data-analytics'],
    featured: false,
    tagline: 'Cohort spend segmentation and category demand analysis across 537k+ retail transactions.',
    highlight: '537k+ rows',
    summary:
      'Built a Python and Pandas exploratory analytics workflow across 537k+ retail transactions and 12 attributes to audit data quality, segment customer spend, and uncover category and city-tier purchasing behavior.',
    technicalNotes: [
      'Audited 537k+ retail transactions across 12 attributes for missing product categories, schema consistency, and purchase outliers.',
      'Created Pandas group-by aggregations and Seaborn/Matplotlib reports segmenting volume and spend by gender, age, occupation, and marital status (60% unmarried vs. 40% married).',
      'Analyzed product-category demand and city-tier cohorts via pivot tables and distribution plots to identify high-value customer segments.',
    ],
    stack: ['Python', 'Pandas', 'NumPy', 'Seaborn', 'Matplotlib'],
    codeUrl: 'https://github.com/Anuj52/Black-Friday-Sales-Data-Analysis',
  },
];

export const OPEN_SOURCE: OpenSourceContribution = {
  project: 'superdoc/docx-editor',
  role: 'Open Source Contributor',
  date: 'Apr 2026',
  prLabel: 'PR #2784 merged',
  prUrl: 'https://github.com/superdoc/docx-editor/pull/2784',
  summary:
    'Merged OOXML radical (m:rad) to MathML (<msqrt>/<mroot>) equation conversion across 4 TypeScript files with Vitest unit & E2E DOCX tests.',
  stack: ['TypeScript', 'ProseMirror / Yjs', 'Vitest'],
};

export const ENGINEERING_PRINCIPLES: EngineeringPrinciple[] = [
  {
    step: '01',
    title: 'From-scratch modeling & compute discipline',
    summary:
      'I prefer building core components from first principles — tokenizers, memory-mapped data loaders, custom attention blocks, and bit-exact quantizers — so memory and throughput bottlenecks are understood rather than hidden behind abstractions.',
    practices: [
      'uint16 np.memmap streaming for 530M+ tokens on a single 16 GB GPU',
      'Custom GQA, RoPE & SwiGLU Transformers + 2x faster KV-cached student distillation',
      'Importance-sampled histogram error estimation (11x faster 6-bit format selection)',
    ],
  },
  {
    step: '02',
    title: 'Diagnostic evaluation over headline metrics',
    summary:
      'When a model underperforms, I isolate whether the failure comes from tokenization, data shift, class imbalance, or decoding — backing every claim with ablations and paired statistical tests.',
    practices: [
      '8-way AR vs. diffusion LLM benchmark with paired significance tests across 4 task families',
      'Byte-offset span alignment (98.18% recovery) + per-statute calibration under 43:1 imbalance',
      'Mechanistic interpretability probes (logit lens, activation patching, head ablation)',
    ],
  },
  {
    step: '03',
    title: 'Transactional full-stack & real-time UIs',
    summary:
      'Models only matter when people can use them reliably. I ship clean relational schemas, atomic API workflows, and responsive frontends packaged for repeatable deployment.',
    practices: [
      'Normalized PostgreSQL + SQLAlchemy transactions with atomic stock deduction & rollbacks',
      'Containerized FastAPI, Flask-SocketIO & HTML5 Canvas telemetry via Docker Compose',
      'Interactive Next.js, TypeScript, Leaflet & Recharts analytics deployed live on Vercel/Render',
    ],
  },
  {
    step: '04',
    title: 'Spec-aligned testing & reproducible delivery',
    summary:
      'Every library, simulator, and open-source patch is backed by deterministic unit/E2E tests and automated CI so behavior stays verified as the codebase evolves.',
    practices: [
      '50/50 pytest parity checks across 1,000 random matrices for 6-bit quantization',
      '49 core pytest checks for multi-agent RL simulation + Vitest unit/E2E for SuperDoc PR #2784',
      'Automated GitHub Actions CI/CD pipelines shipping versioned Windows installers',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Transformers & Generative Models',
    items: [
      'PyTorch',
      'Transformer Decoders & Encoder-Decoder',
      'Grouped-Query Attention (GQA)',
      'RoPE & SwiGLU',
      'Sliding-Window Attention (L-L-G)',
      'Diffusion Language Models',
      'GRU/LSTM Seq2Seq & Bahdanau Attention',
      'Memory-Mapped Pretraining (np.memmap)',
      'Mixed-Precision (AMP)',
      'KV-Caching & Speculative Decoding',
    ],
    proofs: [
      {
        project: 'Legal LLM',
        context: 'CS781',
        detail:
          'Implemented 4 from-scratch PyTorch decoders (GQA, RoPE, SwiGLU, L-L-G sliding-window attention) streamed via np.memmap on a single 16 GB T4 GPU.',
        url: 'https://github.com/Anuj52/cs781-project',
      },
      {
        project: 'AR-to-Diffusion',
        context: 'CS787',
        detail:
          'Converted Qwen2.5-7B & Ministral-8B into diffusion LLMs via BYOD LoRA, exposing denoising steps as a length-independent compute dial.',
        url: 'https://github.com/Anuj52/cs787-diffusion-conversion',
      },
      {
        project: 'Indic NMT',
        context: 'CS779',
        detail:
          'Stabilized from-scratch Encoder-Decoder Transformers on ~150k EN–HI/BN pairs using Noam scheduling, label smoothing, and AMP.',
        url: 'https://github.com/Anuj52/Neural-Machine-Translation-for-Indian-Languages-Report',
      },
    ],
  },
  {
    label: 'PEFT, Distillation & Quantization',
    items: [
      'LoRA, QLoRA, LoRMA & AdaLoRA',
      'BitFit, Soft Prompts & Bottleneck Adapters',
      'Knowledge Distillation (12L → 6L)',
      'DPO, ORPO, GRPO & REINFORCE',
      'OCP MXFP6 (E3M2 / E2M3 / E4M1)',
      'MXINT6 & BFP6 Block-Scaled Quantization',
      'Importance Sampling',
      'Hugging Face (peft, accelerate, safetensors)',
    ],
    proofs: [
      {
        project: 'Legal LLM',
        context: 'CS781',
        detail:
          'Adapted backbones with LoRMA/AdaLoRA + focal loss for NER, BitFit + 4-zone slicing (Head/Mid-1/Mid-2/Tail) for long appeals, and 12L → 6L layer-preserving distillation.',
        url: 'https://github.com/Anuj52/cs781-project',
      },
      {
        project: '6-Bit Quantization',
        context: 'CS611',
        detail:
          'Wrote bit-exact shared-scale quantizers (round-to-nearest-even, saturation) and an additive octave-offset histogram selector running 11x faster via importance sampling.',
        url: 'https://github.com/Anuj52/cs611-g8',
      },
    ],
  },
  {
    label: 'NLP, Retrieval, Agents & Evaluation',
    items: [
      'Byte-Level BPE & Span Alignment',
      'Word2Vec & TF-IDF',
      'Bi-Encoder Retrieval & BM25',
      '2-Hop Citation Graph Diffusion',
      'RAG, FAISS & Sentence-Transformers',
      'LangGraph, LangChain & MCP (FastMCP)',
      'Per-Class Threshold Calibration & Focal Loss',
      'Paired Statistical Testing',
      'Strict Macro-F1, BERTScore, BLEU & ChrF',
      'Mechanistic Interpretability (Logit Lens, Patching)',
    ],
    proofs: [
      {
        project: 'Legal LLM',
        context: 'CS781',
        detail:
          'Trained a 40k Byte-Level BPE tokenizer with OCR filtering, fixed leading-space boundary shifts via byte-offset alignment, calibrated per-statute thresholds across 100 imbalanced classes, and fused Bi-Encoder + BM25 + 2-hop graph diffusion.',
        url: 'https://github.com/Anuj52/cs781-project',
      },
      {
        project: 'AR-to-Diffusion',
        context: 'CS787',
        detail:
          'Built an 8-arm paired-significance evaluation suite across maths, knowledge, code, infilling, and reversal-curse probes isolating data-shift effects.',
        url: 'https://github.com/Anuj52/cs787-diffusion-conversion',
      },
      {
        project: 'Indic NMT',
        context: 'CS779',
        detail:
          'Controlled word vs. BPE vocabularies, showing BPE over-fragmented Indic inflections and why character-level ChrF preserved quality signal where exact BLEU collapsed.',
        url: 'https://github.com/Anuj52/Neural-Machine-Translation-for-Indian-Languages-Report',
      },
    ],
  },
  {
    label: 'ML, Reinforcement Learning & Data Science',
    items: [
      'NumPy, Pandas & SciPy',
      'Scikit-learn, XGBoost & TensorFlow',
      'Dueling Double DQN',
      'Binary SumTree Prioritized Experience Replay',
      'Replay-Free Continual Learning',
      'PCA & Compact 1D CNNs',
      'Hypothesis Testing, A/B Testing & EDA',
    ],
    proofs: [
      {
        project: 'Bacterial Evolution RL',
        context: 'HackBio',
        detail:
          'Formulated multi-drug antibiotic dosing as a continuous-state MDP in Mesa ABM and built DuelingDQNetwork separating V(s) and A(s,a) with Double DQN targets and a custom binary SumTree PER buffer.',
        url: 'https://github.com/Anuj52/HackBio',
      },
      {
        project: 'Feature Geometry & CL',
        context: 'CS771',
        detail:
          'Compared linear, PCA+SVM, and <10k-param 1D CNN inductive biases, and built a replay-free 10-task continual learner on ResNet20 features using a Gaussian generative classifier and confidence-filtered pseudo-labeling.',
        url: 'https://github.com/Anuj52/cs771-project',
      },
    ],
  },
  {
    label: 'Full-Stack, APIs & Visual Analytics',
    items: [
      'FastAPI, SQLAlchemy & Pydantic',
      'Flask & Flask-SocketIO',
      'Next.js, React & Tailwind CSS',
      'ProseMirror & Yjs',
      'D3.js, Recharts & Leaflet',
      'HTML5 Canvas, Matplotlib, Seaborn & Plotly',
      'MS Excel (Pivot Tables, Modeling)',
    ],
    proofs: [
      {
        project: 'SuperDoc',
        context: 'Merged PR #2784',
        detail:
          'Implemented OOXML radical (m:rad) to MathML (<msqrt>/<mroot>) AST conversion in TypeScript for the ProseMirror/Yjs document editor.',
        url: 'https://github.com/superdoc/docx-editor/pull/2784',
      },
      {
        project: 'Inventory & Electoral Apps',
        context: 'Live Deployments',
        detail:
          'Built atomic PostgreSQL/FastAPI order transactions with React/Recharts telemetry and a live 430+ seat Next.js/Leaflet choropleth & vote-swing simulator.',
        url: 'https://election-dashboard-seven.vercel.app',
      },
    ],
  },
  {
    label: 'Languages, Systems & Verification',
    items: [
      'Python',
      'C++17 / C++20 (POSIX Sockets)',
      'TypeScript & JavaScript (ES6+)',
      'SQL (PostgreSQL & MySQL)',
      'Docker & Docker Compose',
      'GitHub Actions CI/CD',
      'pytest & Vitest',
      'Git, Linux, Vercel & LaTeX',
    ],
    proofs: [
      {
        project: 'Networks Suite',
        context: 'CS425',
        detail:
          'Implemented a multithreaded C++20 POSIX TCP chat server, an iterative/recursive dnspython DNS resolver, and a C++17 raw-socket handshake simulator.',
        url: 'https://github.com/Anuj52/cs425-project',
      },
      {
        project: 'Test & CI Verification',
        context: 'CS611 · HackBio · SuperDoc',
        detail:
          'Cross-checked bit-exact quantizers with 50/50 pytest checks, verified RL trajectories with 49 pytest checks in Docker, and merged Vitest unit/E2E tests into upstream CI.',
        url: 'https://github.com/Anuj52/cs611-g8',
      },
    ],
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    year: '2021 – 2026',
    degree: 'B.Tech, Mechanical Engineering',
    institute: 'Indian Institute of Technology Kanpur',
    note: 'Class of 2026',
  },
  {
    year: '2020',
    degree: 'CBSE (Class XII)',
    institute: 'B.K.S.V.M, Mathura',
    note: '92.6%',
  },
  {
    year: '2018',
    degree: 'CBSE (Class X)',
    institute: 'B.K.S.V.M, Mathura',
    note: '80.0%',
  },
];

export const COURSEWORK: string[] = [
  'CS781 Large Language Models',
  'CS787 Generative AI',
  'CS779 Statistical NLP',
  'CS771 Intro to Machine Learning',
  'CS611 AI Data Formats & Representations',
  'CS661 Big Data Visual Analytics',
  'CS425 Computer Networks',
  'Probability & Statistics',
  'Linear Algebra',
  'Fundamentals of Computing',
  'Partial Differential Equations',
  'Intro to Robotics',
  'Design AR & VR',
];

export const LEADERSHIP: LeadershipRole[] = [
  {
    role: 'Senior Secretary, Card & Board Games Club',
    organization: 'IIT Kanpur',
    dates: 'Jul 2022 – Jun 2023',
    summary:
      'Organized campus gaming tournaments (50+ participants) and weekly sessions; led club operations, meeting agendas, and member communications.',
  },
  {
    role: 'Junior Executive, Techkriti',
    organization: 'IIT Kanpur',
    dates: 'Dec 2021 – Jul 2022',
    summary:
      'Coordinated annual institute technical festival event logistics, outreach campaigns, and on-ground execution.',
  },
];

export const CO_CURRICULAR: string[] = [
  'Active Tournament Chess Player',
  'Institute Trading Competition participant',
  'National & Campus Hackathons',
  'Student Volunteer, Y20 Batch Reconvocation (IIT Kanpur)',
];

export const CERTIFICATIONS: string[] = [
  'Foundations: Data, Data, Everywhere (Google)',
  'SQL for Finance Professionals (LinkedIn)',
  'Data Analytics for Business Professionals (LinkedIn)',
  'Statistics Foundations 1 & 2 (LinkedIn)',
  'Financial Analysis & Modeling (CFI)',
];
