/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║              PORTFOLIO CONFIGURATION FILE                    ║
 * ║                                                              ║
 * ║  Fill in your own details below and deploy.                  ║
 * ║  This is the ONLY file you need to edit.                     ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

const config = {

  // ── Identity ──────────────────────────────────────────────────
  name: {
    first: 'Atharva',
    last: 'Katiyar',
    // Initials shown in the nav logo as fallback text (e.g. "A/K")
    initials: ['A', 'K'],
    // Logo for the nav. Options:
    //   - Path to an image/SVG in /public  →  '/logo.svg'  or  '/logo.png'
    //   - A URL to an external image       →  'https://...'
    //   - null  →  falls back to the text initials (A/K)
    logo: '/logo.svg',
  },

  // ── Hero section ──────────────────────────────────────────────
  hero: {
    // Small label above your name
    tagline: 'Fullstack engineer · Backend & DevOps specialist',
    // One-line description below your name
    subtitle: 'Building fullstack products — React frontends, scalable APIs, real-time systems, and production DevOps pipelines.',
    // Text next to the blinking red dot at the bottom-right
    availability: 'Open to internships and collaborations',
  },

  // ── Social links ──────────────────────────────────────────────
  links: {
    github:    'https://github.com/AtharvaKatiyar',
    linkedin:  'https://linkedin.com/in/atharvakatiyar',
    email:     'atharvakatiyar12345@gmail.com',
    phone:     '+91-9984005564',
    // Link to your resume PDF. Set to null to hide the button.
    resumeUrl: 'https://drive.google.com/file/d/1e8lqqvo_T76JAT_tsfAWf8x7MEIH5tXC/view?usp=drive_link',
  },

  // ── About section ─────────────────────────────────────────────
  about: {
    // Up to 3 paragraphs. Use null to skip a paragraph.
    bio: [
      "I'm a Computer Science undergraduate at KIET Group of Institutions building fullstack products end-to-end — React frontends, Node.js backends, GraphQL and REST APIs, and production-grade DevOps pipelines.",
      "My backend work covers scalable API architecture, real-time WebSocket systems, database tooling, and CI/CD automation with Docker and GitHub Actions. Every project ships with a working frontend — I care about the full picture, not just the server.",
      // The {gpa} placeholder is replaced with the highlighted GPA value below
      "Currently based in Ghaziabad, UP. GPA: {gpa} · AWS Certified Cloud Practitioner",
    ],
    gpa: '9.24',
    location: 'Ghaziabad, Uttar Pradesh',

    // 4 stat boxes shown on the right side of the about section.
    // `highlight` wraps the value (or part of it) in the accent color.
    stats: [
      { num: 'Fullstack', highlight: 'stack', label: 'Frontend · Backend · DevOps' },
      { num: '9.24',      highlight: null,    label: 'Current GPA' },
      { num: 'Top 2%',    highlight: '2%',    label: 'HCL GUVI Buildathon' },
      { num: 'AWS ✓',     highlight: '✓',     label: 'Cloud Practitioner cert.' },
    ],

    // Bullet list of focus areas shown below the stats
    focusAreas: [
      'Fullstack Product Development',
      'Backend API Architecture',
      'DevOps & CI/CD Pipelines',
      'Real-time & WebSocket Systems',
      'Database Design & ORM',
    ],
  },

  // ── Tech stack ────────────────────────────────────────────────
  // icon: devicon class — see https://devicon.dev for all available icons
  // category: used for the filter bar (group freely)
  // description: shown in the hover tooltip
  stack: [
    // Languages
    { name: 'TypeScript',     icon: 'devicon-typescript-plain colored',                 category: 'Language',  description: 'Primary language across all frontend and backend code.' },
    { name: 'JavaScript',     icon: 'devicon-javascript-plain colored',                 category: 'Language',  description: 'Used for scripting, tooling, and legacy compatibility.' },
    { name: 'Python',         icon: 'devicon-python-plain colored',                     category: 'Language',  description: 'Data processing, automation scripts, and ML experiments.' },
    { name: 'C++',            icon: 'devicon-cplusplus-plain colored',                  category: 'Language',  description: 'Systems programming and competitive problem solving.' },
    // Frontend
    { name: 'React',          icon: 'devicon-react-original colored',                   category: 'Framework', description: 'Component-based UI with hooks and context architecture.' },
    { name: 'Vite',           icon: 'devicon-vitejs-plain colored',                     category: 'Framework', description: 'Lightning-fast dev server and build tool for modern frontends.' },
    { name: 'Tailwind CSS',   icon: 'devicon-tailwindcss-plain colored',                category: 'Styling',   description: 'Utility-first styling with consistent design tokens.' },
    // Backend
    { name: 'Node.js',        icon: 'devicon-nodejs-plain colored',                     category: 'Runtime',   description: 'Server-side JS runtime powering REST and GraphQL APIs.' },
    { name: 'Express',        icon: 'devicon-express-original colored',                 category: 'Framework', description: 'Minimal HTTP framework for API route handling.' },
    { name: 'GraphQL',        icon: 'devicon-graphql-plain colored',                    category: 'API',       description: 'Typed query layer with subscriptions for real-time data.' },
    { name: 'REST APIs',      icon: null,                                                 category: 'API',       description: 'HTTP REST endpoints with versioning, status codes, and middleware.' },
    { name: 'WebSockets',     icon: null,                                                 category: 'API',       description: 'Full-duplex real-time communication for chat and live data.' },
    // Databases
    { name: 'PostgreSQL',     icon: 'devicon-postgresql-plain colored',                 category: 'Database',  description: 'Primary relational database for all persistent storage.' },
    { name: 'Redis',          icon: 'devicon-redis-plain colored',                      category: 'Database',  description: 'In-memory cache, session store, and pub/sub broker.' },
    { name: 'MongoDB',        icon: 'devicon-mongodb-plain colored',                    category: 'Database',  description: 'Document store for flexible, schema-less data.' },
    { name: 'Prisma',         icon: 'devicon-prisma-original colored',                  category: 'Database',  description: 'Type-safe ORM for PostgreSQL and MongoDB with migrations.' },
    // DevOps & Cloud
    { name: 'Docker',         icon: 'devicon-docker-plain colored',                     category: 'DevOps',    description: 'Containerization for reproducible dev and prod environments.' },
    { name: 'AWS',            icon: 'devicon-amazonwebservices-plain-wordmark colored', category: 'Cloud',     description: 'S3, EC2, Lambda, RDS — primary cloud provider.' },
    { name: 'GitHub Actions', icon: 'devicon-github-original colored',                  category: 'DevOps',    description: 'CI/CD pipelines for testing, building, and deployment.' },
    { name: 'Linux',          icon: 'devicon-linux-plain colored',                      category: 'DevOps',    description: 'Primary development and server operating environment.' },
    { name: 'Git',            icon: 'devicon-git-plain colored',                        category: 'DevOps',    description: 'Version control with conventional commit conventions.' },
    { name: 'Postman',        icon: 'devicon-postman-plain colored',                    category: 'DevOps',    description: 'API testing, documentation, and collection management.' },
  ],

  // ── Projects / Selected work ───────────────────────────────────
  // tags: shown as pills. First 3 appear in the collapsed row, all appear when expanded.
  // frontend: one-line description of the UI layer shown in the expanded panel.
  // liveUrl / githubUrl: links in the expanded panel.
  projects: [
    {
      title: 'Scalable E-Commerce Backend API',
      date: 'May 2026',
      short: 'GraphQL + REST backend with layered architecture, JWT auth, cart workflows, and a React storefront.',
      desc: 'Engineered a production-grade e-commerce backend with authentication, product management, and cart workflows. Developed GraphQL APIs with a fully layered architecture — routes, controllers, services, and data layers cleanly separated. Implemented reusable middleware chains, centralized error handling, JWT authorization with bcrypt, and a React frontend for the storefront UI.',
      tags: ['Node.js', 'Express.js', 'GraphQL', 'WebSockets', 'JWT', 'bcrypt', 'React'],
      frontend: 'React storefront UI',
    //   liveUrl: 'https://github.com/AtharvaKatiyar/ecommerce-api',
      githubUrl: 'https://github.com/AtharvaKatiyar/ecommerce-api',
    },
    {
      title: 'Ushawty — CI/CD Pipeline Platform',
      date: 'April 2026',
      short: 'DevOps platform with Docker orchestration, GitHub Actions CI/CD, blue-green deployments, and a React dashboard.',
      desc: 'Built a DevOps-focused platform using Docker orchestration for frontend and backend services. Automated CI/CD pipelines with GitHub Actions covering test execution, blue-green deployment strategies, and rollback workflows. Ships with a React + Vite dashboard for pipeline visibility, deployment status, and one-click rollbacks. NGINX handles reverse proxying between services.',
      tags: ['React', 'Vite', 'Node.js', 'Express.js', 'Docker', 'GitHub Actions', 'NGINX', 'Jest'],
      frontend: 'React + Vite dashboard',
    //   liveUrl: 'https://vercel.com',
      githubUrl: 'https://github.com/AtharvaKatiyar',
    },
    {
      title: 'Backingham — Database Backup CLI',
      date: 'April 2026',
      short: 'Node.js CLI for backup lifecycle management across MongoDB, MySQL, and PostgreSQL with adapter-based architecture.',
      desc: 'Created a Node.js CLI tool for database backup lifecycle management across MongoDB, MySQL, and PostgreSQL environments. Integrated gzip/tar compression and a registry-based metadata system for backup tracking and recovery management. Structured using adapter-based architecture for scalable multi-database extensibility. Built with Commander.js and Inquirer.js for a clean interactive developer experience.',
      tags: ['Node.js', 'Commander.js', 'Inquirer.js', 'MongoDB', 'PostgreSQL', 'MySQL', 'gzip', 'tar'],
      frontend: 'Interactive CLI (Inquirer.js)',
      liveUrl: 'https://backinghum.vercel.app/',
      githubUrl: 'https://github.com/AtharvaKatiyar/backinghum',
    },
    {
      title: 'Seeker — Linux Memory Monitoring System',
      date: 'April 2026',
      short: 'Real-time Linux memory monitor with spike detection, cooldown-based alert deduplication, and a PyQt6 desktop UI.',
      desc: 'Built a Linux memory monitoring system capable of detecting RAM pressure, spike events, and abnormal memory growth patterns in real time using psutil and Linux System APIs. Designed cooldown-based alert deduplication and grouped process analysis to identify high-impact applications efficiently. Created a lightweight PyQt6 desktop interface with actionable controls for process management and monitoring visualization — multithreaded to keep the UI responsive.',
      tags: ['Python', 'psutil', 'PyQt6', 'Linux System APIs', 'Multithreading'],
      frontend: 'PyQt6 desktop dashboard',
      liveUrl: 'https://seeker-coral-phi.vercel.app/',
      githubUrl: 'https://github.com/AtharvaKatiyar/seeker',
    },
    {
      title: 'Spike — Real-Time Chat Infrastructure',
      date: 'March 2026',
      short: 'WebSocket chat backend with JWT auth, room isolation, Prisma/PostgreSQL persistence, and a terminal-first client.',
      desc: 'Engineered a real-time communication platform with backend services and terminal-based clients supporting live WebSocket messaging. Integrated JWT authentication, room-based communication, and persistent message storage using Prisma ORM with PostgreSQL. Designed a terminal-first workflow with Inquirer.js and Chalk enabling users to authenticate, join chat rooms, and exchange messages directly from the command line.',
      tags: ['Node.js', 'Express.js', 'WebSockets', 'Prisma ORM', 'PostgreSQL', 'JWT', 'bcrypt', 'axios', 'chalk'],
      frontend: 'Terminal CLI client (Inquirer + Chalk)',
    //   liveUrl: 'https://render.com',
      githubUrl: 'https://github.com/AtharvaKatiyar/spike',
    },
    {
      title: 'TodoListAPI — Authenticated REST API',
      date: 'February 2026',
      short: 'User-scoped REST API in TypeScript with JWT auth, middleware validation, Prisma ORM, and public deployment.',
      desc: 'Created a user-scoped todo management REST API with email/password authentication and JWT-based authorization. Designed secure CRUD operations with middleware validation and deployed the API on Render for public access and integration testing. Built entirely in TypeScript with Prisma ORM over PostgreSQL, bcrypt for password hashing, and CORS configured for cross-origin frontend consumption.',
      tags: ['Node.js', 'Express.js', 'TypeScript', 'Prisma ORM', 'PostgreSQL', 'JWT', 'bcrypt', 'CORS'],
      frontend: 'REST API — consumable by any frontend',
    //   liveUrl: 'https://render.com',
      githubUrl: 'https://github.com/AtharvaKatiyar/todoListAPI',
    },
    {
      title: 'ADIEWS — Aadhaar Demographic Intelligence & Early-Warning System',
      date: 'January 2026',
      short: 'Four-layer analytical framework over 2.37M+ records with a React dashboard for migration and child-risk insights.',
      desc: 'Designed a four-layer analytical framework over 2.37M+ demographic records spanning 1,056 districts for migration and child-risk analysis. Created rule-based threshold systems to identify migration hotspots, child documentation risks, and district-level vulnerability indicators using Python, pandas, NumPy, matplotlib, and seaborn. Built an interactive React + Vite dashboard visualizing insights across all 1,056 districts.',
      tags: ['Python', 'pandas', 'NumPy', 'matplotlib', 'seaborn', 'React', 'Vite', 'JavaScript'],
      frontend: 'React + Vite analytics dashboard',
      liveUrl: 'https://adiews.vercel.app/overview',
      githubUrl: 'https://github.com/AtharvaKatiyar/adiews',
    },
  ],

  // ── Experience / Education / Certifications ────────────────────
  // Each entry appears as a timeline row.
  // bullets: array of strings shown under the role.
  experience: [
    {
      company: 'KIET Group of Institutions',
      role: 'B.Tech Computer Science',
      date: '2024 — 2028',
      bullets: [
        'Current GPA: 9.24 · Ghaziabad, Uttar Pradesh',
        'Focus: backend systems, fullstack development, distributed applications, and developer tooling.',
      ],
    },
    {
      company: 'HCL GUVI India AI Impact Buildathon',
      role: 'National Finalist — Team Muskiteer',
      date: 'February 2026',
      bullets: [
        'Selected as a National Finalist, ranking in the top 2% nationally.',
        'Built Honeypot API — a Go-based AI scam engagement platform using rule-based detection, intelligence extraction, and Groq LLM-powered responses.',
      ],
    },
    {
      company: 'AWS Certified Cloud Practitioner',
      role: 'Amazon Web Services',
      date: 'Active',
      bullets: [
        'Certified in AWS core services — S3, EC2, Lambda, RDS, IAM, and cloud architecture fundamentals.',
      ],
    },
    {
      company: 'Database Programming with SQL',
      role: 'Oracle Academy',
      date: 'Active',
      bullets: [
        'Certified in relational database design, SQL querying, joins, transactions, and schema management.',
      ],
    },
  ],

  // ── Contact section ───────────────────────────────────────────
  contact: {
    heading: "Let's build\nsomething.",
    subtext: 'Open to fullstack, backend engineering, and DevOps roles — internships and collaborations welcome.',
  },

  // ── Footer ────────────────────────────────────────────────────
  footer: {
    copy: '© 2026 Atharva Katiyar',
    note: 'Designed and engineered for performance',
  },
}

export default config
