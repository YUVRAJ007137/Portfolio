export const profile = {
  name: "Yuvraj Chaudhari",
  shortName: "YC",
  role: "Full-Stack & AI Engineer",
  email: "yuvrajsc42@gmail.com",
  location: "Chalisgaon / Mumbai, India",
  availability: "Open to AI & Full-Stack Internships",
  githubUsername: "YUVRAJ007137",
  xHandle: "YSC_137",
};

export const projects = [
  {
    id: 1,
    slug: "violence-detection-system",
    name: "Violence Detection System",
    shortTag: "Real-Time CV",
    metric: "<100ms inference",
    category: "AI / ML",
    surface: "light", // Sheryians alternating card surfaces: light -> accent -> dark
    description:
      "Real-time AI threat detection web app processing live camera streams to flag dangerous objects and high-risk motion in under 100ms.",
    problem:
      "Manual CCTV monitoring fails during critical seconds when security teams must inspect multiple live camera streams simultaneously.",
    architecture:
      "Frame sampling pipeline paired with OpenCV inference, React live alert dashboard, and Firebase real-time event logging.",
    highlights: [
      "Sub-100ms frame processing loop with bounding-box overlay feedback",
      "Real-time incident alerting synced to Firebase for multi-viewer dashboards",
      "Built and deployed end-to-end in 3 weeks with TypeScript and React",
    ],
    stack: ["TypeScript", "React", "OpenCV", "Firebase"],
    builtIn: "3 weeks",
    liveUrl: "https://violence-detector.vercel.app/",
    githubUrl: "https://github.com/YUVRAJ007137/Violence-Detection-system-public-repo",
    pin: true,
    mockupType: "cv",
  },
  {
    id: 2,
    slug: "talkdrop",
    name: "TalkDrop",
    shortTag: "Encrypted Chat",
    metric: "E2EE Messaging",
    category: "Full-Stack",
    surface: "accent",
    description:
      "Secure Made-in-India messaging and file-sharing web app inspired by WhatsApp, featuring real-time rooms and end-to-end encrypted file transfers.",
    problem:
      "Teams and everyday users need fast browser-based messaging and file drops without sacrificing privacy or dealing with bloated desktop installs.",
    architecture:
      "React + Vite client with Supabase Realtime channels, client-side encryption for shared payloads, and responsive mobile-first chat UI.",
    highlights: [
      "Instant presence, typing states, and live file drop previews",
      "Client-side encrypted payload flow prior to storage upload",
      "Built over 8 weeks with TypeScript, Supabase, and Tailwind CSS",
    ],
    stack: ["TypeScript", "React", "Vite", "Supabase", "Tailwind"],
    builtIn: "8 weeks",
    liveUrl: "https://talk-drop.vercel.app/",
    githubUrl: "https://github.com/YUVRAJ007137/TalkDrop",
    pin: true,
    mockupType: "chat",
  },
  {
    id: 3,
    slug: "grievance-os",
    name: "GrievanceOS",
    shortTag: "AI Triage OS",
    metric: "Gemini Powered",
    category: "AI / ML",
    surface: "dark",
    description:
      "AI-powered grievance management operating system that categorizes incoming complaints, prioritizes urgency, and tracks resolution workflows end-to-end.",
    problem:
      "Institutional and civic complaint portals bury urgent issues inside unstructured text queues with slow manual triage.",
    architecture:
      "Next.js App Router frontend backed by Supabase Postgres and Gemini API structured classification for automated routing and SLA visibility.",
    highlights: [
      "Automated complaint classification & priority tagging via Gemini API",
      "Status lifecycle tracking from intake to verified resolution",
      "12-week flagship full-stack build using Next.js and Supabase",
    ],
    stack: ["TypeScript", "Next.js", "Supabase", "Gemini API", "Tailwind"],
    builtIn: "12 weeks",
    liveUrl: "https://grievance-os.vercel.app/",
    githubUrl: "https://github.com/YUVRAJ007137/GrievanceOS",
    pin: true,
    mockupType: "triage",
  },
  {
    id: 4,
    slug: "vote-smart-ai",
    name: "Vote Smart AI",
    shortTag: "Decision ML",
    metric: "AI Ballot Assist",
    category: "AI / ML",
    description:
      "AI-assisted voting and civic decision-support platform helping citizens compare candidates and manifestos with ML-powered summaries.",
    problem:
      "Voters struggle to parse long policy documents and compare candidate track records objectively before elections.",
    architecture:
      "React + Vite interactive comparison workspace paired with structured ML summarization pipelines.",
    highlights: [
      "Side-by-side policy comparison and digestible issue summaries",
      "Responsive React + Tailwind interface built in 3 weeks",
    ],
    stack: ["JavaScript", "React", "AI/ML", "Tailwind", "Vite"],
    builtIn: "3 weeks",
    liveUrl: "https://vote-smart-ai-xi.vercel.app/",
    githubUrl: "https://github.com/YUVRAJ007137/Vote-smart-ai",
    pin: false,
  },
  {
    id: 5,
    slug: "restaurant-menu-saas",
    name: "Restaurant Menu SaaS",
    shortTag: "Multi-Tenant SaaS",
    metric: "Live QR Menus",
    category: "Full-Stack",
    description:
      "Multi-restaurant digital menu SaaS enabling owners to create, organize, and publish live-updating menus backed by PostgreSQL.",
    problem:
      "Small and mid-sized restaurants pay steep fees or reprint paper menus whenever prices or daily specials change.",
    architecture:
      "Next.js + TypeScript SaaS dashboard connected to PostgreSQL for instant category management and tenant-scoped public menus.",
    highlights: [
      "Multi-tenant menu builder with real-time item and pricing updates",
      "Deployed on Vercel with Next.js and PostgreSQL in 4 weeks",
    ],
    stack: ["TypeScript", "Next.js", "PostgreSQL", "Tailwind", "Vercel"],
    builtIn: "4 weeks",
    liveUrl: "https://restaurant-menu-saa-s.vercel.app/",
    githubUrl: "https://github.com/YUVRAJ007137/Restaurant-menu-SaaS",
    pin: false,
  },
  {
    id: 6,
    slug: "text-to-image-generator",
    name: "Text-to-Image Generator",
    shortTag: "Local Diffusion",
    metric: "Zero API Limits",
    category: "AI / ML",
    description:
      "Local Stable Diffusion v1 image generation app with custom Flask + Gradio controls so creators can iterate offline with zero API fees.",
    problem:
      "Cloud image generators restrict prompt experimentation with per-credit pricing and rate limits.",
    architecture:
      "Python + Flask backend driving Stable Diffusion v1 weights and a clean Gradio parameter UI.",
    highlights: [
      "Runs completely offline with configurable steps, guidance, and seeds",
      "Rapidly prototyped and packaged in 2 weeks",
    ],
    stack: ["Python", "Flask", "Gradio", "Stable Diffusion"],
    builtIn: "2 weeks",
    githubUrl: "https://github.com/YUVRAJ007137/text-to-image-generator",
    pin: false,
  },
  {
    id: 7,
    slug: "tech-desk-landing-page",
    name: "Tech Desk Landing Page",
    shortTag: "Agency Web",
    metric: "5-Day Ship",
    category: "Full-Stack",
    description:
      "Production agency website for Tech Desk Studio crafted with responsive motion choreography, conversion-first sections, and fast load times.",
    problem:
      "A boutique software studio needed a sharp digital storefront that communicated speed and modern engineering craft.",
    architecture:
      "React + TypeScript single-page experience styled with Tailwind CSS and custom section transitions.",
    highlights: [
      "Delivered from concept to live production domain in 5 days",
      "Clean component architecture tuned for mobile and desktop conversion",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS"],
    builtIn: "5 days",
    liveUrl: "https://techdesk.studio",
    githubUrl: "https://github.com/YUVRAJ007137/Tech_Desk_Landing_page",
    pin: false,
  },
  {
    id: 8,
    slug: "driving-school-management",
    name: "Driving School Management App",
    shortTag: "Operations ERP",
    metric: "End-to-End Ops",
    category: "Systems",
    description:
      "Full-stack operations portal for driving schools handling student enrollment, instructor slot scheduling, and fee payment tracking.",
    problem:
      "Local driving academies relied on paper registers to coordinate instructor availability and track installment payments.",
    architecture:
      "Server-rendered PHP application backed by relational MySQL schemas and Bootstrap administrative views.",
    highlights: [
      "Unified student records, lesson schedules, and payment ledgers",
      "Built in 4 weeks with PHP, MySQL, JavaScript, and Bootstrap",
    ],
    stack: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    builtIn: "4 weeks",
    githubUrl: "https://github.com/YUVRAJ007137/Driving-School-PHP-project",
    pin: false,
  },
];

export const experiences = [
  {
    year: "Jul 2024 — Nov 2024",
    company: "E-Cell, IIT Bombay",
    role: "Campus Ambassador (Internship)",
    location: "Remote · Mumbai, India",
    summary:
      "Represented E-Cell IIT Bombay on campus, driving entrepreneurship outreach, student participation, and strategic event campaigns.",
    tags: ["Leadership", "Communication", "Marketing Strategy"],
  },
  {
    year: "May 2024 — Sep 2024",
    company: "Mountreach Solution Pvt. Ltd.",
    role: "Android Developer (Internship)",
    location: "Hybrid · Amravati, India",
    summary:
      "Built and debugged native Android application screens and mobile workflows in Android Studio during a 5-month engineering internship.",
    tags: ["Android Studio", "Mobile App Development", "Java / UI"],
  },
];

export const educationData = [
  {
    id: 1,
    degree: "B.E. in Artificial Intelligence",
    institution: "University of Mumbai",
    year: "Aug 2025 — May 2028",
    badge: "Direct 2nd Year",
    details:
      "Specializing in Artificial Intelligence, Machine Learning systems, database engineering, and applied software architecture.",
  },
  {
    id: 2,
    degree: "Diploma in Computer Engineering",
    institution: "Government Polytechnic College",
    year: "Sep 2022 — May 2025",
    badge: "80.11%",
    details:
      "Built core foundations in computer engineering, object-oriented programming, databases, and full-stack web development.",
  },
];

export const skillGroups = [
  {
    title: "AI & Computer Vision",
    items: ["Python", "OpenCV", "Gemini API", "Stable Diffusion", "Gradio", "AI/ML"],
  },
  {
    title: "Frontend & Motion",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Backend & Data",
    items: ["Node.js", "Flask", "Supabase", "Firebase", "PostgreSQL", "MySQL", "PHP"],
  },
  {
    title: "Tooling & Mobile",
    items: ["Git", "Vite", "Vercel", "Android Studio", "Linux / CLI"],
  },
];

export const videos = [
  {
    id: 1,
    videoId: "u-bY88rpU-g",
    title: "DESTINATION UNKNOWN | Sci-Fi Short Film",
    category: "Sci-Fi Short Film",
    views: "104",
    likes: "21",
    caption:
      "Shot, paced, and color-graded to explore atmospheric visual storytelling — the same lighting and rhythm mindset I bring to dark-mode UI.",
  },
];

export const engineeringNotes = [
  {
    id: "sub-100ms-opencv",
    tag: "AI & COMPUTER VISION",
    date: "May 2026",
    readTime: "4 min read",
    title: "Keeping Browser-Connected Threat Detection Under 100ms",
    excerpt:
      "Lessons from building Violence Detection System: trimming frame payload overhead, separating inference cadence from UI render loops, and streaming alerts cleanly.",
    points: [
      "Decouple webcam capture framerate from the inference queue so the React UI never stalls waiting on frame evaluation.",
      "Push only lightweight detection metadata (coordinates, confidence, timestamp) to Firebase rather than storing raw frames on every tick.",
      "Render bounding-box HUDs on an overlay layer synchronized to the video element dimensions.",
    ],
    projectSlug: "violence-detection-system",
  },
  {
    id: "e2ee-talkdrop",
    tag: "FULL-STACK SECURITY",
    date: "Apr 2026",
    readTime: "5 min read",
    title: "Designing End-to-End Encrypted File Drops in TalkDrop",
    excerpt:
      "How TalkDrop balances WhatsApp-grade instant feedback with client-side encryption using React, Vite, and Supabase Realtime.",
    points: [
      "Encrypt file payloads in the browser before uploading blobs so storage buckets never hold plaintext user attachments.",
      "Use optimistic UI states for chat bubbles while syncing delivery receipts via Supabase channels.",
      "Keep mobile tap targets and upload states predictable on flaky mobile connections.",
    ],
    projectSlug: "talkdrop",
  },
  {
    id: "gemini-grievance-os",
    tag: "AI WORKFLOWS",
    date: "Mar 2026",
    readTime: "3 min read",
    title: "Turning Unstructured Complaints into Actionable Triage with Gemini",
    excerpt:
      "Structuring prompts and deterministic schemas in GrievanceOS so Next.js + Supabase workflows route real user issues reliably.",
    points: [
      "Constrain LLM outputs into strict category + urgency schemas instead of free-form summaries so database queries stay fast.",
      "Pair AI suggestions with human-editable status transitions for accountability.",
      "Log classification metadata alongside timestamps to measure turnaround performance.",
    ],
    projectSlug: "grievance-os",
  },
];
