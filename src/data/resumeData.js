export const LINKS = {
  github: 'https://github.com/Dharmraj-web',
  linkedin: 'https://www.linkedin.com/in/dharmraj-patil-735a11305/',
  neuroranDemo: 'https://neuroran-5g.streamlit.app/',
  neuroranGithub: 'https://github.com/Dharmraj-web/NeuroRAN',
  synaphexDemo: 'https://synap-hex.vercel.app/',
  synaphexGithub: 'https://github.com/Dharmraj-web/SynapHex',
};

export const resumeData = {
  name: 'Dharmraj Patil',
  brandMark: 'DHARMRAJ // OS',
  status: 'Available for SWE & AI Internships',
  headline: 'Full-Stack & AI Engineering Enthusiast | B.Tech Information Technology',
  role: 'Full-Stack & AI Engineering Enthusiast',
  educationShort: 'B.Tech Information Technology',
  location: 'Shirpur, MH',
  email: 'dharmrajpatil010@gmail.com',
  phone: '+91 7499002379',
  social: {
    github: LINKS.github,
    linkedin: LINKS.linkedin,
  },
  summary:
    'Information Technology student with hands-on experience in backend development, AI-powered applications, and secure full-stack systems. Proficient in Python, Java, C++, REST APIs, databases, FastAPI, Flask, and React, integrating AI services (Gemini, RAG pipelines, deep learning models), encryption-based security, and cloud deployments to build reliable, scalable end-to-end products.',
  projects: [
    {
      id: 'neuroran',
      name: 'NeuroRAN',
      title: 'NeuroRAN',
      subtitle: 'AI-Native 5G Receiver',
      status: 'Production',
      metric: '0.335 ms GPU Inference (< 0.500 ms 5G Slot)',
      headlineMetric: '0.335 ms GPU Inference • -67% BLER',
      highlight: 'AI-Native 5G Receiver — 0.335 ms GPU inference inside 0.500 ms 5G slot budget',
      summary:
        'Replaced handcrafted 5G signal-processing blocks with a deep-learning receiver, benchmarked across TDL channel profiles.',
      stack: ['Python', 'PyTorch', 'ResBlock2D', 'NVIDIA Sionna', 'Streamlit'],
      image: '/projects/neuroran.png',
      coldStartNote: 'Cloud instance may take ~20–30s on initial wake-up',
      browserUrl: 'neuroran-5g.streamlit.app',
      liveUrl: LINKS.neuroranDemo,
      githubUrl: LINKS.neuroranGithub,
      whatItIs:
        'An AI-native 5G NR physical-layer receiver and live benchmark simulator that replaces rigid, handcrafted wireless signal-processing blocks with a compact 299K-parameter deep residual network (ResBlock2D).',
      whyItMatters:
        'Proves deep learning can decode noisy 5G channels far more accurately than classical receivers (BLER 0.8958 → 0.2917) while running in 0.335 ms—inside the strict 0.500 ms real-time 5G slot budget.',
      caseStudy: {
        challenges: [
          {
            title: 'Real-Time 5G Latency Ceiling',
            blocker:
              'Deep neural receivers easily exceed the strict 0.500 ms 5G NR slot execution budget, making heavy models unusable for real-time signal decoding.',
            approach:
              'Designed a compact 299K-parameter ResBlock2D residual architecture in PyTorch and optimized GPU tensor inference specifically around the slot-time constraint.',
            impact:
              'Achieved 0.335 ms GPU inference—clearing the 0.500 ms 5G slot budget with a 33% real-time safety margin.',
            learning:
              'Latency-first model design beats raw parameter count when building AI for hard real-time systems.',
          },
          {
            title: 'Decoding Reliability Across Channel Noise',
            blocker:
              'Classical handcrafted 5G physical-layer receivers degrade sharply under harsh multi-path fading across TDL wireless channel profiles.',
            approach:
              'Replaced rigid signal-processing blocks with an end-to-end neural receiver trained and benchmarked against NVIDIA Sionna 3.5 GHz (n78, 16-QAM) TDL simulations.',
            impact:
              'Slashed Block Error Rate (BLER) from 0.8958 to 0.2917 (-0.6042) and cut Bit Error Rate (BER) from 0.1363 to 0.0483.',
            learning:
              'End-to-end learned representations capture non-linear channel distortions that traditional analytical pipelines miss.',
          },
          {
            title: 'Web Deployment of Heavy AI Simulation',
            blocker:
              'Running PyTorch and wireless simulation pipelines inside a web app risks dependency conflicts, slow startup loads, and unresponsive browser sessions.',
            approach:
              'Separated offline model training from runtime execution, resolved Sionna module import conflicts, and structured cached inference inside an interactive Streamlit dashboard.',
            impact:
              'Shipped a live, publicly accessible 5G AI-RAN benchmark simulator that anyone can test directly in the browser.',
            learning:
              'Productionizing ML research requires decoupling training pipelines from lightweight, cached inference layers.',
          },
        ],
        impact:
          'Achieved 0.335 ms GPU inference, operating comfortably within the 0.500 ms 5G slot budget.',
      },
      architecture: [
        {
          step: '01',
          title: 'TDL 5G Channel',
          subtitle: 'NVIDIA Sionna (3.5 GHz n78, 16-QAM)',
        },
        {
          step: '02',
          title: 'ResBlock2D Receiver',
          subtitle: 'PyTorch (299K-Param ResNet)',
        },
        {
          step: '03',
          title: 'Real-Time Inference',
          subtitle: '0.335 ms GPU (< 0.500 ms 5G Slot)',
        },
        {
          step: '04',
          title: 'Interactive Simulator',
          subtitle: 'Streamlit Live Benchmark UI',
        },
      ],
      tradeOff: {
        decision: 'Compact 299K-Param ResBlock2D CNN over Heavy Transformers',
        rationale:
          'Transformers struggle to stay deterministic inside a 0.500 ms 5G NR slot budget. A lightweight residual CNN achieves 0.335 ms GPU inference while cutting BLER from 0.8958 to 0.2917.',
      },
      benchmarks: {
        bler: {
          label: 'Block Error Rate (BLER)',
          classical: 0.8958,
          ai: 0.2917,
          delta: '-0.6042',
        },
        ber: {
          label: 'Bit Error Rate (BER)',
          classical: 0.1363,
          ai: 0.0483,
        },
        latency: {
          label: 'GPU Inference vs. 5G Slot Budget',
          value: 0.335,
          budget: 0.5,
          unit: 'ms',
        },
      },
    },
    {
      id: 'synaphex',
      name: 'Synaphex',
      title: 'Synaphex',
      subtitle: 'Multi-Agent RAG Platform',
      status: 'Production',
      metric: 'Chunked Streaming Ingestion • Production',
      headlineMetric: '5 GB Streaming • 6-Agent LangGraph',
      highlight: 'Multi-Agent RAG Platform with chunked streaming ingestion',
      summary:
        'Full-stack multi-agent RAG platform built to query and synthesize large technical documents reliably in production.',
      stack: ['React', 'Vite', 'FastAPI', 'Neon PostgreSQL', 'Vercel', 'Render'],
      image: '/projects/synaphex.png',
      coldStartNote: 'Cloud instance may take ~20–30s on initial wake-up',
      browserUrl: 'synap-hex.vercel.app',
      liveUrl: LINKS.synaphexDemo,
      githubUrl: LINKS.synaphexGithub,
      whatItIs:
        'A production multi-agent RAG (Retrieval-Augmented Generation) platform that ingests large, dense technical documents via chunked streaming and coordinates specialized AI agents to synthesize grounded answers.',
      whyItMatters:
        'Eliminates the two biggest failure points of standard LLM doc tools—upload memory crashes and context loss across long technical files—across a live React, FastAPI, and Neon PostgreSQL stack.',
      caseStudy: {
        challenges: [
          {
            title: 'Memory Crashes on Large File Uploads',
            blocker:
              'Loading large technical documents into RAM all at once triggered out-of-memory (OOM) crashes in production backend containers.',
            approach:
              'Replaced buffered single-shot uploads with a chunked streaming ingestion pipeline in FastAPI that processes incoming document slices incrementally.',
            impact:
              'Eliminated upload memory crashes in production and enabled reliable ingestion of large multi-part technical documents.',
            learning:
              'Streaming I/O and controlled memory footprints are essential for scaling document-heavy backends on cloud tiers.',
          },
          {
            title: 'Accuracy Loss Across Dense Technical Context',
            blocker:
              'Single-pass RAG prompts struggled to synthesize accurate answers across long, multi-section technical documents without hallucinating or missing context.',
            approach:
              'Architected a multi-agent retrieval and synthesis pipeline backed by Neon PostgreSQL to divide query parsing, evidence retrieval, and response validation.',
            impact:
              'Delivered significantly sharper, grounded technical synthesis across full-stack React, FastAPI, and PostgreSQL workflows.',
            learning:
              'Breaking complex LLM workflows into focused agent responsibilities outperforms monolithic prompt engineering.',
          },
          {
            title: 'Full-Stack Production Service Stability',
            blocker:
              'Coordinating a decoupled React/Vite frontend, async FastAPI backend, and cloud PostgreSQL database introduced latency and state-sync edge cases.',
            approach:
              'Built typed API contracts, clean async FastAPI endpoints on Render, and responsive loading/error states on Vercel.',
            impact:
              'Maintained a resilient, end-to-end production RAG platform with smooth user feedback during heavy document processing.',
            learning:
              'Clear API boundaries and defensive frontend state handling turn fragile prototypes into dependable web apps.',
          },
        ],
        impact:
          'Eliminated upload memory crashes via chunked streaming ingestion and deployed the full platform to production.',
      },
      architecture: [
        {
          step: '01',
          title: 'Large Technical Docs',
          subtitle: 'Chunked Streaming Upload',
        },
        {
          step: '02',
          title: 'Ingestion & Storage',
          subtitle: 'FastAPI + Neon PostgreSQL',
        },
        {
          step: '03',
          title: 'Multi-Agent Engine',
          subtitle: 'Retrieval & Synthesis Pipeline',
        },
        {
          step: '04',
          title: 'Production Client',
          subtitle: 'React + Vite (Vercel / Render)',
        },
      ],
      tradeOff: {
        decision:
          'Unified Neon PostgreSQL + pgvector & Chunked Streaming over Separate Vector DBs',
        rationale:
          'Co-locating embeddings with 13 relational tables preserves transactional JWT user isolation, while chunked FastAPI streaming scales document uploads from 10 MB to 5 GB without OOM crashes.',
      },
      systemMetrics: [
        {
          value: '10 MB → 5 GB',
          label: 'Chunked Upload Scale',
          detail: 'Zero-OOM FastAPI streaming ingestion',
        },
        {
          value: '6-Agent',
          label: 'LangGraph Pipeline',
          detail: 'Planner, Researcher, Analyst, Fact-Checker, Reviewer, Writer',
        },
        {
          value: '13 Tables',
          label: 'Neon PostgreSQL + pgvector',
          detail: 'Relational state + vector search with JWT isolation',
        },
        {
          value: '17 / 17',
          label: 'Backend Tests Passing',
          detail: 'Verified async APIs + SSE real-time agent streaming',
        },
      ],
    },
    {
      id: 'bhumix',
      name: 'BHUMIX',
      title: 'BHUMIX',
      subtitle: 'AI Agricultural Platform',
      status: 'In Development',
      metric: 'Crop AI + Weather + Live Mandi Prices',
      headlineMetric: 'Gemini Vision • Live Weather & Mandi',
      highlight: 'AI Agricultural Platform — In Development',
      summary:
        'Mobile-friendly agricultural platform combining Gemini crop-disease scanning, hyperlocal weather, and live mandi prices for farmers.',
      stack: ['React', 'Vite', 'FastAPI', 'Firestore', 'Gemini AI', 'OpenWeatherMap API'],
      image: '/projects/bhumix.png',
      browserUrl: 'bhumix.local // in-dev',
      liveUrl: null,
      githubUrl: null,
      whatItIs:
        'A mobile-first agricultural intelligence platform uniting Gemini AI crop-disease leaf scanning, hyperlocal OpenWeatherMap telemetry, and live mandi market prices into one field-ready workflow for farmers.',
      whyItMatters:
        'Replaces fragmented agricultural tools with a decoupled React, FastAPI, and Firestore architecture that turns multimodal AI diagnostics and live market feeds into instant decisions.',
      caseStudy: {
        challenges: [
          {
            title: 'Unifying Fragmented Farmer Workflows',
            blocker:
              'Farmers typically juggle disconnected tools for crop disease checks, local weather alerts, and mandi market prices—creating high friction on mobile devices.',
            approach:
              'Unified Gemini AI leaf-image diagnostics, OpenWeatherMap telemetry, and live mandi price feeds into one clean, mobile-first React + Vite interface.',
            impact:
              'Consolidates crop health, weather, and pricing intelligence into a single low-friction workflow designed for rapid field use.',
            learning:
              'High-impact consumer AI succeeds when complex multimodal pipelines are hidden behind dead-simple mobile UX.',
          },
          {
            title: 'Orchestrating Multimodal AI & Live APIs',
            blocker:
              'Combining multimodal image inference with real-time third-party weather and market APIs risks blocking the UI or failing when one upstream service slows down.',
            approach:
              'Designed an asynchronous FastAPI + Firebase Firestore layer that isolates Gemini image analysis from external weather and mandi data requests.',
            impact:
              'Establishes a responsive, modular backend architecture ready to scale real-time diagnostics alongside live agricultural feeds.',
            learning:
              'Decoupling AI inference from external telemetry APIs keeps full-stack applications resilient under variable network conditions.',
          },
        ],
        impact:
          'Currently in active development to deliver end-to-end agricultural intelligence in a single accessible app.',
      },
      architecture: [
        {
          step: '01',
          title: 'Mobile-First UI',
          subtitle: 'React + Vite for Farmers',
        },
        {
          step: '02',
          title: 'Backend & Cloud DB',
          subtitle: 'FastAPI + Firebase Firestore',
        },
        {
          step: '03',
          title: 'AI & Live Telemetry',
          subtitle: 'Gemini AI Scan + OpenWeatherMap',
        },
        {
          step: '04',
          title: 'Market Intelligence',
          subtitle: 'Live Mandi Prices Integration',
        },
      ],
      tradeOff: {
        decision: 'Decoupled Async FastAPI Orchestration over Blocking Client Requests',
        rationale:
          'Isolating Gemini multimodal leaf-image diagnostics from external OpenWeatherMap and live mandi APIs prevents slow upstream feeds from blocking real-time farmer workflows.',
      },
      milestones: [
        { step: '01', label: 'Core Architecture & UI', status: 'completed' },
        { step: '02', label: 'Gemini Scan & Weather APIs', status: 'in-progress' },
        { step: '03', label: 'Mandi Feed & Launch', status: 'upcoming' },
      ],
    },
  ],
  skills: {
    'Languages & Core CS':
      'Java, Python, JavaScript, C, Data Structures & Algorithms, OS & Computer Networks, System Design',
    'AI & Intelligent Systems':
      'PyTorch, LangGraph / Multi-Agent RAG, Gemini API, NVIDIA Sionna (5G NR), pgvector, Machine Learning & NLP',
    'Backend & Databases':
      'FastAPI, Flask, REST APIs & SSE, PostgreSQL (Neon), Firebase Firestore, SQLite, JWT Auth',
    'Frontend & Cloud Deployment':
      'React, Vite, Next.js, Tailwind CSS, Docker, Vercel, Render, Git & GitHub, Linux',
  },
};

export const technicalExpertise = [
  {
    id: 'languages-cs',
    category: 'Languages & Core CS',
    code: 'SYS.01',
    description: 'Core languages, algorithmic problem solving, and systems foundations.',
    skills: [
      'Java',
      'Python',
      'JavaScript',
      'C',
      'Data Structures & Algorithms',
      'OS & Computer Networks',
      'System Design',
    ],
  },
  {
    id: 'ai-systems',
    category: 'AI & Intelligent Systems',
    code: 'SYS.02',
    description: 'Deep learning receivers, multi-agent RAG, and multimodal AI orchestration.',
    skills: [
      'PyTorch',
      'LangGraph / Multi-Agent RAG',
      'Gemini API',
      'NVIDIA Sionna (5G NR)',
      'pgvector',
      'Machine Learning & NLP',
    ],
  },
  {
    id: 'backend-db',
    category: 'Backend & Databases',
    code: 'SYS.03',
    description: 'Async APIs, real-time streaming, relational/vector storage, and auth.',
    skills: [
      'FastAPI',
      'Flask',
      'REST APIs & SSE',
      'PostgreSQL (Neon)',
      'Firebase Firestore',
      'SQLite',
      'JWT Auth',
    ],
  },
  {
    id: 'frontend-cloud',
    category: 'Frontend & Cloud Deployment',
    code: 'SYS.04',
    description: 'Modern web interfaces, containerization, and production cloud hosting.',
    skills: [
      'React',
      'Vite',
      'Next.js',
      'Tailwind CSS',
      'Docker',
      'Vercel',
      'Render',
      'Git & GitHub',
      'Linux',
    ],
  },
];

export const experience = [
  {
    id: 'hackerrank-crew',
    role: 'HackerRank Campus Crew Member',
    organization: "SVKM's COE Shirpur",
    period: 'Dec 2026 – Present',
    status: 'Active',
    highlights: [
      'Conduct developer onboarding workshops that introduce beginners to coding platforms, problem-solving workflows, and technical interview preparation.',
      'Coordinate with faculty and student teams to schedule events, manage participation, and grow the campus coding community.',
    ],
  },
  {
    id: 'iitb-techfest',
    role: 'Campus Crew Member',
    organization: 'IIT Bombay Techfest',
    period: 'Jul 2026 – Present',
    status: 'Active',
    highlights: [
      'Coordinate student registrations and participation in technical competitions as the link between the college and the Techfest organizing team.',
      'Build a culture of technical participation by encouraging peers to take part in national-level events and hackathons.',
    ],
  },
];

export const education = {
  degree: 'B.Tech Information Technology',
  institution: "Shri Vile Parle Kelavani Mandal's College of Engineering",
  graduationYear: '2029',
  location: 'Shirpur, MH',
};

export const certifications = [
  {
    id: 'hackerrank-react',
    title: 'Frontend Developer (React)',
    issuer: 'HackerRank',
    category: 'Frontend',
  },
  {
    id: 'packt-ml',
    title: 'Applied Machine Learning and Model Optimization',
    issuer: 'Packt (Coursera)',
    category: 'AI / ML',
  },
  {
    id: 'packt-python-ds',
    title: 'Python Programming and Data Science Foundations for AI',
    issuer: 'Packt (Coursera)',
    category: 'Data Science',
  },
];
