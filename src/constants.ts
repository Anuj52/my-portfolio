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
      'Trained four PyTorch Transformer architectures from scratch (88M–243M parameters) on 157k+ Indian court documents streamed through a custom 40k Byte-Level BPE tokenizer on a single 16 GB T4 GPU, then adapted them across six legal NLP benchmarks.',
    technicalNotes: [
      'Streamed 157,950 train (532.99M tokens) and 18,577 validation (36.62M tokens) documents into uint16 np.memmap shards while filtering OCR noise and Devanagari UTF-8 fragmentation.',
      'Pretrained a 201.44M-parameter Hybrid Local-Global (GQA + RoPE + SwiGLU) decoder at 10,408 tok/s on T4, reaching 2.4760 best validation loss (11.89 PPL, 0.8322 BERTScore-F1).',
      'Built LORMALinear (r=16, alpha=32) with focal loss and deterministic BPE byte-offset alignment (98.18% span recovery), lifting Legal NER Strict Macro-F1 to 0.5429 (+0.22 gain).',
      'Improved long-document judgment prediction from 0.56 to 0.7106 Macro-F1 using 4-zone slicing + BitFit + TF-IDF, added per-statute threshold calibration (43:1 imbalance across 100 statutes) with hybrid Bi-Encoder, BM25, and graph retrieval, and distilled a 12L teacher into a 6L KV-cached student retaining 95% accuracy at 2x speed.',
    ],
    stack: ['PyTorch', 'Transformers (GQA/RoPE)', 'Hugging Face', 'LoRA / AdaLoRA / BitFit', 'BM25 + Graph RAG', 'Distillation'],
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
    tagline: 'LoRA conversion of Qwen2.5-7B & Ministral-8B into diffusion LLMs with an 8-way benchmark.',
    highlight: '+0.14 infilling',
    summary:
      'Converted autoregressive LLMs (Qwen2.5-7B, Ministral-8B) into diffusion language models using LoRA and built an automated multi-task PyTorch evaluation harness comparing 8 model variants against baseline, control, and LLaDA-8B.',
    technicalNotes: [
      'Adapted Qwen2.5-7B and Ministral-8B from autoregressive to masked-diffusion decoding via LoRA and ran an 8-way PyTorch benchmark against baseline, control, and LLaDA-8B models.',
      'Engineered an automated multi-task evaluation suite with paired statistical significance tests across code infilling, math reasoning (GSM8K), knowledge QA, and reversal-curse tasks.',
      'Isolated fine-tuning data shift as the primary driver of math degradation (0.92 to 0.50 on GSM8K), quantified a 30–46 point code-generation drop, and demonstrated a +0.14 gain on single-line code infilling.',
    ],
    stack: ['PyTorch', 'LoRA', 'Qwen2.5-7B', 'Ministral-8B', 'LLaDA-8B', 'Eval Harness'],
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
    tagline: 'OCP MXFP6 & BFP6 quantizer library with an 11x faster histogram format selector.',
    highlight: '11x faster selector',
    summary:
      'Co-authored a bit-exact Python/NumPy quantization library and histogram-based format selector benchmarking OCP MXFP6 (E3M2, E2M3, E4M1), MXINT6, and BFP6 policies on heavy-tailed tensor distributions.',
    technicalNotes: [
      'Built a histogram-based format selector predicting exact quantization error across 5 low-bit formats without full quantization, running 11x faster using importance sampling (0.03% of blocks).',
      'Authored scale optimization and ablation modules (PRs #1 & #4) showing higher mantissa precision (E2M3) reduced relative quantization error to 3.076% vs. 5.257% (E3M2) and 10.237% (E4M1).',
      'Verified bit-exact specification alignment and numerical parity across 1,000 random test matrices and 50/50 passing pytest checks.',
    ],
    stack: ['Python', 'NumPy', 'MXFP6 / MXINT6 / BFP6', 'Matplotlib', 'pytest'],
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
    label: 'Languages & Databases',
    items: [
      'Python',
      'TypeScript',
      'JavaScript (ES6+)',
      'SQL',
      'PostgreSQL',
      'MySQL',
      'C++ (C++17 / C++20)',
    ],
  },
  {
    label: 'LLMs, GenAI & Agents',
    items: [
      'PyTorch',
      'Custom Transformers (GQA, RoPE, SwiGLU, Sliding-Window)',
      'Diffusion LLMs',
      'Hugging Face (peft, accelerate, safetensors)',
      'RAG & FAISS',
      'Sentence-Transformers',
      'Hybrid Retrieval (Bi-Encoder, BM25, Graph)',
      'LangGraph & LangChain',
      'MCP Servers (FastMCP)',
      'ReAct Agents',
      'KV-Caching & Speculative Decoding',
    ],
  },
  {
    label: 'Post-Training, PEFT & RL',
    items: [
      'LoRA, QLoRA, LoRMA & AdaLoRA',
      'BitFit, Soft Prompts & Bottleneck Adapters',
      'DPO, ORPO, GRPO & REINFORCE',
      'Knowledge Distillation',
      'MXFP6 / MXINT6 / BFP6 Quantization',
      'Dueling Double DQN',
      'Binary SumTree PER',
    ],
  },
  {
    label: 'ML, Data Science & Eval',
    items: [
      'Scikit-learn',
      'XGBoost',
      'TensorFlow',
      'Pandas, NumPy & SciPy',
      'Byte-Level BPE & Span Alignment',
      'Mechanistic Interpretability (Logit Lens, Activation Patching, Head Ablation)',
      'LLM-as-a-Judge & Self-Consistency',
      'Threshold Calibration',
      'Hypothesis & A/B Testing',
      'EDA, Feature Engineering & KPI Reporting',
    ],
  },
  {
    label: 'Full-Stack, APIs & Viz',
    items: [
      'FastAPI',
      'SQLAlchemy & Pydantic',
      'Flask & Flask-SocketIO',
      'REST APIs',
      'Next.js & React',
      'Tailwind CSS',
      'D3.js, Recharts & Leaflet',
      'Matplotlib, Seaborn & Plotly',
      'HTML5 Canvas',
      'MS Excel (Pivot Tables, Modeling)',
    ],
  },
  {
    label: 'Infra, Testing & Tooling',
    items: [
      'Docker & Docker Compose',
      'GitHub Actions CI/CD',
      'pytest & Vitest',
      'Git & Linux',
      'Vercel',
      'Jupyter Notebook & LaTeX',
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
