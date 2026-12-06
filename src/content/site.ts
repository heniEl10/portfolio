// Single source of truth for the site's content, in English and French.
// Keep in sync with ~/Documents/resume/HANI_EL_KHALFI_Resume.tex

export type Lang = "en" | "fr";
export const langs: Lang[] = ["en", "fr"];

export type Section = { heading: string; body?: string; points?: string[] };
export type FlowStep = { title: string; detail: string };
export type Metric = { value: string; label: string };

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
  metrics?: Metric[];
  diagram?: "payments";
  flow?: { caption: string; steps: FlowStep[] };
  sections: Section[];
};

/* ------------------------------------------------------------------ */
/* Language-independent facts                                          */
/* ------------------------------------------------------------------ */

export const person = {
  name: "Hani El Khalfi",
  email: "elkhalfihani10@gmail.com",
  github: "https://github.com/heniEl10",
  linkedin: "https://www.linkedin.com/in/elkhalfihani",
  resume: "/resume/Hani_El_Khalfi_Resume.pdf",
  site: "https://hani-el-khalfi.vercel.app",
  photo: "/images/IMG_4054.jpg",
};

const stacks = {
  payments: ["Node.js", "Fastify", "Sequelize", "PostgreSQL", "SQLite", "Docker", "GitHub Actions"],
  agents: ["Vue 3", "Pinia", "PWA", "Leaflet", "Fastify", "PostgreSQL", "Vitest"],
  voice: ["Fastify", "Sequelize", "PostgreSQL", "Vue 3", "Socket.IO", "MinIO", "Docker", "Wav2Vec2"],
  elder: ["Python", "TensorFlow", "MobileNetV2", "OpenCV", "Streamlit"],
  cvjob: ["Django", "spaCy", "React", "Docker"],
  call: ["FastAPI", "Pyannote", "Whisper", "GPT-4", "Angular", "Spring Boot"],
  resource: ["Spring Boot", "Angular", "MySQL"],
  training: ["Angular", "Node.js", "MongoDB", "Chart.js"],
};

/* ------------------------------------------------------------------ */
/* English                                                             */
/* ------------------------------------------------------------------ */

const en = {
  ui: {
    nav: { work: "Work", experience: "Experience", about: "About", resume: "Resume" },
    theme: { toLight: "Switch to light theme", toDark: "Switch to dark theme" },
    switchLang: { label: "FR", aria: "Voir le site en français" },
    hero: { seeWork: "See the work", contact: "Get in touch" },
    home: {
      selectedWork: "Selected work",
      caseStudies: "Case studies",
      moreProjects: "More projects",
      openSource: "Open source",
      moreOnGithub: "More on GitHub",
      bring: "What I bring",
      experience: "Experience",
      fullResume: "Full resume (PDF)",
      contactEyebrow: "Contact",
      contactTitle: "Building something where the money has to add up? Let's talk.",
      motionTitle: "The system in motion",
      motionText: "How traffic flows through the services I build: shops across Morocco, the core API, one service per partner, and a ledger that reconciles everything.",
    },
    caseStudy: { back: "All work", where: "Where", when: "When", stack: "Stack", next: "Next project" },
    about: {
      eyebrow: "About",
      title: "From data science to the plumbing of payments.",
      education: "Education",
      certification: "Certification",
      languages: "Languages",
      download: "Download resume",
    },
    footer: { email: "Email", resume: "Resume" },
    notFound: { title: "This page doesn't reconcile.", back: "Back to the homepage" },
    ride: {
      eyebrow: "An interactive portfolio",
      title: "Ride the route.",
      tagline:
        "I build the app field agents use to visit shops, and the payments that run through them. Hop on the scooter and check in at each shop to discover my work.",
      start: "Start the route",
      skip: "Skip to classic site",
      controlsDesktop: "Move with WASD or the arrow keys, or click where you want to go.",
      controlsTouch: "Use the joystick or tap where you want to go.",
      loading: "Loading the neighborhood…",
      visits: "Visits",
      ledger: "Route ledger",
      ledgerEmpty: "Check in at a shop to write the first entry.",
      checking: "Verifying visit · GPS presence",
      verified: "Visit verified",
      openCase: "Read the full case study",
      close: "Back to the route",
      hint: "Ride onto a glowing spot in front of a shop to check in.",
      school: "School",
      post: "Post office",
      educationTitle: "Education",
      contactTitle: "Send me a message",
      contactText: "Building something where the money has to add up? I'd love to hear about it.",
      achievement: "Achievement unlocked",
      achievements: {
        first: "First check-in",
        replay: "Replay attack blocked",
        tamper: "Tampering caught",
        hello: "Said hello",
        complete: "Route complete",
      },
      completeTitle: "Route complete!",
      completeText: "You visited every shop. Thanks for riding along. Want to talk?",
      completeCta: "Email me",
      noWebgl: "Your browser can't show the 3D experience, so here's the classic site.",
    },
    ledger: {
      label: "Live simulation",
      disclaimer: "Simulated traffic · not real Woliz data",
      core: "Core API",
      partners: ["Bills network", "Telecom A", "Telecom B", "Telecom C", "Bank wallet"],
      cols: ["Time", "Ref", "City", "Type", "Amount", "Status"],
      types: { bill: "BILL", topup: "TOP-UP" },
      status: { pending: "SIGNED", confirmed: "CONFIRMED", failed: "FAILED", reconciled: "RECONCILED" },
      stats: { signed: "signed requests", volume: "MAD processed", reconciled: "reconciled" },
    },
    anatomy: {
      eyebrow: "Interactive",
      title: "Anatomy of a payment",
      intro:
        "This is how every request to my payment services is protected. It runs for real in your browser: the signature below is an actual HMAC-SHA256 computed with the Web Crypto API.",
      steps: ["Merchant request", "Sign (HMAC-SHA256)", "Verify & anti-replay", "Insert-only ledger"],
      request: "Request",
      headers: "Signed headers",
      server: "Server response",
      ledger: "Ledger (insert-only)",
      send: "Send payment",
      replay: "Replay same request",
      tamper: "Tamper amount",
      reset: "Reset",
      emptyServer: "Press “Send payment” to sign and send a request.",
      emptyLedger: "No entries yet.",
      ok: "Signature valid · nonce unused · written to ledger",
      replayed: "Nonce already used · request rejected",
      tampered: "Body changed after signing · signature mismatch",
      note: "Demo secret and simulated server, the same rules as production: signature over timestamp + nonce + body, a nonce registry, no UPDATE on the ledger.",
    },
  },

  profile: {
    role: "Backend Engineer · Payments & Fintech APIs",
    location: "Casablanca, Morocco",
    headline: "I build the APIs that move money, and the systems around them.",
    intro:
      "Backend engineer at Woliz, where I design and run the services behind bill payments and mobile top-ups for neighborhood shops across Morocco, plus the field and back-office tools that keep them running. I care about the boring parts that make payments trustworthy: signed requests, anti-replay, ledgers and reconciliation.",
    availability: "Open to backend, fintech and full-stack roles, in Casablanca or remote.",
    metaTitle: "Hani El Khalfi · Backend Engineer",
    metaDescription:
      "Backend engineer building payment and fintech APIs: bill payments, mobile top-ups, ledgers and reconciliation. Node.js, Fastify, PostgreSQL.",
  },

  aboutBio: [
    "I'm a backend engineer based in Casablanca. I studied computer engineering, then data science, and started my career in machine learning: emotion recognition for an assistive robot, NLP for recruiting, and a speech-recognition training platform for Moroccan Darija.",
    "At Woliz I moved closer to the money. I now build the services behind bill payments and mobile top-ups for neighborhood shops, and lead the app their field agents use every day. The work I enjoy most is making systems trustworthy: clear contracts, signed requests, ledgers that explain every state, and reconciliation that catches what doesn't add up.",
    "I write the spec before the code, ship in small branches, and use AI tools (Claude Code, MCP, Playwright) to move faster without skipping tests.",
  ],

  payments: {
    merchant: { title: "Merchant app", lines: ["shop owner sells a", "bill payment or top-up"] },
    core: {
      title: "Core API · payments",
      lines: ["offer sync · recharges", "status history (insert-only)", "balance reconciliation", "top-up approvals"],
    },
    partners: [
      { name: "Bill-payment network service", detail: "bills · receipts" },
      { name: "Telecom operator A service", detail: "top-ups · offers" },
      { name: "Telecom operator B service", detail: "top-ups · promos" },
      { name: "Telecom operator C service", detail: "top-ups · webhooks" },
      { name: "Banking wallet service", detail: "wallet operations" },
    ],
    caption:
      "One service per partner, each with its own ledger, signed requests (HMAC-SHA256, rotating keys, anti-replay), correlation IDs and daily reconciliation files. The merchant app only ever sees one contract.",
  },

  projects: [
    {
      slug: "payment-gateway",
      title: "Payment & top-up gateway",
      kicker: "Fintech APIs",
      summary:
        "A fleet of partner microservices and a core payments module behind bill payments and mobile top-ups, with signed requests, transaction ledgers and daily reconciliation.",
      org: "Woliz",
      period: "2026 — present",
      stack: stacks.payments,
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
      stack: stacks.agents,
      featured: true,
      flow: {
        caption:
          "From the monthly plan to a verified visit: operations plan and publish, agents work offline in the field, and every visit is checked against GPS and a photo before it counts.",
        steps: [
          { title: "Plan the month", detail: "capacity per agent · backlog of shops" },
          { title: "Assign & publish", detail: "bulk assignment · route slices" },
          { title: "Visit the shop", detail: "offline PWA · onboarding · KYC · tasks" },
          { title: "Verify", detail: "GPS presence · photo proof · one visit rule" },
          { title: "Supervise", detail: "team analytics · daily route map" },
        ],
      },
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
      stack: stacks.voice,
      featured: true,
      flow: {
        caption:
          "Each recording moves through a fixed pipeline with a role per step, so only validated audio ever reaches a training batch.",
        steps: [
          { title: "Record", detail: "in the browser · 16-bit WAV" },
          { title: "Transcribe", detail: "automatic first draft" },
          { title: "Correct", detail: "corrector role" },
          { title: "Validate", detail: "validator role" },
          { title: "Batch", detail: "CSV dataset from validated audio" },
          { title: "Fine-tune", detail: "Wav2Vec2 · live progress over Socket.IO" },
        ],
      },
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
      summary: "A custom dataset of elderly facial expressions and a real-time MobileNetV2 model, deployed on an assistive robot.",
      org: "MAScIR Foundation · UM6P",
      period: "Mar — Jul 2025",
      stack: stacks.elder,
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
      stack: stacks.cvjob,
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
      stack: stacks.call,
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
      stack: stacks.resource,
      featured: false,
      links: [{ label: "Code", href: "https://github.com/heniEl10/ressource-manager-app" }],
      sections: [
        {
          heading: "What I did",
          points: ["Role-based authentication and multi-user management.", "Inventory tracking with reporting and audit logging."],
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
      stack: stacks.training,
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
  ] as Project[],

  experience: [
    {
      role: "Full Stack Developer & AI Engineer",
      org: "Woliz",
      period: "May 2026 — present",
      note: "Payment and top-up APIs, the field agents app, visit planning. Top contributor across the core API, back office and partner services.",
    },
    { role: "AI Engineer, internship", org: "Woliz", period: "Feb — Apr 2026", note: "Darija speech-recognition training platform; started the field agents app." },
    {
      role: "AI Researcher, end-of-study internship",
      org: "MAScIR Foundation · UM6P",
      period: "Mar — Jul 2025",
      note: "Facial emotion recognition for elderly users, deployed on an assistive robot.",
    },
    { role: "Data Innovation Developer, internship", org: "HoussniJob Innovation", period: "Jun — Jul 2024", note: "NLP-based applicant tracking system." },
    { role: "Full-Stack Developer, internship", org: "Prefecture of Meknes", period: "Apr — Jun 2023", note: "Training management application for the HR division." },
  ],

  capabilities: [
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
      items: ["Offline-first PWAs", "Vue 3 · Pinia · React · Next.js", "Maps & geolocation (Leaflet)", "Specs written with operations", "Vitest · Playwright"],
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
  ],

  education: [
    { degree: "Master's in Data Science and Intelligent Systems", school: "Faculty of Sciences and Techniques, Fez", period: "2023 — 2025" },
    { degree: "Bachelor's in Computer Engineering", school: "Faculty of Sciences and Techniques, Fez", period: "2020 — 2023" },
  ],
  certifications: [{ name: "Machine Learning Specialization", issuer: "DeepLearning.AI & Stanford Online", year: "2025" }],
  languages: ["English: fluent", "French: proficient", "Arabic: native"],
};

export type Content = typeof en;

/* ------------------------------------------------------------------ */
/* Français                                                            */
/* ------------------------------------------------------------------ */

const fr: Content = {
  ui: {
    nav: { work: "Projets", experience: "Parcours", about: "À propos", resume: "CV" },
    theme: { toLight: "Passer au thème clair", toDark: "Passer au thème sombre" },
    switchLang: { label: "EN", aria: "View the site in English" },
    hero: { seeWork: "Voir les projets", contact: "Me contacter" },
    home: {
      selectedWork: "Projets choisis",
      caseStudies: "Études de cas",
      moreProjects: "Autres projets",
      openSource: "Open source",
      moreOnGithub: "Plus sur GitHub",
      bring: "Ce que j'apporte",
      experience: "Parcours",
      fullResume: "CV complet (PDF, en anglais)",
      contactEyebrow: "Contact",
      contactTitle: "Vous construisez un produit où les comptes doivent tomber juste ? Parlons-en.",
      motionTitle: "Le système en mouvement",
      motionText: "Le trajet du trafic dans les services que je construis : des commerces partout au Maroc, l'API centrale, un service par partenaire, et un registre qui rapproche tout.",
    },
    caseStudy: { back: "Tous les projets", where: "Où", when: "Quand", stack: "Technologies", next: "Projet suivant" },
    about: {
      eyebrow: "À propos",
      title: "De la data science à la tuyauterie des paiements.",
      education: "Formation",
      certification: "Certification",
      languages: "Langues",
      download: "Télécharger le CV",
    },
    footer: { email: "E-mail", resume: "CV" },
    notFound: { title: "Cette page ne tombe pas juste.", back: "Retour à l'accueil" },
    ride: {
      eyebrow: "Un portfolio interactif",
      title: "Faites la tournée.",
      tagline:
        "Je construis l'application des agents terrain qui visitent les commerces, et les paiements qui y circulent. Montez sur le scooter et faites check-in dans chaque commerce pour découvrir mon travail.",
      start: "Commencer la tournée",
      skip: "Passer au site classique",
      controlsDesktop: "Déplacez-vous avec ZQSD/WASD ou les flèches, ou cliquez là où vous voulez aller.",
      controlsTouch: "Utilisez le joystick ou touchez l'endroit où aller.",
      loading: "Chargement du quartier…",
      visits: "Visites",
      ledger: "Registre de tournée",
      ledgerEmpty: "Faites check-in dans un commerce pour écrire la première ligne.",
      checking: "Vérification de la visite · présence GPS",
      verified: "Visite vérifiée",
      openCase: "Lire l'étude de cas complète",
      close: "Retour à la tournée",
      hint: "Garez-vous sur un repère lumineux devant un commerce pour faire check-in.",
      school: "École",
      post: "Poste",
      educationTitle: "Formation",
      contactTitle: "Envoyez-moi un message",
      contactText: "Vous construisez un produit où les comptes doivent tomber juste ? Parlons-en.",
      achievement: "Succès débloqué",
      achievements: {
        first: "Premier check-in",
        replay: "Attaque par rejeu bloquée",
        tamper: "Falsification détectée",
        hello: "Bonjour envoyé",
        complete: "Tournée terminée",
      },
      completeTitle: "Tournée terminée !",
      completeText: "Vous avez visité tous les commerces. Merci pour la balade. On en parle ?",
      completeCta: "M'écrire",
      noWebgl: "Votre navigateur ne peut pas afficher l'expérience 3D : voici le site classique.",
    },
    ledger: {
      label: "Simulation en direct",
      disclaimer: "Trafic simulé · pas de vraies données Woliz",
      core: "API centrale",
      partners: ["Réseau factures", "Télécom A", "Télécom B", "Télécom C", "Portefeuille"],
      cols: ["Heure", "Réf.", "Ville", "Type", "Montant", "Statut"],
      types: { bill: "FACTURE", topup: "RECHARGE" },
      status: { pending: "SIGNÉE", confirmed: "CONFIRMÉE", failed: "ÉCHEC", reconciled: "RAPPROCHÉE" },
      stats: { signed: "requêtes signées", volume: "MAD traités", reconciled: "rapprochées" },
    },
    anatomy: {
      eyebrow: "Interactif",
      title: "Anatomie d'un paiement",
      intro:
        "Voici comment chaque requête vers mes services de paiement est protégée. Tout s'exécute vraiment dans votre navigateur : la signature ci-dessous est un vrai HMAC-SHA256 calculé avec l'API Web Crypto.",
      steps: ["Requête marchand", "Signature (HMAC-SHA256)", "Vérification & anti-rejeu", "Registre en insertion seule"],
      request: "Requête",
      headers: "En-têtes signés",
      server: "Réponse du serveur",
      ledger: "Registre (insertion seule)",
      send: "Envoyer le paiement",
      replay: "Rejouer la même requête",
      tamper: "Modifier le montant",
      reset: "Réinitialiser",
      emptyServer: "Cliquez sur « Envoyer le paiement » pour signer et envoyer une requête.",
      emptyLedger: "Aucune écriture pour l'instant.",
      ok: "Signature valide · nonce inédit · écrit au registre",
      replayed: "Nonce déjà utilisé · requête rejetée",
      tampered: "Corps modifié après signature · signature invalide",
      note: "Secret de démonstration et serveur simulé, mêmes règles qu'en production : signature sur horodatage + nonce + corps, registre des nonces, aucun UPDATE sur le registre.",
    },
  },

  profile: {
    role: "Ingénieur backend · Paiements & API fintech",
    location: "Casablanca, Maroc",
    headline: "Je construis les API qui font circuler l'argent, et les systèmes autour.",
    intro:
      "Ingénieur backend chez Woliz : je conçois et fais tourner les services de paiement de factures et de recharges mobiles pour les commerces de proximité partout au Maroc, ainsi que les outils terrain et back-office qui les font vivre. Je soigne les détails qui rendent un paiement fiable : requêtes signées, anti-rejeu, registres de transactions et rapprochement.",
    availability: "Ouvert aux postes backend, fintech et full-stack, à Casablanca ou en télétravail.",
    metaTitle: "Hani El Khalfi · Ingénieur backend",
    metaDescription:
      "Ingénieur backend, API de paiement et fintech : paiement de factures, recharges mobiles, registres de transactions et rapprochement. Node.js, Fastify, PostgreSQL.",
  },

  aboutBio: [
    "Je suis ingénieur backend à Casablanca. J'ai étudié le génie informatique, puis la data science, et j'ai commencé par le machine learning : reconnaissance d'émotions pour un robot d'assistance, NLP pour le recrutement, et une plateforme d'entraînement de reconnaissance vocale pour la darija.",
    "Chez Woliz, je me suis rapproché de l'argent. Je construis aujourd'hui les services de paiement de factures et de recharges mobiles pour les commerces de proximité, et je dirige le développement de l'application que leurs agents terrain utilisent chaque jour. Ce que je préfère : rendre les systèmes dignes de confiance, avec des contrats clairs, des requêtes signées, des registres qui expliquent chaque état et un rapprochement qui repère ce qui ne tombe pas juste.",
    "J'écris la spécification avant le code, je livre par petites branches, et j'utilise des outils d'IA (Claude Code, MCP, Playwright) pour aller plus vite sans sauter les tests.",
  ],

  payments: {
    merchant: { title: "App marchand", lines: ["le commerçant vend un", "paiement de facture ou une recharge"] },
    core: {
      title: "API centrale · paiements",
      lines: ["synchro des offres · recharges", "historique des statuts (insertion seule)", "rapprochement des soldes", "validation des recharges"],
    },
    partners: [
      { name: "Service réseau de paiement de factures", detail: "factures · reçus" },
      { name: "Service opérateur télécom A", detail: "recharges · offres" },
      { name: "Service opérateur télécom B", detail: "recharges · promos" },
      { name: "Service opérateur télécom C", detail: "recharges · webhooks" },
      { name: "Service portefeuille bancaire", detail: "opérations de portefeuille" },
    ],
    caption:
      "Un service par partenaire, chacun avec son registre, des requêtes signées (HMAC-SHA256, clés tournantes, anti-rejeu), des identifiants de corrélation et des fichiers de rapprochement quotidiens. L'app marchand ne voit qu'un seul contrat.",
  },

  projects: [
    {
      slug: "payment-gateway",
      title: "Passerelle de paiements et recharges",
      kicker: "API fintech",
      summary:
        "Une flotte de microservices partenaires et un module de paiement central pour le paiement de factures et les recharges mobiles, avec requêtes signées, registres de transactions et rapprochement quotidien.",
      org: "Woliz",
      period: "2026 — aujourd'hui",
      stack: stacks.payments,
      featured: true,
      diagram: "payments",
      sections: [
        {
          heading: "Contexte",
          body:
            "Woliz permet aux commerces de proximité de vendre des services comme le paiement de factures et les recharges mobiles prépayées. Chaque fournisseur (un réseau de paiement de factures, trois opérateurs télécom, un portefeuille bancaire) expose un protocole différent, avec sa propre authentification, ses codes d'erreur et ses fichiers de règlement. L'app marchand avait besoin d'un contrat unique et stable au-dessus de tous.",
        },
        {
          heading: "Ce que j'ai construit",
          points: [
            "J'ai rédigé le standard que suivent les API partenaires : un partenaire = une API, la même arborescence, des routes versionnées /api/v1, des codes d'erreur stables et un modèle de sécurité commun.",
            "J'ai construit les services de paiement de factures et de recharges pour trois opérateurs télécom, et contribué à une API de portefeuille bancaire.",
            "Je les ai intégrés à l'API centrale : synchronisation des offres et du catalogue, recharges, paiement de factures et reçus, rafraîchissement des statuts de transaction.",
            "J'ai ajouté un historique des statuts en insertion seule : chaque changement d'état est conservé et auditable, et les consultations de factures sont séparées des vrais paiements.",
            "J'ai construit le rapprochement du solde réel et du solde théorique après chaque recharge, et un circuit de validation où la finance crédite ou refuse les demandes de recharge du centre d'appels.",
          ],
        },
        {
          heading: "Points techniques",
          points: [
            "Signature HMAC-SHA256 des requêtes avec un registre dynamique de clients : les clés tournent sans interruption de service.",
            "Nonces anti-rejeu et identifiants de corrélation (X-Request-Id) suivis de bout en bout.",
            "Délais d'expiration par opération, masquage et rétention des logs, contrôles de santé approfondis.",
            "Un registre par service comme source de vérité du statut des paiements, et des fichiers de rapprochement quotidiens pour le règlement.",
            "Des tests de fumée hors ligne qui tournent sans accès aux fournisseurs, une CI à chaque push et un déploiement en conteneurs Docker.",
          ],
        },
      ],
    },
    {
      slug: "field-agents-app",
      title: "Application des agents terrain",
      kicker: "Produit hors ligne",
      summary:
        "L'application qu'utilisent chaque jour les commerciaux terrain et leurs superviseurs : onboarding des commerces et KYC, visites vérifiées par GPS avec photo, planification des tournées et suivi d'équipe. J'en suis le développeur principal.",
      org: "Woliz",
      period: "2026 — aujourd'hui",
      stack: stacks.agents,
      featured: true,
      flow: {
        caption:
          "Du plan du mois à la visite vérifiée : les opérations planifient et publient, les agents travaillent hors ligne sur le terrain, et chaque visite est contrôlée par GPS et par photo avant d'être comptée.",
        steps: [
          { title: "Planifier le mois", detail: "capacité par agent · commerces à visiter" },
          { title: "Affecter et publier", detail: "affectation en masse · tranches de route" },
          { title: "Visiter le commerce", detail: "PWA hors ligne · onboarding · KYC · tâches" },
          { title: "Vérifier", detail: "présence GPS · preuve photo · règle de visite unique" },
          { title: "Superviser", detail: "suivi d'équipe · carte du parcours du jour" },
        ],
      },
      sections: [
        {
          heading: "Contexte",
          body:
            "Les commerciaux de Woliz visitent des centaines de commerces par mois, souvent avec une connexion faible. Les superviseurs doivent savoir qui a visité quel commerce, quand et avec quel résultat, et les opérations doivent planifier les tournées et la capacité un mois à l'avance.",
        },
        {
          heading: "Ce que j'ai construit",
          points: [
            "Une PWA mobile avec deux rôles, agent et superviseur, conçue pour continuer à fonctionner hors ligne.",
            "L'onboarding des commerces avec capture KYC, et des corrections possibles par tout agent de la zone du commerce.",
            "Des visites vérifiées par GPS : une règle de visite unique calculée par agent, commerce et jour, un statut en direct et une preuve photo pour chaque motif de passage.",
            "Les écrans superviseur : activité de l'équipe, analyse des visites, parcours du jour de chaque agent sur une carte et commerces à proximité.",
            "Le système de planification des visites de bout en bout : capacité journalière par agent, affectation en masse, tranches de route mensuelles, validation et publication.",
          ],
        },
        {
          heading: "Ma façon de travailler",
          points: [
            "Rédiger la spécification fonctionnelle et le contrat d'API avec les opérations avant de coder.",
            "Une branche par fonctionnalité, testée avec Vitest, fusionnée sur dev puis déployée.",
            "Des guides de formation illustrés générés avec Playwright, pour que les agents et le back-office apprennent chaque processus en autonomie.",
          ],
        },
      ],
    },
    {
      slug: "voice-ai-training",
      title: "Plateforme d'entraînement de reconnaissance vocale en darija",
      kicker: "IA appliquée",
      summary:
        "Une plateforme complète pour collecter, corriger et valider des enregistrements en darija, puis affiner un modèle de reconnaissance vocale avec un suivi en direct.",
      org: "Woliz · stage",
      period: "Févr. — avr. 2026",
      stack: stacks.voice,
      featured: true,
      flow: {
        caption:
          "Chaque enregistrement suit un pipeline fixe, avec un rôle par étape : seuls les audios validés arrivent dans un lot d'entraînement.",
        steps: [
          { title: "Enregistrer", detail: "dans le navigateur · WAV 16 bits" },
          { title: "Transcrire", detail: "premier jet automatique" },
          { title: "Corriger", detail: "rôle correcteur" },
          { title: "Valider", detail: "rôle validateur" },
          { title: "Constituer un lot", detail: "jeu de données CSV des audios validés" },
          { title: "Affiner le modèle", detail: "Wav2Vec2 · progression en direct via Socket.IO" },
        ],
      },
      sections: [
        {
          heading: "Contexte",
          body:
            "Les modèles de reconnaissance vocale du marché comprennent mal la darija. Pour en entraîner un qui la comprenne, Woliz avait besoin d'un flux régulier d'enregistrements propres et validés, et d'une façon reproductible d'affiner le modèle dessus.",
        },
        {
          heading: "Ce que j'ai construit",
          points: [
            "Un pipeline linéaire : enregistrement dans le navigateur (WAV 16 bits), transcription automatique, correction, validation, lots CSV, puis entraînement.",
            "Un rôle par étape (enregistreur, correcteur, validateur, entraîneur, admin) avec authentification JWT.",
            "L'affinage de Wav2Vec2 lancé depuis l'interface, chaque étape d'entraînement diffusée en direct via Socket.IO.",
            "Un sélecteur de modèle de transcription, le stockage des audios et jeux de données sur MinIO, et des tâches de nettoyage planifiées.",
            "Un déploiement Docker Compose derrière Nginx.",
          ],
        },
      ],
    },
    {
      slug: "elderreact",
      title: "ElderReact : reconnaissance des émotions faciales",
      kicker: "Recherche en vision par ordinateur",
      summary: "Un jeu de données d'expressions faciales de personnes âgées et un modèle MobileNetV2 temps réel, déployé sur un robot d'assistance.",
      org: "Fondation MAScIR · UM6P",
      period: "Mars — juil. 2025",
      stack: stacks.elder,
      featured: false,
      links: [{ label: "Code", href: "https://github.com/heniEl10/elderly-emotion-recognition-app" }],
      sections: [
        {
          heading: "Ce que j'ai fait",
          points: [
            "Construit le jeu de données ElderReact : collecte, nettoyage et annotation d'expressions faciales de personnes âgées.",
            "Affiné MobileNetV2 par transfer learning pour une reconnaissance en temps réel (moins de 200 ms par image).",
            "Déployé la solution sur une plateforme robotique d'assistance, avec plus de 67 % de précision sur un nouveau jeu de données.",
          ],
        },
      ],
    },
    {
      slug: "cvjob",
      title: "CVJob : logiciel de suivi des candidatures",
      kicker: "Produit NLP",
      summary: "Un ATS qui analyse les CV par NLP et a réduit de 50 % le temps de présélection.",
      org: "HoussniJob Innovation",
      period: "Juin — juil. 2024",
      stack: stacks.cvjob,
      featured: false,
      links: [
        { label: "Frontend", href: "https://github.com/heniEl10/cvjob-frontend" },
        { label: "Backend", href: "https://github.com/heniEl10/cvjob-backend" },
      ],
      sections: [
        {
          heading: "Ce que j'ai fait",
          points: [
            "Analyse des CV avec spaCy : extraction des compétences, de l'expérience et des coordonnées.",
            "Conteneurisation du pipeline d'inférence avec Docker.",
            "Conception de l'interface React utilisée chaque jour par plus de 20 recruteurs.",
          ],
        },
      ],
    },
    {
      slug: "call-evaluation",
      title: "Évaluation automatique des appels",
      kicker: "Pipeline voix + LLM",
      summary: "Diarisation, transcription et notation par LLM des appels du support : la revue qualité passe de 3 heures à 20 minutes.",
      org: "Projet personnel",
      period: "2025",
      stack: stacks.call,
      featured: false,
      sections: [
        {
          heading: "Ce que j'ai fait",
          points: [
            "Diarisation des locuteurs avec Pyannote et transcription avec Whisper.",
            "Évaluation de chaque appel par un LLM selon une grille qualité.",
            "Un tableau de bord web pour les superviseurs, avec le pipeline orchestré derrière un service FastAPI.",
          ],
        },
      ],
    },
    {
      slug: "resource-management",
      title: "Système de gestion des ressources",
      kicker: "Application d'entreprise",
      summary: "Gestion des ressources et des stocks par rôles, pour plus de 50 utilisateurs.",
      org: "Projet personnel",
      period: "2025",
      stack: stacks.resource,
      featured: false,
      links: [{ label: "Code", href: "https://github.com/heniEl10/ressource-manager-app" }],
      sections: [
        {
          heading: "Ce que j'ai fait",
          points: ["Authentification par rôles et gestion multi-utilisateurs.", "Suivi des stocks avec rapports et journal d'audit."],
        },
      ],
    },
    {
      slug: "training-management",
      title: "Application de gestion des formations",
      kicker: "Secteur public",
      summary: "Suivi de la formation de plus de 200 agents, avec 60 % de charge administrative en moins.",
      org: "Préfecture de Meknès",
      period: "Avr. — juin 2023",
      stack: stacks.training,
      featured: false,
      sections: [
        {
          heading: "Ce que j'ai fait",
          points: [
            "Développé une application Angular/Node.js pour planifier et suivre les formations des agents entre les services.",
            "Des tableaux de bord Chart.js pour la division des ressources humaines.",
          ],
        },
      ],
    },
  ],

  experience: [
    {
      role: "Développeur Full Stack & Ingénieur IA",
      org: "Woliz",
      period: "Mai 2026 — aujourd'hui",
      note: "API de paiement et de recharge, application des agents terrain, planification des visites. Principal contributeur sur l'API centrale, le back-office et les services partenaires.",
    },
    {
      role: "Ingénieur IA, stage",
      org: "Woliz",
      period: "Févr. — avr. 2026",
      note: "Plateforme d'entraînement de reconnaissance vocale en darija ; lancement de l'application des agents terrain.",
    },
    {
      role: "Chercheur en IA, stage de fin d'études",
      org: "Fondation MAScIR · UM6P",
      period: "Mars — juil. 2025",
      note: "Reconnaissance des émotions faciales des personnes âgées, déployée sur un robot d'assistance.",
    },
    { role: "Développeur innovation data, stage", org: "HoussniJob Innovation", period: "Juin — juil. 2024", note: "Logiciel de suivi des candidatures basé sur le NLP." },
    { role: "Développeur full-stack, stage", org: "Préfecture de Meknès", period: "Avr. — juin 2023", note: "Application de gestion des formations pour la division RH." },
  ],

  capabilities: [
    {
      title: "Paiements & API",
      items: [
        "Conception d'API REST et de contrats",
        "Signature HMAC, rotation des clés, anti-rejeu",
        "Registres, historique des statuts, rapprochement",
        "Intégrations partenaires",
        "Node.js · Fastify · Sequelize · PostgreSQL",
      ],
    },
    {
      title: "Ingénierie produit",
      items: ["PWA hors ligne", "Vue 3 · Pinia · React · Next.js", "Cartes et géolocalisation (Leaflet)", "Spécifications rédigées avec les opérations", "Vitest · Playwright"],
    },
    {
      title: "IA appliquée",
      items: [
        "Reconnaissance vocale (Wav2Vec2, Whisper)",
        "Vision par ordinateur (TensorFlow, OpenCV)",
        "NLP (spaCy), pipelines LLM",
        "Python · PyTorch · scikit-learn",
        "Développement assisté par IA (Claude Code, MCP)",
      ],
    },
  ],

  education: [
    { degree: "Master en science des données et systèmes intelligents", school: "Faculté des sciences et techniques, Fès", period: "2023 — 2025" },
    { degree: "Licence en génie informatique", school: "Faculté des sciences et techniques, Fès", period: "2020 — 2023" },
  ],
  certifications: [{ name: "Machine Learning Specialization", issuer: "DeepLearning.AI & Stanford Online", year: "2025" }],
  languages: ["Anglais : courant", "Français : très bon niveau", "Arabe : langue maternelle"],
};

const content: Record<Lang, Content> = { en, fr };

export function getContent(lang: Lang): Content {
  return content[lang];
}

/** Path for a page in a given language: English at "/", French under "/fr". */
export function localePath(lang: Lang, path = "/"): string {
  if (lang === "en") return path;
  return path === "/" ? "/fr" : `/fr${path}`;
}

export function langFromPath(pathname: string): Lang {
  return pathname === "/fr" || pathname.startsWith("/fr/") ? "fr" : "en";
}
