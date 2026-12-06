// Single source of truth for the site's content.
// Keep in sync with ~/Documents/resume/HANI_EL_KHALFI_Resume.tex

export const profile = {
  name: "Hani El Khalfi",
  role: "Backend Engineer · Payments & Fintech APIs",
  location: "Casablanca, Morocco",
  email: "elkhalfihani10@gmail.com",
  github: "https://github.com/heniEl10",
  linkedin: "https://www.linkedin.com/in/elkhalfihani",
  resume: "/resume/Hani_El_Khalfi_Resume.pdf",
  site: "https://hani-el-khalfi.vercel.app",
  headline: "I build the APIs that move money, and the systems around them.",
  intro:
    "Backend engineer at Woliz, where I design and run the services behind bill payments and mobile top-ups for neighborhood shops across Morocco, plus the field and back-office tools that keep them running. I care about the boring parts that make payments trustworthy: signed requests, anti-replay, ledgers and reconciliation.",
  availability: "Open to backend, fintech and full-stack roles, in Casablanca or remote.",
};

export type Section = { heading: string; body?: string; points?: string[] };

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  org: string;
  period: string;
  stack: string[];
  featured: boolean;
  links?: { label: string; href: string }[];
  diagram?: "payments";
  sections: Section[];
};

export const projects: Project[] = [
  {
    slug: "payment-gateway",
    title: "Payment & top-up gateway",
    kicker: "Fintech APIs",
    summary:
      "A fleet of partner microservices and a core payments module behind bill payments and mobile top-ups, with signed requests, transaction ledgers and daily reconciliation.",
    org: "Woliz",
    period: "2026 — present",
    stack: ["Node.js", "Fastify", "Sequelize", "PostgreSQL", "SQLite", "Docker", "GitHub Actions"],
    featured: true,
    diagram: "payments",
    sections: [
      {
        heading: "Context",
        body:
          "Woliz lets neighborhood shops sell services such as bill payments and prepaid mobile top-ups. Each provider (a bill-payment network, three telecom operators, a banking wallet) exposes a different protocol, with its own authentication, error codes and settlement files. The merchant app needed one stable contract on top of all of them.",
      },
      {
        heading: "What I built",
        points: [
          "Wrote the partner-API standard the services follow: one partner = one API, the same folder structure, versioned /api/v1 routes, stable error codes and a shared security model.",
          "Built the services for bill payments and for top-ups across three telecom operators; contributed to a banking wallet API.",
          "Integrated them into the core API: offer and catalog sync, recharges, bill payments and receipts, and transaction status refresh.",
          "Added an insert-only transaction status history, so every state change is kept and auditable, with bill inquiries tracked apart from real payments.",
          "Built real vs. expected balance reconciliation after every recharge, and an approval workflow where finance credits or refuses call-center top-up requests.",
        ],
      },
      {
        heading: "Engineering highlights",
        points: [
          "HMAC-SHA256 request signing with a dynamic client registry, so keys rotate with zero downtime.",
          "Anti-replay nonces and per-request correlation IDs (X-Request-Id) traced end to end.",
          "Per-operation timeouts, log redaction and retention, and deep health checks.",
          "A ledger per service as the source of truth for payment status, plus daily reconciliation files for settlement.",
          "Offline smoke tests that run with no provider access, and CI on every push; deployed as Docker containers.",
        ],
      },
    ],
  },
  {
    slug: "field-agents-app",
    title: "Field agents app",
    kicker: "Offline-first product",
    summary:
      "The app field sales agents and supervisors use every day: store onboarding and KYC, GPS-verified visits with photo proof, route planning and team analytics. I'm its lead developer.",
    org: "Woliz",
    period: "2026 — present",
    stack: ["Vue 3", "Pinia", "PWA", "Leaflet", "Fastify", "PostgreSQL", "Vitest"],
    featured: true,
    sections: [
      {
        heading: "Context",
        body:
          "Woliz's sales agents visit hundreds of shops a month, often with weak connectivity. Supervisors need to know who visited which shop, when, and with what result, and operations need to plan routes and capacity a month ahead.",
      },
      {
        heading: "What I built",
        points: [
          "A mobile-first PWA with two roles, agent and supervisor, built to keep working offline.",
          "Store onboarding with KYC capture and corrections that any agent in the store's zone can make.",
          "GPS-verified visits: one visit rule computed per agent, store and day, live completion status, and photo proof for every visit outcome.",
          "Supervisor views: team activity, visit analysis, each agent's daily route on a map, and the shops near that route.",
          "The visit planning system end to end: daily capacity per agent, bulk store assignment, monthly route slices, validation and publishing.",
        ],
      },
      {
        heading: "How I work on it",
        points: [
          "Write the functional spec and the API contract with operations before building.",
          "One branch per feature, tested with Vitest, merged to dev, then deployed.",
          "Illustrated training guides generated with Playwright, so agents and back-office staff can learn each process on their own.",
        ],
      },
    ],
  },
  {
    slug: "voice-ai-training",
    title: "Darija speech-recognition training platform",
    kicker: "Applied AI",
    summary:
      "An end-to-end platform to collect, correct and validate Darija audio, then fine-tune a speech-recognition model with live progress.",
    org: "Woliz · internship",
    period: "Feb — Apr 2026",
    stack: ["Fastify", "Sequelize", "PostgreSQL", "Vue 3", "Socket.IO", "MinIO", "Docker", "Wav2Vec2"],
    featured: true,
    sections: [
      {
        heading: "Context",
        body:
          "Off-the-shelf speech recognition handles Moroccan Darija poorly. To train a model that does, Woliz needed a steady supply of clean, validated recordings and a repeatable way to fine-tune on them.",
      },
      {
        heading: "What I built",
        points: [
          "A linear pipeline: record in the browser (16-bit WAV), automatic transcription, correction, validation, CSV dataset batches, then training.",
          "Roles for each step (recorder, corrector, validator, trainer, admin) with JWT auth.",
          "Wav2Vec2 fine-tuning launched from the UI, with each training step streamed live over Socket.IO.",
          "A transcription-model selector, MinIO storage for audio and datasets, and scheduled cleanup jobs.",
          "Deployed with Docker Compose behind Nginx.",
        ],
      },
    ],
  },
  {
    slug: "elderreact",
    title: "ElderReact: facial emotion recognition",
    kicker: "Computer vision research",
    summary:
      "A custom dataset of elderly facial expressions and a real-time MobileNetV2 model, deployed on an assistive robot.",
    org: "MAScIR Foundation · UM6P",
    period: "Mar — Jul 2025",
    stack: ["Python", "TensorFlow", "MobileNetV2", "OpenCV", "Streamlit"],
    featured: false,
    links: [{ label: "Code", href: "https://github.com/heniEl10/elderly-emotion-recognition-app" }],
    sections: [
      {
        heading: "What I did",
        points: [
          "Built the ElderReact dataset: collection, cleaning and annotation of elderly facial expressions.",
          "Fine-tuned MobileNetV2 with transfer learning for real-time recognition (under 200 ms per image).",
          "Deployed it on a robotic assistance platform, reaching 67%+ accuracy on a new dataset.",
        ],
      },
    ],
  },
  {
    slug: "cvjob",
    title: "CVJob: applicant tracking system",
    kicker: "NLP product",
    summary: "An ATS that parses resumes with NLP and cut pre-screening time by 50%.",
    org: "HoussniJob Innovation",
    period: "Jun — Jul 2024",
    stack: ["Django", "spaCy", "React", "Docker"],
    featured: false,
    links: [
      { label: "Frontend", href: "https://github.com/heniEl10/cvjob-frontend" },
      { label: "Backend", href: "https://github.com/heniEl10/cvjob-backend" },
    ],
    sections: [
      {
        heading: "What I did",
        points: [
          "Resume parsing with spaCy that extracts skills, experience and contact details.",
          "Containerized the inference pipeline with Docker.",
          "Designed the React interface used daily by 20+ recruiters.",
        ],
      },
    ],
  },
  {
    slug: "call-evaluation",
    title: "Automated call evaluation",
    kicker: "Speech + LLM pipeline",
    summary: "Diarization, transcription and LLM scoring of support calls, taking QA review from 3 hours to 20 minutes.",
    org: "Personal project",
    period: "2025",
    stack: ["FastAPI", "Pyannote", "Whisper", "GPT-4", "Angular", "Spring Boot"],
    featured: false,
    sections: [
      {
        heading: "What I did",
        points: [
          "Speaker diarization with Pyannote and transcription with Whisper.",
          "LLM-based evaluation of each call against a QA grid.",
          "A web dashboard for supervisors, with the pipeline orchestrated behind a FastAPI service.",
        ],
      },
    ],
  },
  {
    slug: "resource-management",
    title: "Resource management system",
    kicker: "Enterprise web app",
    summary: "Role-based resource and inventory management serving 50+ users.",
    org: "Personal project",
    period: "2025",
    stack: ["Spring Boot", "Angular", "MySQL"],
    featured: false,
    links: [{ label: "Code", href: "https://github.com/heniEl10/ressource-manager-app" }],
    sections: [
      {
        heading: "What I did",
        points: [
          "Role-based authentication and multi-user management.",
          "Inventory tracking with reporting and audit logging.",
        ],
      },
    ],
  },
  {
    slug: "training-management",
    title: "Training management app",
    kicker: "Public sector",
    summary: "Tracked the training of 200+ agents and cut administrative workload by 60%.",
    org: "Prefecture of Meknes",
    period: "Apr — Jun 2023",
    stack: ["Angular", "Node.js", "MongoDB", "Chart.js"],
    featured: false,
    sections: [
      {
        heading: "What I did",
        points: [
          "Built an Angular/Node.js app to plan and track agent training across departments.",
          "Dashboards with Chart.js for the HR division.",
        ],
      },
    ],
  },
];

export const experience = [
  {
    role: "Full Stack Developer & AI Engineer",
    org: "Woliz",
    period: "May 2026 — present",
    place: "Casablanca",
    note: "Payment and top-up APIs, the field agents app, visit planning. Top contributor across the core API, back office and partner services.",
  },
  {
    role: "AI Engineer, internship",
    org: "Woliz",
    period: "Feb — Apr 2026",
    place: "Casablanca",
    note: "Darija speech-recognition training platform; started the field agents app.",
  },
  {
    role: "AI Researcher, end-of-study internship",
    org: "MAScIR Foundation · UM6P",
    period: "Mar — Jul 2025",
    place: "Rabat",
    note: "Facial emotion recognition for elderly users, deployed on an assistive robot.",
  },
  {
    role: "Data Innovation Developer, internship",
    org: "HoussniJob Innovation",
    period: "Jun — Jul 2024",
    place: "Casablanca",
    note: "NLP-based applicant tracking system.",
  },
  {
    role: "Full-Stack Developer, internship",
    org: "Prefecture of Meknes",
    period: "Apr — Jun 2023",
    place: "Meknes",
    note: "Training management application for the HR division.",
  },
];

export const capabilities = [
  {
    title: "Payments & APIs",
    items: [
      "REST API design & contracts",
      "HMAC signing, key rotation, anti-replay",
      "Ledgers, status history, reconciliation",
      "Partner integrations",
      "Node.js · Fastify · Sequelize · PostgreSQL",
    ],
  },
  {
    title: "Product engineering",
    items: [
      "Offline-first PWAs",
      "Vue 3 · Pinia · React · Next.js",
      "Maps & geolocation (Leaflet)",
      "Specs written with operations",
      "Vitest · Playwright",
    ],
  },
  {
    title: "Applied AI",
    items: [
      "Speech recognition (Wav2Vec2, Whisper)",
      "Computer vision (TensorFlow, OpenCV)",
      "NLP (spaCy), LLM pipelines",
      "Python · PyTorch · scikit-learn",
      "AI-assisted development (Claude Code, MCP)",
    ],
  },
];

export const education = [
  { degree: "Master's in Data Science and Intelligent Systems", school: "Faculty of Sciences and Techniques, Fez", period: "2023 — 2025" },
  { degree: "Bachelor's in Computer Engineering", school: "Faculty of Sciences and Techniques, Fez", period: "2020 — 2023" },
];

export const certifications = [
  { name: "Machine Learning Specialization", issuer: "DeepLearning.AI & Stanford Online", year: "2025" },
];

export const languages = ["English: fluent", "French: proficient", "Arabic: native"];
