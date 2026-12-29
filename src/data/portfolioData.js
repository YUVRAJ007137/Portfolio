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

export const socialProfiles = [
  {
    id: "github",
    name: "GitHub",
    shortLabel: "github.com/YUVRAJ007137",
    commandLabel: "Open GitHub (@YUVRAJ007137)",
    url: "https://github.com/YUVRAJ007137",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    shortLabel: "linkedin.com/in/yuvraj-chaudhari-tech",
    commandLabel: "Open LinkedIn Profile",
    url: "https://www.linkedin.com/in/yuvraj-chaudhari-tech/",
  },
  {
    id: "instagram",
    name: "Instagram",
    shortLabel: "instagram.com/yuvraj007c",
    commandLabel: "Open Instagram (@yuvraj007c)",
    url: "https://instagram.com/yuvraj007c",
  },
  {
    id: "discord",
    name: "Discord",
    shortLabel: "Discord Profile",
    commandLabel: "Open Discord Profile",
    url: "https://discord.com/users/1000990816405307434",
  },
  {
    id: "buymeacoffee",
    name: "Buy Me a Coffee",
    shortLabel: "buymeacoffee.com/yuvraj_chaudhari_007",
    commandLabel: "Buy Me a Coffee (Support)",
    url: "https://buymeacoffee.com/yuvraj_chaudhari_007",
  },
  {
    id: "googledev",
    name: "Google Dev",
    shortLabel: "g.dev/yuvrajchaudhari",
    commandLabel: "Google Developer Profile (g.dev)",
    url: "https://g.dev/yuvrajchaudhari",
  },
  {
    id: "awsbuilder",
    name: "AWS Builder",
    shortLabel: "builder.aws.com/community/@ycbuilds",
    commandLabel: "AWS Builder Community (@ycbuilds)",
    url: "https://builder.aws.com/community/@ycbuilds",
  },
  {
    id: "hack2skill",
    name: "Hack2Skill",
    shortLabel: "Hack2Skill Public Profile",
    commandLabel: "Hack2Skill Developer Profile",
    url: "https://hack2skill.com/dashboard/user_public_profile/?userId=69dfa0e43de08e12831918f8",
  },
];

export const projects = [
  {
    id: 15,
    slug: "zivro",
    name: "Zivro",
    shortTag: "Hyperlocal App · 5K+ Downloads",
    metric: "5K+ Play Store Installs",
    category: "Full-Stack",
    surface: "light",
    summary: "Local food and grocery delivery",
    description:
      "Production hyperlocal food & grocery delivery platform live on Google Play (5K+ downloads) serving Satana (Nashik), connecting 38+ restaurants, 880+ grocery essentials, kitchens, and delivery riders.",
    problem:
      "Tier-3 markets like Satana needed an affordable, low-latency hyperlocal ordering platform with zero doorstep OTP friction, resilient UPI payment recovery, and low DB broadcast overhead.",
    architecture:
      "React Native 0.81.5 & Expo SDK 54 (Expo Router v6) client backed by Supabase PostgreSQL (Mumbai region) with RLS, atomic RPCs, Deno Edge Functions, Zustand persisted carts, TanStack Query v5, and user-scoped Realtime channels.",
    highlights: [
      "5K+ Play Store downloads powering 38+ partner restaurants & 880+ curated grocery SKUs live in Satana",
      "Unified 4-role ecosystem: Customer ordering, Hotel Kitchen siren dashboard, Rider dispatch, and Super Admin console",
      "Scoped Realtime channels (customer_id=eq.user.id) stopping broadcast storms for 95% database memory relief",
      "Idempotent Deno Edge Functions + Razorpay E.164 phone sanitization, UPI intent routing & cart-safe payment failover",
      "On-device 1:1 / 16:9 image cropper compressing uploads under 150 KB plus zero-downtime Expand & Contract DB rules",
    ],
    systemDesign: {
      scale: [
        { label: "Play Store", value: "5,000+ Downloads" },
        { label: "Partner Kitchens", value: "38+ Restaurants" },
        { label: "Grocery Catalog", value: "880+ Essentials" },
        { label: "Release Track", value: "v1.0.5 Live → v1.0.6" },
      ],
      surfaces: [
        {
          role: "Customers",
          detail: "38+ restaurants, 880+ groceries, 1-tap PhonePe/GPay/Paytm UPI or COD & live order timeline.",
        },
        {
          role: "Hotel Partners",
          detail: "Looping incoming order siren alert, menu manager, accept/reject controls & revenue calendars.",
        },
        {
          role: "Rider Fleet",
          detail: "Broadcast-free spatial order claiming, turn-by-turn navigation & direct customer call.",
        },
        {
          role: "Super Admin",
          detail: "Platform analytics, restaurant approvals, commission rates, banners & remote config.",
        },
      ],
      pillars: [
        {
          title: "Atomic Backend & Idempotent Checkout",
          summary:
            "Mumbai-region Supabase PostgreSQL enforces Row-Level Security (RLS) while Deno Edge Functions create idempotent Razorpay orders and validate payments authoritatively via atomic RPC (confirm_paid_order).",
        },
        {
          title: "Scoped Realtime Channels (95% DB Relief)",
          summary:
            "Replaced global broadcast listeners with customer-scoped channels (customer_id=eq.user.id) paired with TanStack React Query v5 caching, eliminating database memory saturation.",
        },
        {
          title: "Razorpay E.164 Sanitization & 1-Tap Failover",
          summary:
            "Formats contacts cleanly to +91 E.164 to prevent bank lookup errors, prioritizes native UPI apps, persists carts across OS switches via Zustand + AsyncStorage (zivro-cart-v1), and surfaces PaymentFailureBottomSheet retries.",
        },
        {
          title: "On-Device Media Pipeline & Doorstep Simplicity",
          summary:
            "Custom PanResponder cropper (1:1 & 16:9) + expo-image-manipulator compresses images under 150 KB before upload; deliveries complete with 1-tap rider confirmation (no SMS OTP friction).",
        },
        {
          title: "Zero-Downtime Expand & Contract Rule",
          summary:
            "Strict additive-only SQL migrations (ADD COLUMN IF NOT EXISTS) and appended nullable RPC parameters keep active v1.0.5 APK customers running cleanly alongside v1.0.6 deployments.",
        },
      ],
    },
    stack: ["React Native", "Expo Router", "TypeScript", "Supabase", "Razorpay", "Zustand", "React Query"],
    builtIn: "Live · v1.0.6",
    liveUrl: "https://play.google.com/store/apps/details?id=com.food.zivro&pcampaignid=web_share",
    liveLabel: "Play Store",
    logo: "/zivro-logo.jpg",
    pin: true,
    mockupType: "zivro",
  },
  {
    id: 16,
    slug: "vyrox",
    name: "VYROX",
    shortTag: "Wi-Fi Watch-Party",
    metric: "Microsoft Store · MSIX",
    category: "Systems",
    surface: "accent",
    summary: "Desktop streaming for Windows",
    description:
      "A lightweight Windows desktop app (live on the Microsoft Store) that streams local video and audio files straight from your PC to phones, tablets, and laptops on the same Wi-Fi—with synced playback, subtitles, and chat right in any browser.",
    problem:
      "Watching movies or videos together on the same Wi-Fi usually means crowding around one laptop screen or waiting to copy large files across devices. VYROX turns a Windows PC into a zero-upload local streaming host—no accounts, no cloud uploads, and nothing for viewers to install.",
    architecture:
      "Drop a media file into the frameless Edge WebView2 (pywebview) dark desktop UI and share the local URL or segno QR code: an asyncio + aiohttp host streams hardware-accelerated PyAV / FFmpeg (h264_nvenc / QuickSync / AMF) media over LAN WebRTC (aiortc) to any browser with synced controls, subtitles, and chat.",
    highlights: [
      "Instant local Wi-Fi streaming over WebRTC (aiortc) without copying files or using internet bandwidth",
      "GPU hardware H.264 encoding (NVIDIA NVENC / QuickSync / AMF with CPU fallback) & multi-threaded decoding",
      "Zero-install browser guest player via URL or QR code with synced play/pause/seek, sidecar/embedded subtitles & multi-track audio",
      "Granular room & host controls: playback permissions (first-joiner, host-only, open), optional PINs, viewer limits, kick/ban, telemetry & emoji chat",
      "Drag-and-drop playlist queue, local library indexing, resume-playback memory, yt-dlp downloader, firewall helper & Microsoft Store MSIX release",
    ],
    systemDesign: {
      scaleTitle: "Distribution & Runtime",
      scale: [
        { label: "Distribution", value: "Microsoft Store (MSIX)" },
        { label: "Transport", value: "WebRTC (aiortc) · LAN" },
        { label: "Video Encode", value: "NVENC / QSV / AMF" },
        { label: "Viewer Client", value: "Zero-Install Browser" },
      ],
      surfacesTitle: "System & Experience Layers",
      surfaces: [
        {
          role: "Windows Desktop Host",
          detail: "Custom frameless Edge WebView2 (pywebview) dark UI with pystray system tray control, drag-and-drop loading & Windows Firewall helper.",
        },
        {
          role: "Zero-Install Browser Viewers",
          detail: "Phones, tablets, and laptops join via local URL or segno QR code with synchronized playback, sidecar/embedded subtitles & multi-track audio.",
        },
        {
          role: "Room Governance & Chat",
          detail: "Configurable playback locks (first-joiner, host-only, open), optional PINs, viewer caps, kick/ban controls, psutil quality telemetry & emoji chat.",
        },
        {
          role: "Queue, Library & Downloader",
          detail: "Drag-and-drop playlist management, local library indexing, resume-playback memory & integrated yt-dlp media link downloader.",
        },
      ],
      pillarsTitle: "System Design & Media Pipeline",
      pillars: [
        {
          title: "Instant Local Wi-Fi WebRTC Streaming",
          summary:
            "Streams local video and audio in real time over WebRTC (aiortc) coordinated by Python asyncio and aiohttp directly across the LAN—zero file copying, zero cloud storage, and zero internet upload usage.",
        },
        {
          title: "Hardware-Accelerated Encoding & Decode",
          summary:
            "PyAV / FFmpeg automatically utilizes GPU H.264 hardware encoders (NVIDIA h264_nvenc, Intel QuickSync, AMD AMF with automatic CPU fallback) and multi-threaded decoding for smooth, low-latency playback.",
        },
        {
          title: "Zero-Install Viewer Synchronization",
          summary:
            "Viewers open the local URL or scan a segno QR code from any mobile or desktop browser to share synchronized play/pause/seek state, live sidecar or embedded subtitles, and multi-track audio switching.",
        },
        {
          title: "Room Access, Moderation & Live Telemetry",
          summary:
            "Hosts control session governance (host-only, first-joiner, or open playback), optional PIN gates, viewer capacity caps, kick/ban enforcement, live psutil connection telemetry, and built-in chat with emoji reactions.",
        },
        {
          title: "Queue Indexing, Downloader & Windows MSIX",
          summary:
            "Combines drag-and-drop queues, local media library indexing, resume-playback memory, and a yt-dlp downloader inside a PyInstaller / Inno Setup / verified pytest codebase shipped via Windows MSIX to the Microsoft Store.",
        },
      ],
      techGroups: [
        {
          category: "Core & Streaming",
          items: "Python, aiohttp, aiortc (WebRTC), PyAV / FFmpeg (h264_nvenc), asyncio",
        },
        {
          category: "Desktop UI & Frontend",
          items: "Edge WebView2 (pywebview), HTML, CSS, Vanilla JavaScript, pystray",
        },
        {
          category: "Tooling & Utilities",
          items: "yt-dlp, segno (QR), psutil (telemetry), pytest",
        },
        {
          category: "Packaging & Distribution",
          items: "PyInstaller, Inno Setup, Windows MSIX (Microsoft Store)",
        },
      ],
    },
    stack: ["Python", "WebRTC (aiortc)", "aiohttp", "PyAV / FFmpeg", "NVENC", "WebView2", "yt-dlp", "Windows MSIX"],
    builtIn: "Live · MSIX",
    liveUrl: "https://apps.microsoft.com/store/detail/9N64DKCNZ7HZ?cid=DevShareMCLPCS",
    liveLabel: "Microsoft Store",
    logo: "/vyrox-logo.jpg",
    pin: true,
    mockupType: "vyrox",
  },
  {
    id: 1,
    slug: "violence-detection-system",
    name: "Violence Detection System",
    shortTag: "Real-Time CV",
    metric: "<100ms inference",
    category: "AI / ML",
    surface: "light", // Sheryians alternating card surfaces: light -> accent -> dark
    summary: "Live camera threat detection",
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
    summary: "Private messaging and file sharing",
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
    summary: "AI triage for public complaints",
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
    summary: "Civic research for voters",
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
    summary: "Digital menus for restaurants",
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
    summary: "Local image generation with Stable Diffusion",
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
    summary: "Agency website for Tech Desk Studio",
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
    pin: false,
  },
  {
    id: 8,
    slug: "driving-school-management",
    name: "Driving School Management App",
    shortTag: "Operations ERP",
    metric: "End-to-End Ops",
    category: "Systems",
    summary: "Student and driving school operations",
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
  {
    id: 9,
    slug: "bhoomi-setu",
    name: "Bhoomi Setu (Land Acquisition OS)",
    shortTag: "GovTech SIH '26",
    metric: "Multi-Role Portal",
    category: "Full-Stack",
    summary: "Public land acquisition workflows",
    description:
      "Smart India Hackathon 2026 prototype streamlining public land acquisition, parcel verification, compensation tracking, and objection resolution.",
    problem:
      "Government land acquisition workflows span manual paper records across village, taluka, and district authorities with poor landowner visibility.",
    architecture:
      "React 19 + TypeScript portal backed by Supabase, Recharts analytics, OCR review, AI validation, and localized English/Hindi/Marathi i18next views.",
    highlights: [
      "Role-scoped verification dashboards for Landowner, Talathi, Tehsildar, Collector, and CALA",
      "Built-in OCR record review, AI validation pipeline, and compensation ledger tracking",
    ],
    stack: ["TypeScript", "React", "Supabase", "Recharts", "i18next", "Tailwind CSS"],
    builtIn: "Sep 2026",
    liveUrl: "https://bhoomi-setu-cyan.vercel.app",
    githubUrl: "https://github.com/YUVRAJ007137/Land-Acquisition-and-Management-System",
    pin: false,
  },
  {
    id: 10,
    slug: "devforce",
    name: "DevForce",
    shortTag: "GDG Hackathon",
    metric: "Gemini + Maps",
    category: "AI / ML",
    summary: "Find nearby hackathon teammates",
    description:
      "Proximity-based developer networking and hackathon teammate discovery platform built with Flutter, OpenStreetMap, Firebase, and Gemini 1.5 Flash.",
    problem:
      "Developers racing hackathon deadlines struggle to quickly locate compatible local engineers, designers, and co-builders nearby.",
    architecture:
      "Cross-platform Flutter Web & Android client combining boundary-constrained OpenStreetMap telemetry, reactive Firestore streams, and Gemini compatibility analysis.",
    highlights: [
      "Real-time proximity discovery map with coordinate stabilization and live developer chat",
      "Gemini AI compatibility scoring and collaborative project ideation for hackathon squads",
    ],
    stack: ["Flutter", "Dart", "Gemini AI", "Firebase", "OpenStreetMap"],
    builtIn: "Apr 2026",
    liveUrl: "https://devforce-gdg-23133.web.app/",
    githubUrl: "https://github.com/YUVRAJ007137/DevForce",
    pin: false,
  },
  {
    id: 11,
    slug: "velocity-anatomy",
    name: "Velocity Anatomy (3D Car Study)",
    shortTag: "3D WebGL",
    metric: "Three.js + Lenis",
    category: "Full-Stack",
    summary: "Interactive 3D automotive study",
    description:
      "Scroll-driven interactive 3D automotive study featuring PCHIP Hermite spline camera choreography, exploded subsystems, and custom PBR shaders.",
    problem:
      "Static automotive configurators flatten spatial engineering stories instead of letting viewers inspect layered mechanical architecture.",
    architecture:
      "Three.js and postprocessing pipeline driven by GSAP ScrollTrigger, Lenis inertia smoothing, URL-hash customizer state, and Web Audio synthesis.",
    highlights: [
      "7-chapter smooth camera spline with clickable 3D engineering hotspots and 360-degree showroom orbit",
      "6-subsystem exploded chassis view with X-Ray mode and shareable URL-hash vehicle builds",
    ],
    stack: ["JavaScript", "Three.js", "GSAP", "Lenis", "Vite"],
    builtIn: "Nov 2026",
    liveUrl: "https://velocity-anatomy.vercel.app",
    githubUrl: "https://github.com/YUVRAJ007137/Cinematic-3D-Car-Website",
    pin: false,
  },
  {
    id: 12,
    slug: "answer-engine",
    name: "Answer Engine",
    shortTag: "AI + OCR",
    metric: "Groq Streaming",
    category: "AI / ML",
    summary: "Study help from scans and PDFs",
    description:
      "AI-powered academic assignment solver with browser OCR, PDF parsing, streaming structured answers, KaTeX math, Mermaid diagrams, and PDF export.",
    problem:
      "Students working from photographed or PDF question sheets spend excessive time formatting multi-part technical solutions and diagrams.",
    architecture:
      "Next.js 15 App Router frontend combining pdf-parse, Tesseract.js client OCR, Groq Llama 3.3 streaming, KaTeX/Mermaid rendering, and jsPDF export.",
    highlights: [
      "Detects individual questions from raw text, PDFs, or images before generating structured responses",
      "Renders Markdown tables, KaTeX equations, and Mermaid flowcharts with 1-click PDF/print export",
    ],
    stack: ["Next.js", "React", "Groq API", "Tesseract.js", "KaTeX", "Mermaid"],
    builtIn: "Mar 2026",
    liveUrl: "https://answer-engine-ai.vercel.app",
    githubUrl: "https://github.com/YUVRAJ007137/Answer-Engine",
    pin: false,
  },
  {
    id: 13,
    slug: "fake-news-detector",
    name: "AI Fake News Detection System",
    shortTag: "Dual-Engine ML",
    metric: "<2ms SVM + Gemini",
    category: "AI / ML",
    summary: "News verification with two models",
    description:
      "Dual-engine news verification platform pairing sub-2ms Platt-calibrated Linear SVM classification with Google Gemini factual arbitration and MySQL telemetry.",
    problem:
      "Single-model classifiers either hallucinate without statistical grounding or miss live world-event context on emerging claims.",
    architecture:
      "React 18 + Vite dashboard backed by Flask 3.1, Scikit-Learn TF-IDF (1,2) n-gram Linear SVMs, google-genai claim checks, and an 11-table MySQL audit schema.",
    highlights: [
      "Arbitrates classical ML confidence against Gemini verification into AGREE, DISAGREE, or INCONCLUSIVE states",
      "Supports PDF, DOCX, TXT, and CSV batch ingestion alongside model retraining and Chart.js analytics",
    ],
    stack: ["Python", "Flask", "Scikit-Learn", "React", "MySQL", "Gemini API"],
    builtIn: "Nov 2026",
    githubUrl: "https://github.com/YUVRAJ007137/Fake-news-detector",
    pin: false,
  },
  {
    id: 14,
    slug: "college-file-approval-system",
    name: "College File Approval System",
    shortTag: "Workflow RBAC",
    metric: "Supabase RLS",
    category: "Systems",
    summary: "Three-stage document review",
    description:
      "Zero-backend three-stage institutional document approval platform enforcing Staff, Principal, and President sign-offs with Supabase Row-Level Security.",
    problem:
      "Campus administrative files stall on physical desks with no visibility into pending sign-offs or verifiable approval history.",
    architecture:
      "Next.js 14 App Router and TypeScript frontend backed directly by Supabase Postgres RLS policies, private document storage buckets, and audit trails.",
    highlights: [
      "Three-tier role-based review routing with rejection remarks and chronological audit logs",
      "Private Supabase Storage document policies enforcing strict institutional access control",
    ],
    stack: ["TypeScript", "Next.js", "Supabase", "Tailwind CSS"],
    builtIn: "May 2026",
    liveUrl: "https://college-file-approval-system.vercel.app",
    githubUrl: "https://github.com/YUVRAJ007137/college-file-approval-system",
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
    items: ["Python", "OpenCV", "Gemini API", "Scikit-Learn", "Stable Diffusion", "Groq API", "Tesseract.js"],
  },
  {
    title: "Frontend, 3D & Motion",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Three.js", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Backend & Data",
    items: ["Flask", "Node.js", "Supabase", "Firebase", "PostgreSQL", "MySQL", "PHP"],
  },
  {
    title: "Product, Mobile & Tooling",
    items: ["Product Management", "React Native", "Expo Router", "Razorpay", "Flutter", "Dart", "Git", "Android Studio"],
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
