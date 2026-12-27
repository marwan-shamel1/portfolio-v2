// All copy on this site is reused verbatim from Marwan's existing portfolio
// (github.com/marwan-shamel1/my-portofolio, branch main, commit a490fbf).
// Nothing here is invented; edit that repo first, then mirror it here.

export const person = {
  name: 'Marwan Shamel',
  role: 'Software Engineer / Backend Developer',
  location: 'Cairo, Egypt',
  area: 'Mohandessin, Cairo',
  tagline: 'Backend & AI',
  email: 'marwanshamel888@gmail.com',
  emailAlt: 'maroshamel67@gmail.com',
  phone: '+20 115 467 3711',
  phoneHref: 'tel:+201154673711',
  github: 'github.com/marwan-shamel1',
  githubUrl: 'https://github.com/marwan-shamel1',
  linkedin: 'linkedin.com/in/marwan-shamel',
  linkedinUrl: 'https://linkedin.com/in/marwan-shamel',
  cvBackend: '/cv/Marwan_Shamel_CV_Backend.pdf',
  cvAI: '/cv/Marwan_Shamel_CV_AI.pdf',
}

export const lead =
  'I build REST APIs and server-side systems with Node.js and Express, and Python services with FastAPI, Flask and Django — backed by SQL and MongoDB, with two years of machine learning work in computer vision and NLP.'

export const facts = [
  { k: '2025', v: 'CS graduate, Helwan University' },
  { k: '3.19', v: 'GPA, Very Good' },
  { k: '2 yrs', v: 'Machine learning in CV & NLP' },
  { k: 'Done', v: 'Military service completed' },
]

export const about = [
  "I'm a backend developer based in Mohandessin, Cairo. I build REST APIs and server-side systems with Node.js and Express — JWT authentication, email OTP verification, request validation, rate limiting and real-time Socket.IO chat — and I serve Python models through FastAPI, Flask and Django APIs, working alongside the AI side on integration and troubleshooting.",
  "Alongside that I've spent two years on machine learning: computer vision and NLP, diffusion models for virtual try-on and player-movement analysis, and detection models for cheating and fraud cases. I graduated in Computer Science from Helwan University in 2025 with a GPA of 3.19, and my mandatory military service is completed.",
]

export const skillsIntro =
  'What I work with day to day, from the API layer down to the database and the model behind it.'

export const skillGroups = [
  {
    title: 'Backend & APIs',
    icon: 'server',
    items: [
      'Node.js',
      'Express',
      'REST APIs',
      'JWT authentication',
      'Socket.IO',
      'Django',
      'FastAPI',
      'Flask',
      'PHP',
    ],
  },
  {
    title: 'Databases',
    icon: 'database',
    items: ['MongoDB', 'Mongoose', 'PostgreSQL', 'MySQL', 'SQL Server', 'SQLite', 'SQL'],
  },
  {
    title: 'Languages & tools',
    icon: 'terminal',
    items: [
      'Python',
      'JavaScript',
      'TypeScript',
      'Java',
      'C/C++',
      'HTML & CSS',
      'PyQt5 / PySide6',
      'Git & GitHub',
    ],
  },
  {
    title: 'AI & machine learning',
    icon: 'chip',
    items: [
      'Computer vision',
      'NLP',
      'Diffusion models',
      'PyTorch',
      'TensorFlow / Keras',
      'CLIP',
      'Supervised & unsupervised learning',
    ],
  },
]

// Every analyst line must already exist in skillGroups above; anything that is
// not there is dropped rather than invented.
const pickSkills = (names) =>
  names.filter((n) => skillGroups.some((g) => g.items.includes(n)))

// Character classes for the player-select card. Every bio line, specialty and
// project below is reused from the copy above (CV + GitHub). Nothing is invented
// to fill a class: Data Scientist and Data Analyst have no dedicated project in
// this repo yet, so they point at the real experience entries instead.
export const classes = [
  {
    id: 'backend',
    short: 'BACKEND',
    label: 'Backend Developer',
    specialty: 'Node.js · Express · Python services',
    sprite: '/chars/backend.png',
    face: '/chars/backend-head.png',
    eyebrow: 'Backend & APIs',
    role: 'Software Engineer / Backend Developer',
    lead,
    console: 'open to backend and full-stack roles',
    cv: person.cvBackend,
    bio: 'REST APIs in Node.js and Express, Python services in FastAPI, Flask and Django, backed by SQL and MongoDB.',
    projects: [
      'SocialMediaApp',
      'Real-Time Chat App',
      'YouTube Transcript Extractor API',
      'Leave Management System',
      'Modern Store ERP',
    ],
    note: '',
    fromExperience: [],
  },
  {
    id: 'ai',
    short: 'AI',
    label: 'AI Engineer',
    specialty: 'PyTorch · Computer vision · NLP',
    sprite: '/chars/ai.png',
    face: '/chars/ai-head.png',
    eyebrow: 'AI & Computer Vision',
    role: 'AI Engineer / Computer Vision & NLP',
    lead: 'Two years on machine learning: computer vision and NLP, diffusion models for virtual try-on, player-movement analysis, and detection models for cheating and fraud. I build the model and the FastAPI or Flask service that serves it.',
    console: 'open to AI and computer vision roles',
    cv: person.cvAI,
    about: [
      "Based in Mohandessin, Cairo, I've spent two years on machine learning: computer vision and NLP, diffusion models for virtual try-on and player-movement analysis, and detection models for cheating and fraud cases. I build the model and the FastAPI or Flask service that serves it.",
      "At AI Vision I built company projects using diffusion models, including a system that analyses the movement of youth players to determine their playing positions and skills, and worked on cheating and fraud detection. Before that, at Neuronetix, I completed more than 10 tasks across computer vision, natural language processing and machine learning algorithms. I graduated in Computer Science from Helwan University in 2025 with a GPA of 3.19, and my mandatory military service is completed.",
    ],
    experienceLabel: 'WHERE I HAVE USED IT',
    bio: 'Models in PyTorch, served through the FastAPI and Flask services that sit in front of them.',
    projects: [
      'E-PROVA',
      'Arabic Medical RAG',
      'Intelligent Cubic Player',
      'YouTube Transcript Extractor API',
    ],
    note: '',
    fromExperience: ['AI Vision', 'Neuronetix'],
  },
  {
    id: 'data-scientist',
    short: 'DATA SCI',
    label: 'Data Scientist',
    specialty: 'PyTorch · TensorFlow / Keras · CLIP',
    sprite: '/chars/data-scientist.png',
    face: '/chars/data-scientist-head.png',
    eyebrow: 'ML & Modelling',
    role: 'Machine Learning / Data Science',
    lead: 'The modelling side of the work: training and evaluating models in computer vision, NLP and supervised and unsupervised learning, with PyTorch, TensorFlow / Keras and CLIP, from diffusion models for virtual try-on to detection models that flag fraudulent cases.',
    console: 'open to machine learning and data science roles',
    about: [
      "Based in Mohandessin, Cairo, I've spent two years on the modelling side of machine learning: training and evaluating models in computer vision, NLP and supervised and unsupervised learning, with PyTorch, TensorFlow / Keras and CLIP, from diffusion models for virtual try-on to detection models that flag fraudulent cases.",
      "At AI Vision I built company projects using diffusion models, including a system that analyses the movement of youth players to determine their playing positions and skills, and worked on cheating and fraud detection. At Neuronetix I completed more than 10 tasks across computer vision, natural language processing and machine learning algorithms. The models run behind FastAPI, Flask and Django services. I graduated in Computer Science from Helwan University in 2025 with a GPA of 3.19, and my mandatory military service is completed.",
    ],
    cv: person.cvAI,
    bio: 'Training and evaluating models in computer vision, NLP and supervised and unsupervised learning.',
    projects: ['E-PROVA', 'Arabic Medical RAG', 'Intelligent Cubic Player'],
    note: '',
    fromExperience: ['AI Vision', 'Neuronetix'],
  },
  {
    id: 'data-analyst',
    short: 'ANALYST',
    label: 'Data Analyst',
    specialty: 'Python · SQL · Movement & fraud analysis',
    sprite: '/chars/data-analyst.png',
    face: '/chars/data-analyst-head.png',
    eyebrow: 'Data & SQL',
    role: 'Data Analyst / SQL & Python',
    lead: 'The data side: getting the numbers out of SQL and MongoDB, analysing player movement to determine playing positions and skills, and reviewing detection-model output to identify fraudulent cases.',
    console: 'open to data analysis roles',
    cv: person.cvAI,
    bio: 'SQL and MongoDB queries, player-movement analysis, and review of detection-model output for fraud.',
    projects: [],
    windowTitle: 'ANALYTICS',
    intro: 'The data side of my work: querying the store, getting the numbers out of it, and reading what they say.',
    skillGroups: [
      {
        title: 'Query & storage',
        icon: 'database',
        items: pickSkills(['SQL', 'PostgreSQL', 'MySQL', 'SQL Server', 'SQLite', 'MongoDB']),
      },
      {
        title: 'Analysis & models',
        icon: 'chip',
        items: pickSkills([
          'Python',
          'Supervised & unsupervised learning',
          'Computer vision',
          'NLP',
          'CLIP',
          'TensorFlow / Keras',
          'PyTorch',
        ]),
      },
    ],
    about: [
      "Based in Mohandessin, Cairo, I work on the data side: getting the numbers out of SQL and MongoDB, analysing player movement to determine playing positions and skills, and reviewing detection-model output to identify fraudulent cases.",
      "That analysis has run inside the AI projects: at AI Vision I built company projects using diffusion models, including the player-movement system, and worked on cheating and fraud detection; at Neuronetix I completed more than 10 tasks across computer vision, natural language processing and machine learning algorithms. The data sits in SQL and MongoDB and I query it from Python. I graduated in Computer Science from Helwan University in 2025 with a GPA of 3.19, and my mandatory military service is completed.",
    ],
    experienceLabel: 'WHERE I HAVE USED IT',
    note: '',
    fromExperience: ['AI Vision', 'Neuronetix'],
  },
]

export const experience = [
  {
    when: '06/2025 – 10/2025',
    where: 'Dokki, Cairo',
    title: 'AI / Computer Vision Engineer',
    org: 'AI Vision',
    points: [
      'Built company projects using diffusion models, including a system that analyses the movement of youth players to determine their playing positions and skills.',
      'Worked on cheating and fraud detection, applying detection models to identify fraudulent cases.',
    ],
  },
  {
    when: '07/2024 – 06/2026',
    where: 'Cairo',
    title: 'Coordinator and Instructor',
    org: 'almentor',
    points: [
      'Coordinated more than 15 educational programs, managing schedules, resources and team communication.',
    ],
  },
  {
    when: '01/2025 – 06/2026',
    where: 'Cairo',
    title: 'Instructor',
    org: 'iSchool',
    points: [
      'Instructed more than 7 educational programs, delivering structured lessons and hands-on exercises.',
    ],
  },
  {
    when: '08/2024 – 09/2024',
    where: 'Cairo',
    title: 'Machine Learning Trainee',
    org: 'Neuronetix',
    points: [
      'Completed more than 10 tasks across computer vision, natural language processing and machine learning algorithms.',
    ],
  },
  {
    when: '09/2023 – 12/2023',
    where: 'Cairo',
    title: 'Volunteer and Instructor',
    org: 'IEEE',
    points: [
      'Instructed three sessions for students in Python and block-based coding.',
      'Designed and led hands-on coding workshops for different skill levels.',
    ],
  },
]

export const projectsIntro =
  'Systems I designed, built and shipped — each one links to its repository.'

export const projects = [
  {
    title: 'SocialMediaApp',
    tagline: 'Full-stack social network',
    stack: ['Node.js', 'Express 5', 'MySQL', 'Socket.IO', 'React 19'],
    points: [
      'More than 30 REST endpoints across auth, profiles, blogs, follow, likes, comments, notifications, search and direct chat, on a MySQL/MariaDB connection pool.',
      'Six SQL migrations with foreign keys, composite keys and a CHECK constraint that blocks self-follows; a following-based feed that returns isLiked, likesCount and commentsCount.',
      'JWT (HS256) auth, bcrypt hashing at 12 rounds, Helmet, a CORS allow-list and a rate limit of ten auth requests per IP per 15 minutes.',
      '18 automated tests on node:test across four suites, plus a React 19 + Vite client with nine bilingual Arabic/English screens in RTL and LTR.',
    ],
    url: 'https://github.com/marwan-shamel1/SocialMediaApp',
  },
  {
    title: 'E-PROVA',
    tagline: 'Virtual try-on · graduation project',
    stack: ['PyTorch', 'IDM-VTON', 'CLIP', 'Flask'],
    points: [
      'Led a team building a virtual try-on system on diffusion models (IDM-VTON) with PyTorch and CLIP, turning a person photo and a garment photo into a rendered try-on image.',
      'Built the Flask API that serves the model and connects it to the backend and frontend, and fixed the model loading and inference problems that came up during integration.',
      'Graded 96% (high distinction).',
    ],
    url: 'https://github.com/marwan-shamel1/E-PROVA',
  },
  {
    title: 'YouTube Transcript Extractor API',
    tagline: 'Deployed FastAPI service',
    stack: ['Python', 'FastAPI', 'yt-dlp'],
    points: [
      'Built a FastAPI service that returns YouTube transcripts with timestamps and video metadata, with health and authenticated endpoints, a desktop interface and public exposure through ngrok.',
      'Worked around YouTube bot detection with cookie-based authentication, parsed manual and automatic caption formats (JSON3, VTT and TTML), and handled videos with no captions or missing metadata.',
      'Added deployment files for Railway and Vercel and fixed the failures that came up moving the service from local runs to a public URL.',
    ],
    url: 'https://github.com/marwan-shamel1/YouTube-Transcript-Extractor-API',
  },
  {
    title: 'Intelligent Cubic Player',
    tagline: '3D tic-tac-toe AI',
    stack: ['Python', 'tkinter', 'Minimax'],
    points: [
      'Built a playable 4×4×4 3D tic-tac-toe game in Python with a tkinter interface that stacks the cube as four isometric layers, with three difficulty levels and a scoreboard across games.',
      'Implemented the computer player as minimax with alpha-beta pruning over the 76 winning lines of the cube, capping the search by depth and a 0.4–0.7 second deadline so it answers quickly.',
      'Wrote the heuristic evaluation that scores each unblocked line, with immediate-win and block checks ahead of the search.',
    ],
    url: 'https://github.com/marwan-shamel1/AI_PROJ_HE',
  },
  {
    title: 'Leave Management System',
    tagline: 'Offline Django desktop system',
    stack: ['Django', 'Python', 'Offline desktop'],
    points: [
      'Built a Django system that tracks and approves civil staff leave in a military unit: three accounts (worker, HR manager, commander), a full request-to-approval chain, and a printable A4 leave order with the unit header.',
      'Implemented six leave types with automatic balance calculation, forms and validation, instant staff search and Arabic username handling, covered by unit tests.',
      'Packaged it as an offline desktop application for low-spec devices and deployed it across offices from directorate level down to regional offices.',
    ],
    url: 'https://github.com/marwan-shamel1/follwing_workers_vacance',
  },
  {
    title: 'Real-Time Chat App',
    tagline: 'Socket.IO two-user chat',
    stack: ['Node.js', 'Express', 'Socket.IO', 'React', 'Vite'],
    points: [
      'Built a real-time two-user chat with a Socket.IO server on Node.js and Express and a React client built with Vite: shared message history, presence, typing indicators and delivery acknowledgements over socket events.',
      'Validated the user id in the socket handshake, capped message length and in-memory history, and set CORS origins and environment variables so the client and server deploy separately.',
    ],
    url: 'https://github.com/marwan-shamel1/chatApp',
  },
  {
    title: 'Modern Store ERP',
    tagline: 'Offline-first desktop ERP',
    stack: ['Electron', 'React', 'TypeScript', 'Express', 'PostgreSQL', 'Prisma'],
    points: [
      'Built an offline-first ERP for an industrial equipment and spare-parts shop: an Electron desktop shell over a local Express API and a local PostgreSQL database, so a full working day runs with no internet.',
      'Built an immutable movement-based inventory ledger with moving weighted average costing and physical stocktake, plus equipment assembly that posts BOM components to a finished SKU atomically, so nothing is deducted twice.',
      'Keyboard-first Arabic RTL point of sale covering cash, Vodafone Cash, InstaPay and credit sales with partial settlement and linked returns, printing 80mm thermal receipts and maintenance device tags.',
      'A TypeScript monorepo of 44 Prisma models across the backend, the React client, the desktop shell and three shared packages, covered by 39 Vitest and Supertest tests and Playwright end-to-end runs.',
    ],
    url: 'https://github.com/Mohamed-shamel1/modern_store',
  },
  {
    title: 'Arabic Medical RAG',
    tagline: 'Cited drug reference, guardrailed',
    stack: ['Python', 'Qwen2.5-1.5B', 'QLoRA', 'BM25 + dense', 'llama.cpp'],
    points: [
      'Built a retrieval and guardrail layer over 77 drugs and 3,916 passages taken from US FDA labels: it answers in Arabic only from the retrieved text and quotes the passage it used, with its source line.',
      'Fine-tuned Qwen2.5-1.5B-Instruct with QLoRA (rank 16, 18.5M trainable parameters, 87,123 rows); on its own 28-prompt eval the model got the topic right 27 times but failed every dose number and escalated only 4 of 6 emergencies, which is the defect the layer exists to fix.',
      'Raised retrieval on a 150-question Arabic eval to 89% drug recall and 73% drug-and-section recall, with entity linking over 242 Arabic drug aliases, intent routing, and rank fusion of BM25 and dense search.',
      'A dose-number check rejects any number and unit that is not in the retrieved text, a refusal gate took out-of-scope questions from 0 of 12 refused to 20 of 20, and emergency escalation reached 8 of 8 with no false escalations across 142 questions.',
    ],
    url: 'https://github.com/marwan-shamel1/arabic-medical-rag',
  },
]

export const degree = {
  when: '10/2021 – 06/2025',
  where: 'Cairo',
  school: 'Helwan University',
  lines: [
    "Bachelor's degree, Computers and Artificial Intelligence — Computer Science.",
    'GPA 3.19 (Very Good).',
  ],
}

export const certifications = [
  { name: 'Digital Egypt Pioneers Program (DEPI) — AI and Data Science, AWS Machine Learning Engineer', when: '05/2025' },
  { name: 'iSchool, instructor — completed semester two', when: '02/2025' },
  { name: 'Huawei internship, 140 hours', when: '09/2024' },
  { name: 'Egypt FWD, complete web development track', when: '04/2023' },
]

export const languages = [
  { name: 'Arabic', level: 'Native' },
  { name: 'English', level: 'B2' },
]

export const contactIntro =
  'Open to backend and full-stack roles. The fastest way to reach me is email or WhatsApp.'
