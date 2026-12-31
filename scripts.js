/**
 * Mohamed Karam | MK Dev Portfolio
 * Architecture, Curated Inventory & Interactive 3D Depth Field
 * 2027 Edition
 */

// ==========================================================================
// 1. AUTHENTIC CERTIFICATE DATA (PRESERVED & VERIFIED)
// ==========================================================================
const certificateData = [
  {
    title: "Red Hat System Administration",
    issuer: "ITI Platform / Mahara-Tech",
    date: "20/11/2024",
    duration: "45 Hours, 47 Minutes",
    verificationCode: "rdBSe12S2B",
    description: "Comprehensive professional certification in Linux operating system fundamentals, shell commands, user and group management, permissions, systemd services, storage configuration, and server administration.",
    image: "imag/sg2.jpg"
  },
  {
    title: "Certified Ethical Hacking",
    issuer: "ITI Platform / Mahara-Tech",
    date: "26/11/2024",
    duration: "33 Hours, 43 Minutes",
    verificationCode: "RdBST521D6F",
    description: "Practical credential covering penetration testing fundamentals, vulnerability assessment, network reconnaissance, attack surface analysis, authentication bypass mechanisms, and defensive counter-strategies.",
    image: "imag/sg22.jpg"
  },
  {
    title: "Front-end programming",
    issuer: "ITI Platform / Mahara-Tech",
    date: "23/11/2024",
    duration: "17 Hours, 45 Minutes",
    verificationCode: "RdBST521D6F",
    description: "Core front-end development certification validating proficiency in semantic HTML5 markup, modern CSS3 styling, responsive grid & flexbox layouts, DOM manipulation, and dynamic client-side JavaScript.",
    image: "imag/sh1.jpg"
  },
  {
    title: "Cyber security basics",
    issuer: "ITI Platform / Mahara-Tech",
    date: "25/11/2024",
    duration: "20 Hours, 47 Minutes",
    verificationCode: "rdBSe5lk8t",
    description: "Foundational cybersecurity certification covering information security principles, threat modeling, cryptographic concepts, network defense protocols, and digital security awareness best practices.",
    image: "imag/sh3.jpg"
  },
  {
    title: "Android Applications",
    issuer: "ITI Platform / Mahara-Tech",
    date: "28/10/2026",
    duration: "33 Hours, 45 Minutes",
    verificationCode: "RdBSTRE552F",
    description: "Professional mobile development certification covering native Android application architecture, UI layout design, activity lifecycles, user interaction, resource management, and mobile engineering best practices.",
    image: "imag/sh66.png"
  },
  {
    title: "Database Fundamentals (SQL)",
    issuer: "ITI Platform / Mahara-Tech",
    date: "10/10/2026",
    duration: "18 Hours, 20 Minutes",
    verificationCode: "RdBSTRWQ22",
    description: "Comprehensive relational database certification covering SQL fundamentals, data manipulation, table relationships, schema design, constraints, normalization, and relational query structures.",
    image: "imag/sh77.png"
  }
];

// ==========================================================================
// 2. CURATED PROJECT INVENTORY
//    Strictly 7 Flagship Featured Projects + Complete Discoverable Archive
// ==========================================================================
const projectData = [
  // ------------------------------------------------------------------------
  // FEATURED 1: KEMET DIGITAL (NEW - VERIFIED)
  // ------------------------------------------------------------------------
  {
    id: "kemet-digital",
    title: "Kemet Digital — Ancient Egypt Interactive Explorer",
    category: ["UI/UX & Interactive Experiences", "Web Development"],
    summary: "A museum-grade digital exploration platform for ancient Egyptian monuments, artifacts, pharaohs, and dynastic history with interactive GIS mapping.",
    description: "Kemet Digital (مستكشف الآثار المصرية) is an interactive cultural platform inspired by the Grand Egyptian Museum. It features an interactive Leaflet.js GIS map with archaeological coordinates across Egypt, a royal museum artifact gallery with high-resolution modal inspection, a pharaonic dynastic timeline, and an international museum atlas tracking Egyptian antiquities worldwide.",
    image: "imag/project-screenshots/kemet-digital.png",
    liveUrl: "https://mohamed249k.github.io/Kemet-Digital/",
    githubUrl: "",
    year: 2026,
    technologies: ["HTML5", "CSS3", "JavaScript", "Leaflet.js", "GIS Mapping", "Lucide Icons", "Responsive Design"],
    highlights: [
      "Interactive Leaflet.js GIS map with geographic pins for pyramids, temples, and valleys",
      "Royal artifacts gallery with high-resolution lightbox and detailed historical data",
      "Pharaonic dynastic timeline and comprehensive international museum catalog",
      "Atmospheric gold dust particles, Arabic typography (Cairo/Amiri), and Grand Museum aesthetics"
    ],
    featured: true,
    source: "curated"
  },

  // ------------------------------------------------------------------------
  // FEATURED 2: MK-CAF WEB APPLICATION (NEW - VERIFIED)
  // ------------------------------------------------------------------------
  {
    id: "mk-caf-app",
    title: "MK-Caf Web Application",
    category: ["Web Development", "Tools & Productivity"],
    summary: "A single-page specialty coffee e-commerce web application featuring live product search, interactive cart, checkout validation, and localStorage state.",
    description: "MK-Caf is a responsive specialty coffee shop storefront and ordering web application. It features category-based menu exploration (Hot Coffee, Cold Drinks, Desserts, Signature Beverages), instant live search, favorites wishlist, interactive cart with quantity increments and fee calculations, a checkout modal with client-side form validation, and persistent order history tracking using localStorage.",
    image: "imag/project-screenshots/mk-caf-app.png",
    liveUrl: "https://mohamed249k.github.io/MK-Caf-web-application./",
    githubUrl: "",
    year: 2026,
    technologies: ["HTML5", "CSS3", "JavaScript", "LocalStorage", "E-Commerce State", "Client Validation", "Responsive UI"],
    highlights: [
      "Dynamic catalog browsing across multiple beverage and dessert categories with 40+ items",
      "Complete client-side shopping cart state management with real-time total and delivery pricing",
      "Checkout modal with telephone/address validation and generated order receipt tracking (#MK0000)",
      "Dark and light theme toggle with persistent user preferences in browser storage"
    ],
    featured: true,
    source: "curated"
  },

  // ------------------------------------------------------------------------
  // FEATURED 3: MA3ARF — ISLAMIC KNOWLEDGE & QUIZ PLATFORM (PROMOTED - VERIFIED)
  // ------------------------------------------------------------------------
  {
    id: "ma3arf",
    title: "Ma3arf — Islamic Knowledge & Quiz Platform (مَعارِف)",
    category: ["Islamic Applications", "Mobile Applications", "Educational Projects", "Web Development"],
    summary: "An offline-capable, ad-free Islamic learning platform published as a live web app and Android app on Google Play, featuring verified quizzes, daily facts, and Sadaqah Jariyah study tools.",
    description: "Ma3arf (مَعارِف) is an authentic Islamic learning application created as a Sadaqah Jariyah by Mohamed Karam (published on Google Play under Mo Soft). Available both on the web and natively on Android (7.0+), it offers documented Islamic questions with source citations, a daily fact card, daily challenges, a quiet untimed learning mode with instant explanations, error review, saved favorites, XP & leveling progress, and full offline ad-free privacy.",
    image: "imag/project-screenshots/ma3arf-live.png",
    liveUrl: "https://mohamed249k.github.io/Ma3arf/",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.mohamedkaram.ma3arf",
    githubUrl: "",
    year: 2026,
    technologies: ["HTML5", "CSS3", "JavaScript", "Android App", "Google Play", "Offline Storage", "RTL Arabic UI", "Educational UX"],
    highlights: [
      "Available across platforms: live Arabic RTL Web App and published Android app on Google Play (com.mohamedkaram.ma3arf)",
      "Documented question bank (800 questions on web; offline Android edition v6.3.1, Rated for 3+, zero data collected)",
      "Daily Fact card with scholarly citations, Daily Challenge (10 questions / 24h), and Quiet Learning Mode with instant explanations",
      "XP & level progression, error review queue, saved favorites, dark/light themes, and completely ad-free offline use"
    ],
    featured: true,
    source: "curated"
  },

  // ------------------------------------------------------------------------
  // ARCHIVE (FORMERLY FEATURED): CHALLENGE THE GENIUSES (PRESERVED - VERIFIED)
  // ------------------------------------------------------------------------
  {
    id: "challenge-the-geniuses",
    title: "Challenge the Geniuses (تحدي العباقرة)",
    category: ["Educational Projects", "UI/UX & Interactive Experiences"],
    summary: "A gamified trivia and quiz engine featuring 10 progressive difficulty levels, 200 questions, audio feedback, and 25s timers.",
    description: "Challenge the Geniuses (تحدي العباقرة) is a gamified educational application designed to test intellectual capability and general knowledge. It implements a 10-tier progression system where players must answer at least 11 of 20 questions correctly to unlock subsequent levels, accompanied by countdown timers, Web Audio sound effects, instant educational answer explanations, and level completion analytics.",
    image: "imag/project-screenshots/challenge-the-geniuses.png",
    liveUrl: "https://mohamed249k.github.io/Challenge-the-Geniuses/",
    githubUrl: "",
    year: 2026,
    technologies: ["HTML5", "CSS3", "JavaScript", "Web Audio API", "LocalStorage", "Gamification Logic", "Timers"],
    highlights: [
      "10 progressive difficulty levels with 200 curated questions across science, history, and culture",
      "25-second question countdown timer with dynamic progress bar and timeout handling",
      "Real-time scoring, wrong-answer counters, audio sound synthesis, and instant educational feedback",
      "Progress persistence in localStorage with level selector and final victory milestone screen"
    ],
    featured: false,
    source: "curated"
  },

  // ------------------------------------------------------------------------
  // FEATURED 4: YAM SEAFOOD MOBILE STOREFRONT (MOBILE APP FLAGSHIP - VERIFIED)
  // ------------------------------------------------------------------------
  {
    id: "yam-seafood-mobile",
    title: "YAM Seafood Mobile Storefront",
    category: ["Mobile Applications", "Web Development"],
    summary: "A cross-platform mobile storefront application engineered with Flutter & Dart and Provider state management. Live link showcases the official responsive web deployment of the mobile application.",
    description: "YAM Seafood is an official mobile storefront engineered in Flutter & Dart, featuring a dedicated responsive web deployment. The project architecture features MultiProvider state management, catalog repository patterns, multi-language localization (Arabic/English), persistent cart state, and verified Android release APK deployment. (Live preview showcases the web version of the mobile application).",
    image: "imag/project-screenshots/yam-seafood-app.png",
    liveUrl: "https://yamseafood.com/",
    githubUrl: "",
    year: 2026,
    technologies: ["Flutter", "Dart", "Provider", "Android APK Build", "Web Deployment", "Localization", "Mobile UI"],
    highlights: [
      "Engineered with Flutter & Dart cross-platform architecture (Android APK & Responsive Web)",
      "Live deployment showcases the official web version of the mobile storefront (https://yamseafood.com/)",
      "MultiProvider reactive architecture for shopping cart and locale management",
      "Catalog repository architecture with asynchronous data handling and local caching",
      "Compiled and verified standalone Android release APK (53.5 MB)"
    ],
    featured: true,
    source: "curated"
  },

  // ------------------------------------------------------------------------
  // FEATURED 5: ASMAK SHAABAN RESTAURANT PLATFORM (COMMERCIAL CLIENT WORK - VERIFIED)
  // ------------------------------------------------------------------------
  {
    id: "shaban-fish-project",
    title: "Asmak Shaaban Restaurant Platform",
    category: ["Web Development", "UI/UX & Interactive Experiences"],
    summary: "A production client website designed and delivered for a renowned Alexandria seafood brand, featuring bilingual menu, table booking, and gallery.",
    description: "Delivered client website for Asmak Shaaban, an established Alexandria seafood culinary landmark founded in 1917. Built with responsive front-end architecture, it delivers a rich visual culinary showcase, categorized fresh catch menu, interactive reservation request flow, location map, and full dark-mode support.",
    image: "imag/prim7.png",
    liveUrl: "https://elmohammady.github.io/Shaban-Fish/",
    githubUrl: "",
    year: 2025,
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Client Delivery", "Media Optimization"],
    highlights: [
      "Commercial client website successfully delivered and presented for production deployment",
      "Bilingual food menu with fresh seafood categories and pricing",
      "Interactive table reservation request system and location directions",
      "Custom responsive photography gallery optimized for mobile and desktop viewing"
    ],
    featured: true,
    source: "curated"
  },

  // ------------------------------------------------------------------------
  // FEATURED 6: SMART FILE MANAGER (ADVANCED FRONT-END UTILITY - VERIFIED)
  // ------------------------------------------------------------------------
  {
    id: "smart-file-manager",
    title: "Smart File Manager (Desktop Style)",
    category: ["Tools & Productivity", "Web Development"],
    summary: "A desktop-style cloud file manager interface with folder hierarchy, search, tagging, and client-side storage persistence.",
    description: "Smart File Manager is an advanced front-end web utility replicating an operating system file explorer inside the browser. It features hierarchical folder tree navigation, grid and list view toggles, mock file uploads with size and date tracking, tag filtering, and full local state persistence using localStorage.",
    image: "imag/prim3.png",
    liveUrl: "https://mohamed249k.github.io/Smart-File-Manager-Web-Desktop-Style-/",
    githubUrl: "",
    year: 2026,
    technologies: ["HTML5", "CSS3", "JavaScript", "LocalStorage", "Desktop UI Patterns", "State Management"],
    highlights: [
      "Operating system inspired interface with collapsible folder tree and breadcrumb navigation",
      "Grid and list layout switching with real-time sorting (Name, Date, Size)",
      "File details sidebar with tag management and storage capacity indicator",
      "Persistent state management allowing creation, renaming, and organization of virtual files"
    ],
    featured: true,
    source: "curated"
  },

  // ------------------------------------------------------------------------
  // COMPLETE ARCHIVE PROJECTS (Discoverable via Search, Filters & Projects Hub)
  // ------------------------------------------------------------------------
  {
    id: "event-ticketing-system",
    title: "EventFlow Ticketing & Booking System",
    category: ["Web Development", "Tools & Productivity"],
    summary: "An interactive event booking platform featuring multi-category filtering, real-time search, seat selection, and cart checkout.",
    description: "EventFlow is a commercial-grade event ticketing platform designed for discovering and booking concerts, tech summits, and business conferences. It features real-time category filtering (Music, Tech, Business), instant search, interactive event modal with pricing tiers, shopping cart badge counter, and responsive dark-mode styling.",
    image: "imag/prim2.png",
    liveUrl: "https://mohamed249k.github.io/Event-Ticketing-System/",
    githubUrl: "",
    year: 2025,
    technologies: ["HTML5", "CSS3", "JavaScript", "Cart State", "Dynamic Filtering", "Responsive UI"],
    highlights: [
      "Dynamic multi-category filtering and real-time search across event listings",
      "Interactive ticket modal with date, venue, speaker highlights, and pricing breakdown",
      "Client-side cart state management with live item badge and total price computation"
    ],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "visual-database-designer",
    title: "Visual Database Designer",
    category: ["Tools & Productivity", "Educational Projects"],
    summary: "A browser-based visual ERD schema design tool for creating tables, defining foreign key relations, and exporting schema blueprints.",
    description: "Visual Database Designer enables developers and students to model relational databases interactively in the browser. Users can create tables, define column datatypes, assign primary/foreign keys, drag-and-drop connections to visualize 1:N relations, and export schemas with local storage autosave.",
    image: "imag/prim5.png",
    liveUrl: "https://mohamed249k.github.io/Visual-Database-Designer/",
    githubUrl: "",
    year: 2025,
    technologies: ["HTML5", "CSS3", "JavaScript", "SVG / Canvas", "Schema Modeling", "LocalStorage"],
    highlights: [
      "Interactive canvas with draggable database entities and dynamic relationship connectors",
      "Column inspector supporting custom datatypes, primary keys, and foreign key references",
      "Full JSON import/export and persistent autosave via browser localStorage"
    ],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "ai-resume-analyzer",
    title: "AI Resume Analyzer & ATS Optimizer",
    category: ["Tools & Productivity", "Web Development"],
    summary: "A career development utility that analyzes resume content against target roles, evaluates keyword density, and recommends improvements.",
    description: "AI Resume Analyzer is a focused utility designed to help tech candidates optimize their resumes for Applicant Tracking Systems (ATS). Users paste plain text or upload documents to receive instant feedback on keyword coverage, role-specific competencies, and structural completeness.",
    image: "imag/prim1.png",
    liveUrl: "https://mohamed249k.github.io/AI-Resume-Analyzer/",
    githubUrl: "",
    year: 2026,
    technologies: ["HTML5", "CSS3", "JavaScript", "Text Parsing", "ATS Scoring", "Data Presentation"],
    highlights: [
      "Role-specific matching for Front-End Developer and software engineering benchmarks",
      "Instant keyword density scanner detecting critical programming languages and frameworks",
      "Visual score breakdown with actionable suggestions for skills and experience sections"
    ],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "metadata-exposure-visualizer",
    title: "Metadata Exposure Visualizer",
    category: ["Cybersecurity & Systems", "Tools & Productivity"],
    summary: "An interactive privacy tool demonstrating how hidden digital file metadata reveals geolocation, device identity, and sensitive personal traces.",
    description: "Metadata Exposure Visualizer is an educational cybersecurity tool designed to demonstrate privacy leakage through digital files. It parses file headers, reveals hidden EXIF and filesystem metadata, and visualizes potential profiling vectors through a clean security dashboard.",
    image: "imag/project-screenshots/metadata-exposure-visualizer.png",
    liveUrl: "https://mohamed249k.github.io/Metadata-Exposure-Visualizer/",
    githubUrl: "",
    year: 2026,
    technologies: ["HTML5", "CSS3", "JavaScript", "EXIF Parsing", "Security UX", "Data Visualization"],
    highlights: [
      "Real-time metadata extraction from uploaded digital assets and images",
      "Interactive privacy risk breakdown displaying device, location, and timestamp exposure",
      "Educational risk rating explaining how metadata enables OSINT reconnaissance"
    ],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "full-attack-chain-simulator",
    title: "Full Attack Chain Simulator",
    category: ["Cybersecurity & Systems", "Educational Projects"],
    summary: "An interactive walkthrough of common cyber-attack stages and defensive logic.",
    description: "The project turns complex cybersecurity concepts into an accessible simulation communicating how reconnaissance, initial access, exploitation, and post-exploitation unfold.",
    image: "imag/project-screenshots/full-attack-chain-simulator.png",
    liveUrl: "https://mohamed249k.github.io/Full-Attack-Chain-Simulator/",
    githubUrl: "",
    year: 2026,
    technologies: ["HTML5", "CSS3", "JavaScript", "Security Architecture"],
    highlights: ["Attack-chain storytelling", "Educational defender flow", "Interactive security simulation"],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "fake-ai-chat-phishing",
    title: "Fake AI Chat Phishing Simulator",
    category: ["Cybersecurity & Systems", "Educational Projects"],
    summary: "A phishing awareness simulation explaining social engineering tactics disguised as AI conversations.",
    description: "Combines interactive UI and cybersecurity concepts to demonstrate how malicious actors use conversational AI personas to harvest credentials and sensitive data.",
    image: "imag/project-screenshots/fake-ai-chat-phishing.png",
    liveUrl: "https://mohamed249k.github.io/Fake-AI-Chat-Phishing/",
    githubUrl: "",
    year: 2026,
    technologies: ["HTML5", "CSS3", "JavaScript", "Social Engineering Awareness"],
    highlights: ["Phishing awareness simulation", "Conversational user flow", "Practical security education"],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "digital-footprint-leak-simulator",
    title: "Digital Footprint Leak Simulator",
    category: ["Cybersecurity & Systems", "Tools & Productivity"],
    summary: "A browser simulation demonstrating how fragmented web traces aggregate into identifiable digital profiles.",
    description: "Visualizes data aggregation techniques, search habits, social footprint tracking, and browser fingerprinting in an interactive security dashboard.",
    image: "imag/project-screenshots/digital-footprint-leak-simulator.png",
    liveUrl: "https://mohamed249k.github.io/Digital-Footprint-Leak-Simulator/",
    githubUrl: "",
    year: 2026,
    technologies: ["HTML5", "CSS3", "JavaScript", "Data Visualization"],
    highlights: ["Footprint aggregation awareness", "Interactive risk metrics", "Educational privacy UX"],
    featured: true,
    source: "projects-hub"
  },
  {
    id: "code-mentor-ai",
    title: "CodeMentor AI",
    category: ["Tools & Productivity", "Educational Projects"],
    summary: "An educational code review assistant interface offering coding suggestions, bug explanations, and syntax hints.",
    description: "An interactive coding assistance interface designed to provide contextual programming hints, algorithmic advice, and code readability recommendations.",
    image: "imag/project-screenshots/code-mentor-ai.png",
    liveUrl: "https://mohamed249k.github.io/CodeMentor-AI/",
    githubUrl: "",
    year: 2026,
    technologies: ["HTML5", "CSS3", "JavaScript", "Code Formatting"],
    highlights: ["Contextual coding feedback", "Syntax and logic tips", "Clean developer UI"],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "youtube-analyzer",
    title: "YouTube Content & Metric Analyzer",
    category: ["Web Development", "Tools & Productivity"],
    summary: "A dashboard interface visualizing video engagement statistics, audience retention, and channel metrics.",
    description: "Front-end analytics dashboard with interactive data charts, engagement counters, and metric comparison tables for content evaluation.",
    image: "imag/project-screenshots/youtube-analyzer.png",
    liveUrl: "https://mohamed249k.github.io/YouTube-Analyzer/",
    githubUrl: "",
    year: 2026,
    technologies: ["HTML5", "CSS3", "JavaScript", "Charts", "Dashboard Design"],
    highlights: ["Engagement metric cards", "Interactive data charts", "Responsive analytics layout"],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "hospital-ai-system",
    title: "Futuristic Hospital AI System",
    category: ["UI/UX & Interactive Experiences", "Web Development"],
    summary: "A conceptual healthcare telemetry dashboard with patient vitals monitoring and triage simulation.",
    description: "Advanced interface concept for clinical management, simulating continuous vital monitoring, department telemetry, and diagnostic alerts.",
    image: "imag/project-screenshots/hospital-ai-system.png",
    liveUrl: "https://mohamed249k.github.io/Hospital-AI-System/",
    githubUrl: "",
    year: 2026,
    technologies: ["HTML5", "CSS3", "JavaScript", "Telemetry UI", "Dashboard Design"],
    highlights: ["Vital signs simulation", "Departmental triage flows", "Futuristic HUD styling"],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "tactical-military-hud",
    title: "Tactical Military HUD Simulation",
    category: ["UI/UX & Interactive Experiences", "Cybersecurity & Systems"],
    summary: "A high-tech tactical heads-up display interface with dynamic compass, radar sweep, and telemetry controls.",
    description: "Complex UI experiment demonstrating military-grade HUD styling, targeting reticles, radar sweep animations, and system status widgets.",
    image: "imag/project-screenshots/tactical-military-hud.png",
    liveUrl: "https://mohamed249k.github.io/Tactical-Military-HUD/",
    githubUrl: "",
    year: 2026,
    technologies: ["HTML5", "CSS3", "JavaScript", "Canvas", "HUD Styling"],
    highlights: ["Dynamic radar scan animation", "Grid overlay and targeting reticle", "Real-time telemetry indicators"],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "digital-soul-profile",
    title: "Digital Soul Identity Profile",
    category: ["UI/UX & Interactive Experiences", "Web Development"],
    summary: "A futuristic digital identity profile explorer with glowing neon aesthetics and holographic UI elements.",
    description: "An experimental visual concept exploring digital avatars, biometric indicators, and futuristic web design patterns.",
    image: "imag/project-screenshots/digital-soul-profile.png",
    liveUrl: "https://mohamed249k.github.io/Digital-Soul-Profile/",
    githubUrl: "",
    year: 2026,
    technologies: ["HTML5", "CSS3", "JavaScript", "Creative UI"],
    highlights: ["Holographic visual styling", "Interactive biometric panels", "Atmospheric animations"],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "islami-quiz",
    title: "Islami Quiz Application",
    category: ["Educational Projects", "Web Development"],
    summary: "A clean Islamic quiz application with multiple-choice progression and score calculation.",
    description: "Interactive educational quiz application featuring question banks, instant score computation, and clean Arabic typography.",
    image: "imag/prim8.png",
    liveUrl: "https://mohamed249k.github.io/Islami-Quiz-Application/",
    githubUrl: "",
    year: 2025,
    technologies: ["HTML5", "CSS3", "JavaScript", "Educational Logic"],
    highlights: ["Arabic typography and clean layout", "Score calculation and review", "Mobile-friendly interactive design"],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "smart-form-builder",
    title: "Smart Form Builder with Logic Rules",
    category: ["Tools & Productivity", "Web Development"],
    summary: "A dynamic web form builder allowing users to assemble custom inputs with conditional logic branching.",
    description: "A drag-and-drop form creator interface supporting text inputs, dropdowns, conditional rules, and form submission previews.",
    image: "imag/prim6.png",
    liveUrl: "https://mohamed249k.github.io/Smart-Form-Builder-with-Logic-Rules/",
    githubUrl: "",
    year: 2025,
    technologies: ["HTML5", "CSS3", "JavaScript", "Conditional Logic", "Dynamic DOM"],
    highlights: ["Custom field generator", "Conditional branching logic", "Live form preview"],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "ai-chatbot-builder",
    title: "NeuraBot AI Chatbot Builder",
    category: ["Tools & Productivity", "UI/UX & Interactive Experiences"],
    summary: "A conversational UI builder for designing chatbot appearance, messages, and prompt flows.",
    description: "Web application for customizing chatbot appearance, message color themes, greeting scripts, and conversational preview testing.",
    image: "imag/prim4.png",
    liveUrl: "https://mohamed249k.github.io/AI-Chatbot-Builder/",
    githubUrl: "",
    year: 2025,
    technologies: ["HTML5", "CSS3", "JavaScript", "Chatbot UI"],
    highlights: ["Live chat preview widget", "Color and border-radius customization", "Conversation rule builder"],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "product-management-system",
    title: "Product Management System (CRUD)",
    category: ["Web Development", "Tools & Productivity"],
    summary: "An inventory CRUD web application with localStorage persistence, search/filter, and category counters.",
    description: "Academic CRUD project built to manage product records with real-time total price calculation, validation, and browser persistence.",
    image: "imag/project-screenshots/product-management-system.png",
    liveUrl: "https://mohamed249k.github.io/Product-Management-CRUD/",
    githubUrl: "",
    year: 2024,
    technologies: ["HTML5", "CSS3", "JavaScript", "CRUD Logic", "LocalStorage"],
    highlights: ["Full Create, Read, Update, Delete cycles", "Instant search and category filters", "Persistent client-side data"],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "recipe-finder-app",
    title: "Recipe Finder Application",
    category: ["Web Development", "Tools & Productivity"],
    summary: "A culinary recipe exploration app with meal search, ingredient breakdowns, and modal instructions.",
    description: "Interactive recipe search tool allowing users to discover diverse dishes with full ingredient measurements and step-by-step preparation guides.",
    image: "imag/pro1.png",
    liveUrl: "https://mohamed249k.github.io/Recipe-Finder/",
    githubUrl: "",
    year: 2025,
    technologies: ["HTML5", "CSS3", "JavaScript", "API Integration", "Responsive Design"],
    highlights: ["Dish search by keyword and category", "Detailed ingredients and instructions modal", "Responsive recipe grid cards"],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "dental-clinic-website",
    title: "Ora Dental Clinic Website",
    category: ["Web Development", "UI/UX & Interactive Experiences"],
    summary: "A modern healthcare landing page with appointment scheduling, doctor profiles, and service showcase.",
    description: "A responsive medical clinic website showcasing dental treatments, patient reviews, appointment requests, and dark/light mode toggle.",
    image: "imag/pro6.png",
    liveUrl: "https://mohamed249k.github.io/Dental-clinic-website/",
    githubUrl: "",
    year: 2025,
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    highlights: ["Doctor roster and service cards", "Special offer countdown timer", "Appointment booking CTA flow"],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "secure-scan",
    title: "SecureScan URL Risk Evaluator",
    category: ["Cybersecurity & Systems", "Tools & Productivity"],
    summary: "A link inspection concept evaluating web links against known security criteria and suspicious patterns.",
    description: "Lightweight front-end utility for evaluating URLs, highlighting domain structure, potential typosquatting, and protocol safety.",
    image: "imag/project-screenshots/secure-scan.png",
    liveUrl: "https://mohamed249k.github.io/SecureScan/",
    githubUrl: "",
    year: 2026,
    technologies: ["HTML5", "CSS3", "JavaScript", "URL Parsing"],
    highlights: ["URL protocol evaluation", "Suspicious string detection", "Security awareness tips"],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "man-in-the-middle-attack",
    title: "Man-in-the-Middle Attack Simulation",
    category: ["Cybersecurity & Systems", "Educational Projects"],
    summary: "An educational visualizer explaining ARP poisoning, packet interception, and TLS encryption.",
    description: "Visual learning demonstration breaking down the stages of network interception and the vital defensive role of end-to-end encryption.",
    image: "imag/project-screenshots/man-in-the-middle-attack.png",
    liveUrl: "https://mohamed249k.github.io/Man-in-the-Middle-attack-works/",
    githubUrl: "",
    year: 2026,
    technologies: ["HTML5", "CSS3", "JavaScript", "Network Concepts"],
    highlights: ["Visual packet flow diagram", "MITM interception concept", "TLS defense explanation"],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "exposed",
    title: "Exposed Privacy Risk Visualizer",
    category: ["Cybersecurity & Systems", "Tools & Productivity"],
    summary: "A digital exposure dashboard demonstrating privacy visibility and data leakage vectors.",
    description: "Educational cybersecurity dashboard illustrating personal data visibility, public records exposure, and digital profiling risks.",
    image: "imag/project-screenshots/exposed.png",
    liveUrl: "https://mohamed249k.github.io/Exposed/",
    githubUrl: "",
    year: 2026,
    technologies: ["HTML5", "CSS3", "JavaScript", "Privacy UX"],
    highlights: ["Exposure category indicators", "Risk mitigation checklist", "Clean cybersecurity layout"],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "chatgen",
    title: "ChatGen AI Dialogue Interface",
    category: ["Tools & Productivity", "UI/UX & Interactive Experiences"],
    summary: "A modular chat interface concept exploring responsive conversational layout patterns.",
    description: "A fast, responsive chat UI template featuring message bubbles, typing simulation, and clean modern styling.",
    image: "imag/project-screenshots/chatgen.png",
    liveUrl: "https://mohamed249k.github.io/ChatGen/",
    githubUrl: "",
    year: 2026,
    technologies: ["HTML5", "CSS3", "JavaScript", "UI Components"],
    highlights: ["Clean chat bubble hierarchy", "Responsive mobile message view", "Smooth scroll interactions"],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "esteqama",
    title: "Esteqama Spiritual Habit Tracker",
    category: ["Educational Projects", "Tools & Productivity"],
    summary: "A lifestyle and habit tracking interface supporting daily consistency and personal productivity.",
    description: "Clean productivity tool designed for habit tracking, daily goals, reflection entries, and streak counters.",
    image: "imag/project-screenshots/esteqama.png",
    liveUrl: "https://mohamed249k.github.io/Esteqama/",
    githubUrl: "",
    year: 2026,
    technologies: ["HTML5", "CSS3", "JavaScript", "LocalStorage"],
    highlights: ["Daily progress tracker", "Streak counters", "Minimalist aesthetic"],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "sadka-garya",
    title: "Sadka Garya Community Platform",
    category: ["Educational Projects", "Web Development"],
    summary: "A community giving and charitable initiative web interface built with modern accessible design.",
    description: "Designed for social initiatives and charitable outreach with transparent project showcases and clean navigation.",
    image: "imag/project-screenshots/sadka-garya.png",
    liveUrl: "https://mohamed249k.github.io/sadka-garya/",
    githubUrl: "",
    year: 2026,
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    highlights: ["Community outreach showcase", "Accessible layout structure", "Mobile-optimized design"],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "path-of-light",
    title: "Path of Light Educational Portal",
    category: ["Educational Projects", "Web Development"],
    summary: "An educational platform focusing on structured knowledge access and readable articles.",
    description: "A clean typography-focused content platform delivering structured educational modules and articles.",
    image: "imag/project-screenshots/path-of-light.png",
    liveUrl: "https://mohamed249k.github.io/Path-of-Light/",
    githubUrl: "",
    year: 2026,
    technologies: ["HTML5", "CSS3", "JavaScript", "Content Layout"],
    highlights: ["Reading-first typography", "Chapter navigation", "Accessible layout"],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "dua-finder",
    title: "Dua Finder & Daily Supplications",
    category: ["Educational Projects", "Tools & Productivity"],
    summary: "A reference app for categorized daily supplications with search and bookmarking.",
    description: "Searchable reference tool organizing texts by category with copy-to-clipboard functionality.",
    image: "imag/project-screenshots/dua-finder.png",
    liveUrl: "https://mohamed249k.github.io/Dua-Finder/",
    githubUrl: "",
    year: 2026,
    technologies: ["HTML5", "CSS3", "JavaScript", "Search Filtering"],
    highlights: ["Category indexing", "Quick search functionality", "Mobile responsive view"],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "bookmarks-efficiently",
    title: "Bookmarks Efficiently",
    category: ["Tools & Productivity", "Web Development"],
    summary: "A browser-based bookmark manager for organizing frequently referenced links.",
    description: "Productivity utility designed to categorize URLs with custom tags and rapid search.",
    image: "imag/project-screenshots/bookmarks-efficiently.png",
    liveUrl: "https://mohamed249k.github.io/bookmarks-efficiently/",
    githubUrl: "",
    year: 2026,
    technologies: ["HTML5", "CSS3", "JavaScript", "LocalStorage"],
    highlights: ["Tag-based link organization", "Instant URL filtering", "Local persistence"],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "password-generator",
    title: "Secure Password Generator",
    category: ["Tools & Productivity", "Cybersecurity & Systems"],
    summary: "A customizable cryptographic password generator with entropy strength rating.",
    description: "Focused cybersecurity utility that creates secure pseudo-random passwords based on length and character sets.",
    image: "imag/project-screenshots/password-generator.png",
    liveUrl: "https://mohamed249k.github.io/Password-Generator/",
    githubUrl: "",
    year: 2026,
    technologies: ["HTML5", "CSS3", "JavaScript", "Security Utility"],
    highlights: ["Custom length and symbol toggles", "Password entropy meter", "One-click copy to clipboard"],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "ceremonial-touch",
    title: "Ceremonial Touch Event Agency",
    category: ["Web Development", "UI/UX & Interactive Experiences"],
    summary: "A luxury event planning landing page with portfolio showcase and inquiry form.",
    description: "A commercial agency website tailored for wedding and celebration planners with elegant aesthetic layout.",
    image: "imag/project-screenshots/ceremonial-touch.png",
    liveUrl: "https://elmohammady.github.io/CEREMONIAL-TOUCH1/",
    githubUrl: "",
    year: 2026,
    technologies: ["HTML5", "CSS3", "JavaScript", "Branding Design"],
    highlights: ["Hero video integration", "Package comparison cards", "Inquiry booking modal"],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "tadabbur",
    title: "Tadabbur — Quran & Tafsir Studio (تَدَبُّر)",
    category: ["Islamic Applications", "Educational Projects", "Web Development"],
    summary: "An Arabic RTL Quran reading and tafsir study web app featuring Uthmani script (Tanzil v1.1), Al-Muyassar & Ibn Kathir tafsir, offline packages, and a deterministic local assistant.",
    description: "Tadabbur (تَدَبُّر) is a calm, Sadaqah Jariyah web application for reading and contemplating the Holy Quran in authentic Uthmani script (Tanzil v1.1 — 114 surahs, 6,236 ayahs). It includes ayah-range navigation, a dedicated Tafsir Studio supporting Al-Muyassar (King Fahd Complex v1.0.0) and Ibn Kathir (Dar Ibn Hazm v1.2.0) with verifiable offline package management, a deterministic local Quranic search assistant (no generative AI), local bookmarks, and light/dark reading modes.",
    image: "imag/project-screenshots/tadabbur.png",
    liveUrl: "https://mohamed249k.github.io/TADABBUR/",
    githubUrl: "",
    year: 2026,
    technologies: ["HTML5", "CSS3", "JavaScript", "RTL Arabic UI", "Offline Storage", "Tanzil Uthmani Text", "Responsive UI"],
    highlights: [
      "Full Holy Quran in authentic Uthmani script (Tanzil v1.1: 114 surahs, 6,236 ayahs) with ayah-range controls",
      "Tafsir Studio supporting Al-Muyassar (v1.0.0) and Ibn Kathir (v1.2.0) with transparent offline package verification",
      "Deterministic local Quranic Assistant (no generative AI) plus per-ayah copy, save, and study actions",
      "Local bookmarks (المحفوظات), mobile-friendly bottom navigation bar, dark/light themes, and clean Arabic typography"
    ],
    featured: false,
    source: "curated"
  },
  {
    id: "personal-portfolio-website",
    title: "MK Dev Portfolio (V2)",
    category: ["Web Development", "UI/UX & Interactive Experiences"],
    summary: "Prior iteration of Mohamed Karam's personal portfolio website.",
    description: "Earlier portfolio release highlighting foundational front-end design, project catalogs, and skill matrices.",
    image: "imag/project-screenshots/personal-portfolio-website.png",
    liveUrl: "https://mohamed249k.github.io/MyWebsite2/",
    githubUrl: "",
    year: 2025,
    technologies: ["HTML5", "CSS3", "JavaScript", "Portfolio UX"],
    highlights: ["Personal brand presentation", "Responsive layout", "Project showcases"],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "dashboard",
    title: "Metrics & Analytics Dashboard",
    category: ["Web Development", "Tools & Productivity"],
    summary: "A modular business dashboard visualizing revenue, visitor activity, and order statistics.",
    description: "Front-end dashboard template highlighting chart widgets, KPI metrics, and tabular reports.",
    image: "imag/project-screenshots/dashboard.png",
    liveUrl: "https://mohamed249k.github.io/Dash-board/",
    githubUrl: "",
    year: 2025,
    technologies: ["HTML5", "CSS3", "JavaScript", "Charts"],
    highlights: ["KPI summary cards", "Responsive data table", "Clean interface structure"],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "photo-edit",
    title: "Photo Edit Web Utility",
    category: ["Tools & Productivity", "Web Development"],
    summary: "A lightweight canvas-based photo editor for browser image adjustments.",
    description: "Browser tool offering brightness, contrast, grayscale filters, cropping, and instant PNG download.",
    image: "imag/project-screenshots/photo-edit.png",
    liveUrl: "https://mohamed249k.github.io/Photo-Edit/",
    githubUrl: "",
    year: 2025,
    technologies: ["HTML5", "CSS3", "JavaScript", "Canvas API"],
    highlights: ["Real-time slider filter adjustments", "HTML5 canvas processing", "Direct export to PNG"],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "interactive-quiz-app",
    title: "Interactive General Knowledge Quiz",
    category: ["Educational Projects", "Web Development"],
    summary: "A compact quiz platform with multiple-choice questions, progress indicator, and score metrics.",
    description: "Compact web application for general trivia quizzes with interactive question steps and score review.",
    image: "imag/project-screenshots/interactive-quiz-app.png",
    liveUrl: "https://mohamed249k.github.io/Interactive-Quiz-/",
    githubUrl: "",
    year: 2025,
    technologies: ["HTML5", "CSS3", "JavaScript", "Quiz Logic"],
    highlights: ["Question progression flow", "Instant feedback on selection", "Score summary review"],
    featured: false,
    source: "projects-hub"
  },
  {
    id: "portfolio-builder-tool",
    title: "Portfolio Builder Tool with Live Preview",
    category: ["Tools & Productivity", "Web Development"],
    summary: "A web utility enabling users to generate simple portfolio layouts with live preview.",
    description: "Interactive builder tool allowing users to input bio information, projects, and contact data with instant rendered preview.",
    image: "imag/project-screenshots/portfolio-builder-tool.png",
    liveUrl: "https://mohamed249k.github.io/Portfolio-Tool-with-Live-Preview/",
    githubUrl: "",
    year: 2025,
    technologies: ["HTML5", "CSS3", "JavaScript", "Live Preview"],
    highlights: ["Form input to preview data binding", "Template selection", "Exportable code concept"],
    featured: false,
    source: "projects-hub"
  }
];

// ==========================================================================
// 3. APPLICATION STATE MANAGEMENT
// ==========================================================================
const projectState = {
  filter: "all",
  sort: "featured",
  search: "",
  browseAllMode: false,
  visibleArchiveCount: 6,
  isArchiveExpanded: false,
  autoExpandedForQuery: false,
  autoExpandedForKey: null,
  manualCollapseForKey: null,
  prevArchiveExpanded: false,
};

const modalState = {
  activeModalId: null,
  lastFocused: null,
  projectList: [],
  projectIndex: -1,
  certIndex: -1,
  isSwitching: false,
};

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

// ==========================================================================
// 4. UTILITIES & HELPERS
// ==========================================================================
function normalizeCategories(project) {
  return Array.isArray(project.category) ? project.category : [project.category];
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getProjectImage(project) {
  return project.image;
}

function getOptimizedImage(rel) {
  if (!rel || !rel.startsWith("imag/")) return "";
  const safe = rel.slice(5).replace(/\//g, "__").replace(/\.[^.]+$/, "");
  return `imag/optimized/${safe}.webp`;
}

function pictureMarkup(src, alt, { className = "", loading = "lazy", width = 640, height = 400 } = {}) {
  const webp = getOptimizedImage(src);
  const cls = className ? ` class="${escapeHtml(className)}"` : "";
  const dims = `${width ? ` width="${width}"` : ""}${height ? ` height="${height}"` : ""}`;
  return `
    <picture>
      ${webp ? `<source srcset="${escapeHtml(webp)}" type="image/webp" />` : ""}
      <img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}"${cls}${dims} loading="${loading}" decoding="async" />
    </picture>
  `;
}

function getProjectPrimaryCategory(project) {
  const categories = normalizeCategories(project);
  return categories[0] || "Other";
}

function formatIndex(num) {
  return String(num).padStart(2, "0");
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("mkToast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  window.requestAnimationFrame(() => toast.classList.add("is-visible"));
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
    window.setTimeout(() => {
      toast.hidden = true;
    }, 240);
  }, 2400);
}

async function copyText(text, label = "Text") {
  let ok = false;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      ok = true;
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      ok = Boolean(document.execCommand && document.execCommand("copy"));
      document.body.removeChild(ta);
    }
  } catch (err) {
    ok = false;
  }
  showToast(ok ? `${label} copied to clipboard` : `Clipboard unavailable — select ${label.toLowerCase()} manually`);
  return ok;
}

// Comparison-only normalization: strips Arabic diacritics, tatweel, extra spaces, and case
function normalizeSearchText(str) {
  return String(str ?? "")
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, "")
    .replace(/\u0640/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function projectMatchesSearch(project, query) {
  const normQ = normalizeSearchText(query);
  if (!normQ) return true;
  const searchable = normalizeSearchText(
    [
      project.id,
      project.title,
      project.summary,
      project.description,
      normalizeCategories(project).join(" "),
      project.technologies.join(" "),
    ].join(" ")
  );
  return searchable.includes(normQ);
}

function projectMatchesFilter(project) {
  if (projectState.filter === "all") return true;
  return normalizeCategories(project).includes(projectState.filter);
}

function sortProjects(list) {
  const sorted = [...list];
  switch (projectState.sort) {
    case "newest":
      return sorted.sort((a, b) => (Number(b.year) || 0) - (Number(a.year) || 0));
    case "oldest":
      return sorted.sort((a, b) => (Number(a.year) || 0) - (Number(b.year) || 0));
    case "az":
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    case "featured":
    default:
      return sorted.sort((a, b) => {
        if (b.featured !== a.featured) return Number(b.featured) - Number(a.featured);
        return (Number(b.year) || 0) - (Number(a.year) || 0);
      });
  }
}

function getFilteredProjects() {
  const query = normalizeSearchText(projectState.search);
  return sortProjects(
    projectData.filter((project) => projectMatchesFilter(project) && projectMatchesSearch(project, query))
  );
}

// ==========================================================================
// 5. RENDERING FUNCTIONS
// ==========================================================================
function renderProjectStats() {
  const total = projectData.length;
  const featuredCount = projectData.filter((p) => p.featured).length;
  const techCount = new Set(projectData.flatMap((p) => p.technologies)).size;
  const categoryCount = new Set(projectData.flatMap((p) => normalizeCategories(p))).size;

  const totalEl = document.getElementById("projectTotalCount");
  const featuredEl = document.getElementById("projectFeaturedCount");
  const techEl = document.getElementById("projectTechCount");
  const catEl = document.getElementById("projectCategoryCount");

  if (totalEl) totalEl.textContent = String(total);
  if (featuredEl) featuredEl.textContent = String(featuredCount);
  if (techEl) techEl.textContent = String(techCount);
  if (catEl) catEl.textContent = String(categoryCount);

  const browseBtnCount = document.getElementById("browseAllCount");
  if (browseBtnCount) browseBtnCount.textContent = String(total);
}

// ==========================================================================
// 5B. EDITORIAL FEATURED PRODUCT STORIES (PHASE 4B — 6 FULL-WIDTH SCENES)
// ==========================================================================
const STORY_META = {
  "kemet-digital": {
    num: "01",
    kicker: "Geography & Heritage Explorer",
    layout: "story-opening",
    benefit: "Turns ancient Egypt monuments, dynasties, and museum artifacts into a guided spatial exploration experience.",
    detailNote: "Contour opens onto the real landing view and geographic exploration action.",
    visualType: "kemet",
  },
  "mk-caf-app": {
    num: "02",
    kicker: "Specialty Café Storefront",
    layout: "story-media-left",
    benefit: "Pairs live menu browsing with client-side cart totals, validation, and receipt tracking (#MK0000) in browser storage.",
    detailNote: "Captured item: Signature Latte — EGP 85 (from real storefront capture).",
    visualType: "cafe",
  },
  ma3arf: {
    num: "03",
    kicker: "Islamic Knowledge · Web & Google Play",
    layout: "story-media-right",
    benefit: "Delivers an offline, ad-free Arabic RTL quiz experience with challenge and quiet learning modes on web and Android.",
    detailNote: "Quiz customization screen in Arabic RTL order — distinct from the Process sequence.",
    visualType: "ma3arf",
  },
  "yam-seafood-mobile": {
    num: "04",
    kicker: "Flutter Mobile Architecture & Web Storefront",
    layout: "story-yam",
    benefit: "Documents a Flutter & Dart MultiProvider storefront with an Android release APK (53.5 MB) and live responsive web storefront.",
    detailNote: "Web storefront preview shown — authentic Flutter app screenshots are not included locally.",
    visualType: "yam",
  },
  "smart-file-manager": {
    num: "05",
    kicker: "Desktop-Style Web Workspace",
    layout: "story-wide",
    benefit: "Organizes virtual files with nested folders, breadcrumbs, tags, search, sorting, and a persistent preview sidebar.",
    detailNote: "Pulls back from an individual tagged file (Project Plan.js) to the full desktop workspace.",
    visualType: "files",
  },
  "shaban-fish-project": {
    num: "06",
    kicker: "Independent Client Delivery · Alexandria",
    layout: "story-closing",
    benefit: "Delivers a bilingual seafood restaurant website with category menus, gallery photography, and table reservation UX.",
    detailNote: "Static showcase capture — no form, booking, or order is submitted from this page.",
    visualType: "restaurant",
  },
};

function buildStoryVisual(project, meta) {
  switch (meta.visualType) {
    case "kemet":
      return `
        <div class="story-media-frame story-frame-kemet">
          <div class="story-img-stage">
            ${pictureMarkup(project.image, "Kemet Digital ancient Egypt interactive explorer landing view", { loading: "eager", className: "story-img story-img-kemet" })}
            <svg class="story-contour-svg" viewBox="0 0 800 500" fill="none" preserveAspectRatio="none" aria-hidden="true">
              <path d="M-40 380 C160 300, 290 420, 480 280 C620 180, 720 220, 840 120" stroke="currentColor" stroke-width="1.2" />
              <path d="M-40 330 C140 240, 310 360, 500 220 C640 120, 730 160, 840 70" stroke="currentColor" stroke-width="0.9" opacity="0.65" />
              <path d="M-40 430 C180 350, 270 460, 470 330 C610 230, 730 270, 840 175" stroke="currentColor" stroke-width="0.9" opacity="0.5" />
              <circle cx="545" cy="398" r="10" stroke="currentColor" stroke-width="1.5" />
            </svg>
          </div>
          <span class="story-visual-tag">Real capture · Geographic entry</span>
        </div>
      `;
    case "cafe":
      return `
        <div class="story-media-frame story-frame-cafe">
          <div class="story-img-stage">
            ${pictureMarkup(project.image, "MK-Caf Web Application showing Signature Latte EGP 85", { loading: "lazy", className: "story-img story-img-cafe" })}
          </div>
          <div class="story-receipt-strip" aria-label="Documented storefront receipt preview">
            <div class="receipt-head">
              <span>MENU ITEM CAPTURED</span>
              <span>CLIENT STATE</span>
            </div>
            <div class="receipt-line">
              <strong>Signature Latte</strong>
              <span>EGP 85</span>
            </div>
            <p class="receipt-foot">Supports cart totals, validation &amp; receipt ID (#MK0000) in localStorage.</p>
          </div>
        </div>
      `;
    case "ma3arf":
      return `
        <div class="story-media-frame story-frame-ma3arf">
          <div class="story-ma3arf-stack" dir="rtl">
            <div class="story-img-stage story-ma3arf-web">
              ${pictureMarkup("imag/arch-showcase/ma3arf-web-quiz.png", "Ma3arf Arabic RTL quiz setup screen showing challenge and learning modes", { loading: "lazy", className: "story-img story-img-ma3arf-web" })}
            </div>
            <div class="story-ma3arf-phone">
              ${pictureMarkup("imag/arch-showcase/ma3arf-mobile-quiz.png", "Ma3arf mobile quiz customization view in Arabic RTL", { loading: "lazy", className: "story-img story-img-ma3arf-phone" })}
            </div>
          </div>
          <span class="story-visual-tag">Arabic RTL quiz setup · Web &amp; mobile views</span>
        </div>
      `;
    case "yam":
      return `
        <div class="story-media-frame story-frame-yam">
          <div class="story-yam-pair">
            <div class="story-yam-col">
              <div class="story-yam-device">
                ${pictureMarkup("imag/arch-showcase/yam-mobile-product.png", "YAM Seafood responsive web storefront product page for Local Gazzaz Shrimp", { loading: "lazy", className: "story-img story-img-yam" })}
              </div>
              <span class="story-honesty-badge">Web storefront preview</span>
            </div>
            <div class="story-yam-schematic" aria-label="Documented mobile architecture overview">
              <span class="schem-eyebrow">Documented mobile architecture</span>
              <p class="schem-disclaimer">Conceptual label only — not a Flutter app screenshot</p>
              <ul class="schem-layers">
                <li><strong>UI Layer</strong><span>Flutter &amp; Dart · AR/EN RTL</span></li>
                <li><strong>State Layer</strong><span>MultiProvider (cart &amp; locale)</span></li>
                <li><strong>Data Layer</strong><span>Async repository &amp; local cache</span></li>
                <li><strong>Build Target</strong><span>Android release APK (53.5 MB)</span></li>
              </ul>
            </div>
          </div>
        </div>
      `;
    case "files":
      return `
        <div class="story-media-frame story-frame-files">
          <div class="story-layer-crumbs" aria-hidden="true">
            <span>This PC</span>
            <i class="fas fa-chevron-right"></i>
            <span>My Drive</span>
            <i class="fas fa-chevron-right"></i>
            <strong>Project Plan.js</strong>
          </div>
          <div class="story-img-stage">
            ${pictureMarkup("imag/prim3.png", "Smart File Manager desktop workspace showing folders, tags, search and details sidebar", { loading: "lazy", className: "story-img story-img-files" })}
          </div>
          <span class="story-visual-tag">Real capture · Desktop workspace &amp; tagged items</span>
        </div>
      `;
    case "restaurant":
    default:
      return `
        <div class="story-media-frame story-frame-restaurant">
          <div class="story-img-stage">
            ${pictureMarkup("imag/prim7.png", "Asmak Shaaban Alexandria seafood restaurant website showing fresh seafood display and reservation button", { loading: "lazy", className: "story-img story-img-restaurant" })}
          </div>
          <span class="story-visual-tag">Client delivery · Bilingual menu &amp; table booking UI</span>
        </div>
      `;
  }
}

function projectStoryMarkup(project, index = 0) {
  const meta = STORY_META[project.id] || {
    num: formatIndex(index + 1),
    kicker: getProjectPrimaryCategory(project),
    layout: index % 2 === 0 ? "story-media-left" : "story-media-right",
    benefit: project.summary,
    detailNote: "",
    visualType: "default",
  };
  const isMobileApp = normalizeCategories(project).includes("Mobile Applications");
  const hasPlayStore = typeof project.playStoreUrl === "string" && project.playStoreUrl.startsWith("http");
  const liveLabel = hasPlayStore
    ? "Explore Web App"
    : isMobileApp
      ? "Live Storefront (Web)"
      : "Live Demo";

  return `
    <article class="project-story ${meta.layout}" data-project-id="${escapeHtml(project.id)}" data-story-index="${meta.num}" aria-label="${escapeHtml(project.title)}">
      <div class="story-visual-col">
        ${buildStoryVisual(project, meta)}
      </div>
      <div class="story-copy-col">
        <div class="story-meta-row">
          <span class="story-num">${meta.num}</span>
          <span class="story-kicker">${escapeHtml(meta.kicker)}</span>
        </div>
        <h3 class="story-title">${escapeHtml(project.title)}</h3>
        <p class="story-benefit">${escapeHtml(meta.benefit)}</p>
        ${meta.detailNote ? `<p class="story-note">${escapeHtml(meta.detailNote)}</p>` : ""}
        <div class="story-tech-line" aria-label="Documented technologies">
          ${project.technologies.slice(0, 4).map((t) => `<span>${escapeHtml(t)}</span>`).join("")}
        </div>
        <div class="story-actions">
          <button type="button" class="btn btn-primary story-action-btn project-open-trigger" data-project-id="${escapeHtml(project.id)}">
            <span>View details</span>
            <i class="fas fa-arrow-right" aria-hidden="true"></i>
          </button>
          ${
            project.liveUrl
              ? `<a href="${escapeHtml(project.liveUrl)}" class="btn btn-gold-outline story-action-btn" target="_blank" rel="noopener noreferrer">
                   <span>${liveLabel}</span>
                   <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
                 </a>`
              : ""
          }
          ${
            hasPlayStore
              ? `<a href="${escapeHtml(project.playStoreUrl)}" class="btn btn-outline story-action-btn" target="_blank" rel="noopener noreferrer">
                   <i class="fab fa-google-play" aria-hidden="true"></i>
                   <span>Google Play</span>
                 </a>`
              : ""
          }
        </div>
      </div>
    </article>
  `;
}

function setArchiveExpanded(expanded, { emit = true } = {}) {
  projectState.isArchiveExpanded = expanded;
  const archiveWrapper = document.getElementById("projectArchiveSectionWrapper");
  const toggleBtn = document.getElementById("toggleArchiveSectionBtn");

  // Move focus out to visible toggle before collapsing if focus sits inside the wrapper
  if (!expanded && archiveWrapper && archiveWrapper.contains(document.activeElement)) {
    toggleBtn?.focus({ preventScroll: true });
  }

  if (archiveWrapper) {
    archiveWrapper.classList.toggle("is-open", expanded);
    archiveWrapper.setAttribute("aria-hidden", expanded ? "false" : "true");
    archiveWrapper.inert = !expanded;
  }
  if (toggleBtn) {
    toggleBtn.setAttribute("aria-expanded", expanded ? "true" : "false");
    const icon = toggleBtn.querySelector("i");
    const label = toggleBtn.querySelector("span");
    if (icon) icon.className = expanded ? "fas fa-chevron-up" : "fas fa-chevron-down";
    if (label) {
      label.textContent = expanded ? "Collapse Archive Grid" : "Browse Complete Archive Grid";
    }
  }
  if (emit) {
    window.dispatchEvent(new CustomEvent("mk:layoutchange"));
  }
}

function projectCardMarkup(project, index = 0) {
  const primaryCategory = getProjectPrimaryCategory(project);
  const yearLabel = project.year ? String(project.year) : "2027";
  const isMobileApp = normalizeCategories(project).includes("Mobile Applications");
  const hasPlayStore = typeof project.playStoreUrl === "string" && project.playStoreUrl.startsWith("http");
  const frameNum = formatIndex(index + 1);
  const imgSrc =
    project.id === "yam-seafood-mobile"
      ? "imag/arch-showcase/yam-mobile-product.png"
      : getProjectImage(project);

  return `
    <article class="project-card spotlight-card tilt-card ${project.featured ? "is-featured" : ""}" data-project-id="${escapeHtml(project.id)}" data-tilt-max="2.6" aria-label="${escapeHtml(project.title)}">
      <div class="project-frame-bar">
        <span class="frame-code"><span class="idx-hash">#</span> ${project.featured ? "PRIME" : "ARC"} ${frameNum} · ${escapeHtml(yearLabel)}</span>
        ${project.featured ? '<span class="frame-prime"><i class="fas fa-diamond" aria-hidden="true"></i> FEATURED</span>' : `<span>${escapeHtml(project.technologies[0] || "WEB")}</span>`}
      </div>

      <div class="project-thumb project-open-trigger${project.id === "yam-seafood-mobile" ? " is-portrait-preview" : ""}" data-project-id="${escapeHtml(project.id)}" data-cursor="VIEW">
        <span class="corner-tick tl" aria-hidden="true"></span>
        <span class="corner-tick tr" aria-hidden="true"></span>
        <span class="corner-tick bl" aria-hidden="true"></span>
        <span class="corner-tick br" aria-hidden="true"></span>
        ${pictureMarkup(imgSrc, `${project.title} preview`, { loading: "lazy" })}
        <div class="project-thumb-shade" aria-hidden="true"></div>
        <div class="project-overlay-badge">
          <span class="category-pill ${isMobileApp ? "mobile-pill" : ""}">${escapeHtml(primaryCategory)}</span>
        </div>
      </div>

      <div class="project-body">
        <h3 class="project-title">
          <button type="button" class="project-title-btn project-open-trigger" data-project-id="${escapeHtml(project.id)}">
            <span>${escapeHtml(project.title)}</span>
            <i class="fas fa-arrow-up-right-from-square title-icon" aria-hidden="true"></i>
          </button>
        </h3>
        <p class="project-summary">${escapeHtml(project.summary)}</p>

        <div class="tech-tags" aria-label="Technologies used">
          ${project.technologies
            .slice(0, 4)
            .map((tech) => `<span>${escapeHtml(tech)}</span>`)
            .join("")}
          ${project.technologies.length > 4 ? `<span class="tech-more">+${project.technologies.length - 4}</span>` : ""}
        </div>

        <div class="project-actions">
          ${
            project.liveUrl
              ? `
            <a class="btn-action btn-live" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Open web app for ${escapeHtml(project.title)}">
              <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
              <span>${hasPlayStore ? "Explore Web App" : isMobileApp ? "Live Storefront (Web)" : "Live Demo"}</span>
            </a>
          `
              : ""
          }
          ${
            hasPlayStore
              ? `
            <a class="btn-action btn-playstore" href="${escapeHtml(project.playStoreUrl)}" target="_blank" rel="noopener noreferrer" aria-label="View ${escapeHtml(project.title)} on Google Play">
              <i class="fab fa-google-play" aria-hidden="true"></i>
              <span>Google Play</span>
            </a>
          `
              : ""
          }
          ${
            project.githubUrl
              ? `
            <a class="btn-action btn-code" href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" aria-label="View source code on GitHub">
              <i class="fab fa-github" aria-hidden="true"></i>
              <span>Code</span>
            </a>
          `
              : ""
          }
          <button class="btn-action btn-details project-details-btn project-open-trigger" type="button" data-project-id="${escapeHtml(project.id)}" aria-label="View complete details for ${escapeHtml(project.title)}">
            <i class="fas fa-circle-info" aria-hidden="true"></i>
            <span>Details</span>
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderFilterStatus(featuredCount, archiveCount) {
  const statusEl = document.getElementById("projectFilterStatus");
  if (!statusEl) return;

  const isFiltering = projectState.filter !== "all" || projectState.search.trim().length > 0;
  if (!isFiltering) {
    statusEl.hidden = true;
    statusEl.innerHTML = "";
    return;
  }

  const total = featuredCount + archiveCount;
  const parts = [];
  if (projectState.filter !== "all") parts.push(`category: "${projectState.filter}"`);
  if (projectState.search.trim()) parts.push(`search: "${projectState.search.trim()}"`);

  const summary =
    total === 0
      ? `0 projects matched ${parts.join(" · ")}`
      : `Showing ${total} matching project${total === 1 ? "" : "s"} (${featuredCount} featured · ${archiveCount} archive) for ${parts.join(" · ")}`;

  statusEl.hidden = false;
  statusEl.innerHTML = `
    <span>${escapeHtml(summary)}</span>
    <button type="button" class="filter-status-reset" id="resetStatusFiltersBtn">Reset Filters</button>
  `;
}

function renderFeaturedProjects(filtered, { animate = false } = {}) {
  const container = document.getElementById("featuredProjectsGrid");
  const badge = document.getElementById("featuredMatchBadge");
  const browseBanner = document.getElementById("browseAllBanner");
  if (!container) return;

  const isGlobalSorted = projectState.sort !== "featured" && projectState.filter === "all";
  const isEditorialDefault =
    !projectState.browseAllMode &&
    projectState.filter === "all" &&
    projectState.search.trim().length === 0 &&
    projectState.sort === "featured";

  const featured = isGlobalSorted ? filtered : filtered.filter((p) => p.featured);
  const archive = isGlobalSorted ? [] : filtered.filter((p) => !p.featured);

  // Toggle between bounded 7-chapter sticky stage and compact results/browse grid
  window.MKCinema?.setResultsMode(!isEditorialDefault);
  container.hidden = isEditorialDefault;
  container.classList.remove("is-editorial-mode");
  if (browseBanner) browseBanner.hidden = !projectState.browseAllMode;

  if (badge) {
    badge.textContent = isEditorialDefault
      ? `${featured.length} Product Stories`
      : isGlobalSorted
        ? `${filtered.length} Sorted Projects`
        : `${featured.length} Featured Matched`;
  }

  if (isEditorialDefault) {
    container.innerHTML = "";
    window.dispatchEvent(new CustomEvent("mk:projectsrendered", { detail: { container: null } }));
    return;
  }

  if (!featured.length) {
    const msg =
      archive.length > 0
        ? `No featured projects match this filter — ${archive.length} matching project${archive.length === 1 ? " has" : "s have"} been expanded in the archive below.`
        : "No projects match your current search or category filter.";
    container.innerHTML = `
      <div class="project-empty" role="status" aria-live="polite">
        <i class="fas fa-${archive.length > 0 ? "layer-group" : "search"}" aria-hidden="true"></i>
        <p>${escapeHtml(msg)}</p>
        ${
          archive.length > 0
            ? '<a href="#projectArchiveSectionWrapper" class="btn btn-outline btn-small">Jump to Matching Archive</a>'
            : '<button type="button" class="btn btn-outline btn-small" id="resetProjectFilters">Reset Filters</button>'
        }
      </div>
    `;
    return;
  }

  container.innerHTML = featured.map((p, idx) => projectCardMarkup(p, idx)).join("");

  window.dispatchEvent(new CustomEvent("mk:projectsrendered", { detail: { container: animate ? container : null } }));
  if (!animate) window.MKMotion?.refresh();
}

function renderArchiveProjects(filtered, { animate = false } = {}) {
  const container = document.getElementById("projectArchiveGrid");
  const countEl = document.getElementById("projectArchiveCount");
  const loadMoreBtn = document.getElementById("loadMoreArchiveBtn");
  if (!container) return;

  const isGlobalSorted = projectState.sort !== "featured" && projectState.filter === "all";
  const archive = isGlobalSorted ? [] : filtered.filter((p) => !p.featured);
  if (countEl) countEl.textContent = String(archive.length);

  if (!archive.length) {
    container.innerHTML = isGlobalSorted
      ? `<p class="archive-empty-note">All ${filtered.length} matching projects are displayed in global sorted order above.</p>`
      : `<p class="archive-empty-note">All matching projects are currently displayed in the featured showcase above.</p>`;
    if (loadMoreBtn) loadMoreBtn.style.display = "none";
    return;
  }

  const visible = archive.slice(0, projectState.visibleArchiveCount);
  container.innerHTML = visible.map((p, idx) => projectCardMarkup(p, idx)).join("");

  if (loadMoreBtn) {
    const remaining = archive.length - visible.length;
    loadMoreBtn.style.display = remaining <= 0 ? "none" : "inline-flex";
    const span = loadMoreBtn.querySelector("span");
    if (span) span.textContent = `Load More Projects (${remaining} left)`;
  }

  window.dispatchEvent(new CustomEvent("mk:projectsrendered", { detail: { container: animate ? container : null } }));
  if (!animate) window.MKMotion?.refresh();
}

let searchDebounceTimer = null;
let searchDebounceSeq = 0;

function cancelPendingSearch() {
  searchDebounceSeq++;
  if (searchDebounceTimer !== null) {
    window.clearTimeout(searchDebounceTimer);
    searchDebounceTimer = null;
  }
}

function getActiveFilterKey() {
  return `${projectState.filter}|${projectState.search.trim().toLowerCase()}`;
}

function resetAllFilters({ restoreFocus = false, keepBrowseMode = false } = {}) {
  cancelPendingSearch();
  projectState.filter = "all";
  projectState.search = "";
  projectState.sort = "featured";
  if (!keepBrowseMode) projectState.browseAllMode = false;
  projectState.visibleArchiveCount = 6;
  projectState.manualCollapseForKey = null;

  const searchInput = document.getElementById("projectSearch");
  const clearBtn = document.getElementById("clearSearchBtn");
  const sortSelect = document.getElementById("projectSort");
  if (searchInput) searchInput.value = "";
  if (clearBtn) clearBtn.hidden = true;
  if (sortSelect) sortSelect.value = "featured";

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    const isAll = btn.dataset.filter === "all";
    btn.classList.toggle("active", isAll);
    btn.setAttribute("aria-selected", isAll ? "true" : "false");
  });

  if (projectState.autoExpandedForQuery && !keepBrowseMode) {
    const restoreExpanded = Boolean(projectState.prevArchiveExpanded);
    projectState.autoExpandedForQuery = false;
    projectState.autoExpandedForKey = null;
    projectState.prevArchiveExpanded = false;
    setArchiveExpanded(restoreExpanded, { emit: false });
  }

  updateProjectView({ animate: true });
  if (restoreFocus && searchInput) searchInput.focus();
}

function updateProjectView({ animate = false } = {}) {
  const filtered = getFilteredProjects();
  const isGlobalSorted = projectState.sort !== "featured" && projectState.filter === "all";
  const featured = isGlobalSorted ? filtered : filtered.filter((p) => p.featured);
  const archive = isGlobalSorted ? [] : filtered.filter((p) => !p.featured);
  const isFiltering = projectState.filter !== "all" || projectState.search.trim().length > 0 || projectState.browseAllMode || projectState.sort !== "featured";
  const key = getActiveFilterKey();

  // Auto-expand archive for archive-only, mixed category filters, Browse All 42, or sorting
  if (isFiltering && archive.length > 0) {
    if (projectState.autoExpandedForKey !== key) {
      if (!projectState.autoExpandedForQuery) {
        projectState.prevArchiveExpanded = Boolean(projectState.isArchiveExpanded);
      }
      projectState.autoExpandedForKey = key;
      projectState.manualCollapseForKey = null;
    }
    if (projectState.manualCollapseForKey !== key && !projectState.isArchiveExpanded) {
      projectState.autoExpandedForQuery = true;
      setArchiveExpanded(true, { emit: false });
    }
  } else if (!isFiltering && projectState.autoExpandedForQuery) {
    const restoreExpanded = Boolean(projectState.prevArchiveExpanded);
    projectState.autoExpandedForQuery = false;
    projectState.autoExpandedForKey = null;
    projectState.manualCollapseForKey = null;
    projectState.prevArchiveExpanded = false;
    setArchiveExpanded(restoreExpanded, { emit: false });
  } else if (!isFiltering) {
    projectState.autoExpandedForKey = null;
    projectState.manualCollapseForKey = null;
  }

  renderProjectStats();
  renderFilterStatus(featured.length, archive.length);
  renderFeaturedProjects(filtered, { animate });
  renderArchiveProjects(filtered, { animate });
  if (animate) window.dispatchEvent(new CustomEvent("mk:layoutchange"));
}

// ==========================================================================
// 6. PROJECT MODAL INTERACTION (WITH SMOOTH PREV/NEXT TRANSITIONS)
// ==========================================================================
function renderProjectModalContent(project) {
  const primaryCategory = getProjectPrimaryCategory(project);
  const isMobileApp = normalizeCategories(project).includes("Mobile Applications");
  const hasPlayStore = typeof project.playStoreUrl === "string" && project.playStoreUrl.startsWith("http");
  const imgSrc =
    project.id === "yam-seafood-mobile"
      ? "imag/arch-showcase/yam-mobile-product.png"
      : getProjectImage(project);

  return `
    <div class="modal-media-wrapper${project.id === "yam-seafood-mobile" ? " is-portrait-preview" : ""}">
      ${pictureMarkup(imgSrc, `${project.title} ${project.id === "yam-seafood-mobile" ? "web storefront preview" : "full screenshot"}`, { className: "modal-project-img", loading: "eager" })}
      <div class="modal-media-pill">
        <span>${project.id === "yam-seafood-mobile" ? "Web storefront preview" : escapeHtml(primaryCategory)}</span>
        ${project.featured ? '<span class="modal-feat-tag">Prime Showcase</span>' : ""}
      </div>
    </div>

    <div class="modal-info-body">
      <div class="modal-title-area">
        <h3 id="modalTitle">${escapeHtml(project.title)}</h3>
        <span class="modal-year-tag">${escapeHtml(String(project.year || "2027"))}</span>
      </div>

      <p class="modal-lead-desc">${escapeHtml(project.description)}</p>

      <div class="modal-block">
        <h4><i class="fas fa-check-circle" aria-hidden="true"></i> Key Highlights &amp; Verified Features</h4>
        <ul class="modal-highlights-list">
          ${project.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
      </div>

      <div class="modal-block">
        <h4><i class="fas fa-code" aria-hidden="true"></i> Verified Technology Stack</h4>
        <div class="tech-tags modal-tags">
          ${project.technologies.map((t) => `<span>${escapeHtml(t)}</span>`).join("")}
        </div>
      </div>

      <div class="modal-footer-actions">
        ${
          project.liveUrl
            ? `
          <a class="btn btn-primary" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">
            <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
            <span>${hasPlayStore ? "Explore Web App" : isMobileApp ? "Explore Storefront / Demo" : "Open Live Project"}</span>
          </a>
        `
            : ""
        }
        ${
          hasPlayStore
            ? `
          <a class="btn btn-outline btn-playstore-modal" href="${escapeHtml(project.playStoreUrl)}" target="_blank" rel="noopener noreferrer">
            <i class="fab fa-google-play" aria-hidden="true"></i>
            <span>View on Google Play</span>
          </a>
        `
            : ""
        }
        ${
          project.githubUrl
            ? `
          <a class="btn btn-outline" href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer">
            <i class="fab fa-github" aria-hidden="true"></i>
            <span>Source Code</span>
          </a>
        `
            : ""
        }
        <button class="btn btn-ghost modal-close-action" type="button">Close</button>
      </div>
    </div>
  `;
}

function updateProjectModalNav() {
  const counter = document.getElementById("projectModalCounter");
  const prevBtn = document.getElementById("prevProjectBtn");
  const nextBtn = document.getElementById("nextProjectBtn");
  const total = modalState.projectList.length;
  const idx = modalState.projectIndex;

  if (counter) counter.textContent = `PROJECT ${formatIndex(idx + 1)} / ${formatIndex(total)}`;
  if (prevBtn) prevBtn.disabled = total <= 1;
  if (nextBtn) nextBtn.disabled = total <= 1;
}

function getCinemaChapterProjects() {
  const ids = Array.from(
    document.querySelectorAll("#projectsCinemaRunway .pc-chapter .project-open-trigger")
  )
    .map((el) => el.dataset.projectId)
    .filter(Boolean);
  const seen = new Set();
  const out = [];
  for (const id of ids) {
    if (seen.has(id)) continue;
    seen.add(id);
    const p = projectData.find((x) => x.id === id);
    if (p) out.push(p);
  }
  return out;
}

function openProjectModal(projectId, { context = "auto" } = {}) {
  let list;
  if (context === "cinema") {
    const cinemaList = getCinemaChapterProjects();
    list = cinemaList.some((p) => p.id === projectId) ? cinemaList : projectData;
  } else {
    const filtered = getFilteredProjects();
    list = filtered.some((p) => p.id === projectId) ? filtered : projectData;
  }
  const index = list.findIndex((p) => p.id === projectId);
  if (index === -1) return;

  modalState.projectList = list;
  modalState.projectIndex = index;

  const modal = document.getElementById("projectModal");
  const content = document.getElementById("projectModalContent");
  const panel = modal?.querySelector(".modal-panel");
  if (!modal || !content) return;

  content.innerHTML = renderProjectModalContent(list[index]);
  content.querySelector(".modal-close-action")?.addEventListener("click", () => closeModal("projectModal"));
  updateProjectModalNav();
  if (panel) panel.scrollTop = 0;

  openModal("projectModal");
}

function stepProjectModal(delta) {
  if (modalState.isSwitching || modalState.projectList.length <= 1) return;
  const content = document.getElementById("projectModalContent");
  const panel = document.querySelector("#projectModal .modal-panel");
  if (!content) return;

  const total = modalState.projectList.length;
  const nextIdx = (modalState.projectIndex + delta + total) % total;
  const cls = delta > 0 ? "is-switching-next" : "is-switching-prev";
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const swap = () => {
    modalState.projectIndex = nextIdx;
    content.innerHTML = renderProjectModalContent(modalState.projectList[nextIdx]);
    content.querySelector(".modal-close-action")?.addEventListener("click", () => closeModal("projectModal"));
    updateProjectModalNav();
    if (panel) panel.scrollTop = 0;
  };

  if (reduced) {
    swap();
    return;
  }

  modalState.isSwitching = true;
  content.classList.add(cls);
  window.setTimeout(() => {
    swap();
    content.classList.remove(cls);
    modalState.isSwitching = false;
  }, 170);
}

// ==========================================================================
// 7. CERTIFICATES EDITORIAL LIST & ZOOMABLE INSPECTOR (v5.4.2)
// ==========================================================================
const credState = { selected: 0, loadSeq: 0, zoom: 1, switchTimer: null };
const CRED_ZOOM_LEVELS = [1, 1.5, 2, 2.75];
const CERT_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const CERT_DISPLAY_TITLES = {
  "Front-end programming": "Front-End Programming",
  "Cyber security basics": "Cyber Security Basics",
};

function formatCertDisplayTitle(raw) {
  const key = String(raw || "");
  return CERT_DISPLAY_TITLES[key] || key;
}

function formatCertDurationShort(raw) {
  const m = String(raw || "").match(/(\d+)\s*Hours?(?:\s*,?\s*(\d+)\s*Minutes?)?/i);
  if (!m) return String(raw || "");
  return m[2] ? `${m[1]}h ${m[2]}m` : `${m[1]}h`;
}

function formatCertDateShort(raw) {
  const m = String(raw || "").match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!m) return String(raw || "");
  const mon = CERT_MONTHS[Number(m[2]) - 1];
  return mon ? `${Number(m[1])} ${mon} ${m[3]}` : String(raw || "");
}

function renderCertificates() {
  const container = document.getElementById("certificatesGrid");
  if (!container || !certificateData.length) return;

  container.innerHTML = certificateData
    .map((cert, index) => {
      const optSrc = getOptimizedImage(cert.image) || cert.image;
      const displayTitle = formatCertDisplayTitle(cert.title);
      const shortDur = formatCertDurationShort(cert.duration);
      const shortDate = formatCertDateShort(cert.date);
      return `
        <li class="cert-list-item" data-cert-item="${index}">
          <button
            type="button"
            class="cert-row"
            data-cert-idx="${index}"
          >
            <span class="cert-row-thumb">
              <img
                class="cert-thumb-img"
                src="${escapeHtml(optSrc)}"
                data-raw-src="${escapeHtml(cert.image)}"
                width="75"
                height="53"
                alt=""
                aria-hidden="true"
                decoding="async"
                loading="lazy"
              />
            </span>
            <span class="cert-row-main">
              <span class="cert-row-title">${escapeHtml(displayTitle)}</span>
              <span class="cert-row-mobile-date" aria-hidden="true">${escapeHtml(shortDate)}</span>
            </span>
            <span class="cert-row-duration">${escapeHtml(shortDur)}</span>
            <span class="cert-row-date">${escapeHtml(shortDate)}</span>
            <span class="cert-row-action" aria-hidden="true">
              <span class="cert-action-label">View</span>
              <i class="fas fa-magnifying-glass cert-action-icon"></i>
            </span>
          </button>
          <a class="cert-raw-fallback" href="${escapeHtml(cert.image)}" target="_blank" rel="noopener noreferrer" hidden>
            Open original: ${escapeHtml(displayTitle)}
          </a>
        </li>
      `;
    })
    .join("");

  container.querySelectorAll(".cert-row").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.certIdx);
      if (Number.isInteger(idx) && certificateData[idx]) openCertificateModal(idx);
    });
  });

  // Image error fallback: retry original file first, then show minimal icon + direct link
  container.querySelectorAll(".cert-thumb-img").forEach((img) => {
    img.addEventListener("error", () => {
      const rawSrc = img.dataset.rawSrc;
      if (rawSrc && img.dataset.retriedRaw !== "1" && img.getAttribute("src") !== rawSrc) {
        img.dataset.retriedRaw = "1";
        img.src = rawSrc;
        return;
      }
      const item = img.closest(".cert-list-item");
      const thumb = img.closest(".cert-row-thumb");
      img.hidden = true;
      if (thumb && !thumb.querySelector(".cert-thumb-fallback")) {
        const icon = document.createElement("span");
        icon.className = "cert-thumb-fallback";
        icon.setAttribute("aria-hidden", "true");
        icon.innerHTML = '<i class="far fa-file-image"></i>';
        thumb.appendChild(icon);
      }
      const fbLink = item?.querySelector(".cert-raw-fallback");
      if (fbLink) fbLink.hidden = false;
    });
  });
}

function renderCertModalContent(cert, seq) {
  const optSrc = getOptimizedImage(cert.image) || cert.image;
  return `
    <div class="cert-zoom-toolbar" role="group" aria-label="Certificate zoom controls">
      <button type="button" class="modal-nav-btn" id="certZoomOutBtn" aria-label="Zoom out"><i class="fas fa-minus" aria-hidden="true"></i><span>Zoom out</span></button>
      <span class="cert-zoom-level" id="certZoomLevel">100%</span>
      <button type="button" class="modal-nav-btn" id="certZoomInBtn" aria-label="Zoom in"><i class="fas fa-plus" aria-hidden="true"></i><span>Zoom in</span></button>
      <button type="button" class="modal-nav-btn" id="certZoomFitBtn" aria-label="Fit certificate to frame"><span>Fit</span></button>
    </div>
    <div class="cert-modal-viewport" id="certZoomViewport">
      <div class="cert-modal-image-wrap" id="certZoomWrap">
        <img
          id="certModalImg"
          class="cert-modal-img"
          draggable="false"
          data-load-seq="${seq}"
          data-raw-src="${escapeHtml(cert.image)}"
          src="${escapeHtml(optSrc)}"
          alt="${escapeHtml(cert.title)} full certificate"
          loading="eager"
          decoding="async"
        />
      </div>
    </div>
    <div class="cert-modal-info">
      <div class="cert-modal-header">
        <h3 id="certModalTitle">${escapeHtml(formatCertDisplayTitle(cert.title))}</h3>
        <span class="cert-issuer-tag">${escapeHtml(cert.issuer)}</span>
      </div>
      <p class="cert-modal-desc">${escapeHtml(cert.description)}</p>
      <div class="cert-modal-grid">
        <div class="cert-stat-item">
          <small>Issued Date</small>
          <strong>${escapeHtml(cert.date)}</strong>
        </div>
        <div class="cert-stat-item">
          <small>Course Duration</small>
          <strong>${escapeHtml(cert.duration)}</strong>
        </div>
        <div class="cert-stat-item">
          <small>Verification Code</small>
          <div class="cert-code-row">
            <code>${escapeHtml(cert.verificationCode)}</code>
            <button type="button" class="cert-copy-btn" data-copy-code="${escapeHtml(cert.verificationCode)}" aria-label="Copy verification code">
              <i class="far fa-copy" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </div>
      <div id="certModalCodeFallback" class="copy-fallback-wrap" hidden>
        <label for="certModalCodeFallbackInput">Clipboard unavailable — select and copy code:</label>
        <input id="certModalCodeFallbackInput" type="text" readonly value="${escapeHtml(cert.verificationCode)}" />
      </div>
    </div>
  `;
}

function syncCertModalImage(content, cert, seq) {
  const imgEl = content.querySelector("#certModalImg");
  if (!imgEl) return;
  const optSrc = getOptimizedImage(cert.image) || cert.image;
  const loader = new Image();
  loader.decoding = "async";

  const applySrc = (finalSrc) => {
    if (seq !== credState.loadSeq) return; // Rapid-load guard: drop stale completions
    const liveImg = content.querySelector("#certModalImg");
    if (!liveImg || Number(liveImg.dataset.loadSeq) !== seq) return;
    if (liveImg.getAttribute("src") !== finalSrc) liveImg.src = finalSrc;
    liveImg.alt = `${cert.title} full certificate`;
    if (credState.zoom > 1) applyCertZoom(content, credState.zoom);
  };

  loader.onload = () => {
    if (typeof loader.decode === "function") {
      loader.decode().then(() => applySrc(optSrc)).catch(() => applySrc(optSrc));
    } else {
      applySrc(optSrc);
    }
  };
  loader.onerror = () => {
    if (seq !== credState.loadSeq) return;
    if (optSrc !== cert.image) {
      const fb = new Image();
      fb.onload = () => applySrc(cert.image);
      fb.src = cert.image;
    }
  };
  loader.src = optSrc;
}

function applyCertZoom(content, level) {
  const clamped = Math.max(1, Math.min(2.75, level));
  credState.zoom = clamped;
  const wrap = content.querySelector("#certZoomWrap");
  const vp = content.querySelector("#certZoomViewport");
  const img = content.querySelector("#certModalImg");
  const lbl = content.querySelector("#certZoomLevel");
  const outBtn = content.querySelector("#certZoomOutBtn");
  const inBtn = content.querySelector("#certZoomInBtn");
  const isZoomed = clamped > 1.001;

  if (vp) {
    vp.classList.toggle("is-pannable", isZoomed);
    vp.classList.toggle("is-zoomed", isZoomed);
  }

  if (wrap) {
    wrap.classList.toggle("is-zoomed", isZoomed);
    if (!isZoomed) {
      // Exact Fit: respect BOTH viewport width and height with zero cropping or internal scroll
      wrap.style.width = "100%";
      wrap.style.height = "100%";
      if (vp) {
        vp.scrollLeft = 0;
        vp.scrollTop = 0;
      }
    } else if (vp) {
      // Compute fitted natural base size inside viewport so 200% truly doubles the Fit size
      const cs = getComputedStyle(vp);
      const padX = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
      const padY = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
      const availW = Math.max(120, vp.clientWidth - padX);
      const availH = Math.max(100, vp.clientHeight - padY);
      const natW = img && img.naturalWidth > 0 ? img.naturalWidth : 1242;
      const natH = img && img.naturalHeight > 0 ? img.naturalHeight : 882;
      const fitScale = Math.min(availW / natW, availH / natH);
      const baseW = natW * fitScale;
      const baseH = natH * fitScale;
      wrap.style.width = `${Math.round(baseW * clamped)}px`;
      wrap.style.height = `${Math.round(baseH * clamped)}px`;
    }
  }

  if (lbl) lbl.textContent = `${Math.round(clamped * 100)}%`;
  if (outBtn) outBtn.disabled = clamped <= 1;
  if (inBtn) inBtn.disabled = clamped >= 2.75;
}

let certResizeBound = false;
function bindCertModalExtras(content, cert, seq) {
  applyCertZoom(content, 1);
  syncCertModalImage(content, cert, seq);

  const imgEl = content.querySelector("#certModalImg");
  if (imgEl && !imgEl.complete) {
    imgEl.addEventListener("load", () => {
      if (seq === credState.loadSeq && credState.zoom > 1) applyCertZoom(content, credState.zoom);
    }, { once: true });
  }

  if (!certResizeBound) {
    certResizeBound = true;
    window.addEventListener("resize", () => {
      if (modalState.activeModalId !== "certificateModal") return;
      const liveContent = document.getElementById("certModalContent");
      if (liveContent) applyCertZoom(liveContent, credState.zoom);
    }, { passive: true });
  }

  const stepZoom = (dir) => {
    const idx = CRED_ZOOM_LEVELS.findIndex((z) => z >= credState.zoom - 0.01);
    const nextIdx = Math.max(0, Math.min(CRED_ZOOM_LEVELS.length - 1, (idx === -1 ? 0 : idx) + dir));
    applyCertZoom(content, CRED_ZOOM_LEVELS[nextIdx]);
  };
  content.querySelector("#certZoomInBtn")?.addEventListener("click", () => stepZoom(1));
  content.querySelector("#certZoomOutBtn")?.addEventListener("click", () => stepZoom(-1));
  content.querySelector("#certZoomFitBtn")?.addEventListener("click", () => applyCertZoom(content, 1));

  // Manual fallback if clipboard API is denied inside inspector
  content.querySelector(".cert-copy-btn")?.addEventListener("click", async (e) => {
    e.stopPropagation();
    const val = e.currentTarget.dataset.copyCode || "";
    const fb = content.querySelector("#certModalCodeFallback");
    const inp = content.querySelector("#certModalCodeFallbackInput");
    const ok = await copyText(val, "Verification code");
    if (ok) {
      if (fb) fb.hidden = true;
    } else if (fb && inp) {
      fb.hidden = false;
      inp.value = val;
      inp.focus();
      inp.select();
    }
  });

  // Smooth drag-to-pan only when enlarged (prevent native browser image drag hijacking mouse drags!)
  const vp = content.querySelector("#certZoomViewport");
  if (vp) {
    let dragging = false, activePointerId = null, sx = 0, sy = 0, sl = 0, st = 0;
    vp.addEventListener("dragstart", (e) => e.preventDefault());
    const endDrag = (e) => {
      if (!dragging) return;
      if (e && activePointerId !== null && e.pointerId !== undefined && e.pointerId !== activePointerId) return;
      dragging = false;
      if (activePointerId !== null) {
        try { vp.releasePointerCapture?.(activePointerId); } catch (_) {}
      }
      activePointerId = null;
    };
    vp.addEventListener("pointerdown", (e) => {
      if (credState.zoom <= 1.001) return;
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (e.pointerType === "mouse") e.preventDefault();
      dragging = true;
      activePointerId = e.pointerId;
      sx = e.clientX;
      sy = e.clientY;
      sl = vp.scrollLeft;
      st = vp.scrollTop;
      try { vp.setPointerCapture?.(e.pointerId); } catch (_) {}
    });
    vp.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      if (activePointerId !== null && e.pointerId !== activePointerId) return;
      vp.scrollLeft = sl - (e.clientX - sx);
      vp.scrollTop = st - (e.clientY - sy);
    });
    vp.addEventListener("pointerup", endDrag);
    vp.addEventListener("pointercancel", endDrag);
    vp.addEventListener("lostpointercapture", () => { dragging = false; activePointerId = null; });
  }
}

function showCertificateInModal(index) {
  const cert = certificateData[index];
  if (!cert) return;
  credState.selected = index;
  modalState.certIndex = index;
  const seq = ++credState.loadSeq;

  const content = document.getElementById("certModalContent");
  const counter = document.getElementById("certModalCounter");
  const panel = document.querySelector("#certificateModal .modal-panel");
  if (!content) return;

  content.innerHTML = renderCertModalContent(cert, seq);
  bindCertModalExtras(content, cert, seq);
  if (counter) counter.textContent = `CREDENTIAL ${formatIndex(index + 1)} / ${formatIndex(certificateData.length)}`;
  if (panel) panel.scrollTop = 0;
}

function openCertificateModal(index) {
  if (!certificateData[index]) return;
  if (credState.switchTimer !== null) {
    window.clearTimeout(credState.switchTimer);
    credState.switchTimer = null;
    modalState.isSwitching = false;
  }
  const modal = document.getElementById("certificateModal");
  if (!modal) return;
  showCertificateInModal(index);
  openModal("certificateModal");
}

function stepCertModal(delta) {
  if (certificateData.length <= 1) return;
  const content = document.getElementById("certModalContent");
  if (!content) return;

  // Cancel any in-flight switch so rapid navigation stays 100% responsive & synchronous with latest request
  if (credState.switchTimer !== null) {
    window.clearTimeout(credState.switchTimer);
    credState.switchTimer = null;
    content.classList.remove("is-switching-next", "is-switching-prev");
    modalState.isSwitching = false;
  }

  const total = certificateData.length;
  const nextIdx = (modalState.certIndex + delta + total) % total;
  showCertificateInModal(nextIdx);

  // Subtle arrival cue on container without delaying metadata or image synchronization
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (!reduced) {
    const cls = delta > 0 ? "is-switching-next" : "is-switching-prev";
    content.classList.add(cls);
    credState.switchTimer = window.setTimeout(() => {
      content.classList.remove(cls);
      credState.switchTimer = null;
    }, 120);
  }
}

// ==========================================================================
// 8. MODAL CONTROL, FOCUS TRAP & FOCUS RESTORATION
// ==========================================================================
function getVisibleModalFocusables(modal) {
  return Array.from(modal.querySelectorAll(FOCUSABLE_SELECTOR)).filter((el) => {
    if (el.disabled || el.closest("[inert]") || el.closest('[aria-hidden="true"]')) return false;
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  });
}

function focusModalInitial(modal) {
  if (!modal || !modal.classList.contains("open")) return;
  const closeBtn = modal.querySelector(".modal-close");
  const panel = modal.querySelector(".modal-panel");
  const tryFocus = (attemptsLeft) => {
    if (!modal.classList.contains("open") || modalState.activeModalId !== modal.id) return;
    const btnVis = closeBtn && getComputedStyle(closeBtn).visibility === "visible" && getComputedStyle(closeBtn).display !== "none";
    if (btnVis) {
      closeBtn.focus({ preventScroll: true });
      if (modal.contains(document.activeElement)) return;
    }
    if (attemptsLeft > 0) {
      window.requestAnimationFrame(() => tryFocus(attemptsLeft - 1));
    } else if (panel) {
      panel.focus({ preventScroll: true });
    }
  };
  window.requestAnimationFrame(() => tryFocus(8));
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modalState.lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  modalState.lastScrollY = window.scrollY;
  modalState.activeModalId = modalId;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  modal.inert = false;
  document.body.style.overflow = "hidden";

  focusModalInitial(modal);
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal || !modal.classList.contains("open")) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";

  if (modalState.activeModalId === modalId) {
    modalState.activeModalId = null;
    const savedY = typeof modalState.lastScrollY === "number" ? modalState.lastScrollY : null;
    if (modalState.lastFocused && document.contains(modalState.lastFocused)) {
      modalState.lastFocused.focus({ preventScroll: true });
    }
    if (savedY !== null && Math.abs(window.scrollY - savedY) > 4) {
      window.scrollTo({ top: savedY, behavior: "auto" });
    }
    modalState.lastFocused = null;
    modalState.lastScrollY = null;
  }
}

function bindModalHandlers() {
  document.querySelectorAll(".modal-backdrop, .modal-close").forEach((el) => {
    el.addEventListener("click", () => {
      if (modalState.activeModalId) closeModal(modalState.activeModalId);
    });
  });

  document.getElementById("prevProjectBtn")?.addEventListener("click", () => stepProjectModal(-1));
  document.getElementById("nextProjectBtn")?.addEventListener("click", () => stepProjectModal(1));
  document.getElementById("prevCertBtn")?.addEventListener("click", () => stepCertModal(-1));
  document.getElementById("nextCertBtn")?.addEventListener("click", () => stepCertModal(1));

  document.addEventListener("keydown", (event) => {
    if (!modalState.activeModalId) return;
    const modal = document.getElementById(modalState.activeModalId);
    if (!modal) return;

    if (event.key === "Escape") {
      closeModal(modalState.activeModalId);
      return;
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      if (modalState.activeModalId === "projectModal") stepProjectModal(-1);
      else if (modalState.activeModalId === "certificateModal") stepCertModal(-1);
      return;
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      if (modalState.activeModalId === "projectModal") stepProjectModal(1);
      else if (modalState.activeModalId === "certificateModal") stepCertModal(1);
      return;
    }

    if (modalState.activeModalId === "certificateModal") {
      const content = document.getElementById("certModalContent");
      if (content && (event.key === "+" || event.key === "=")) {
        event.preventDefault();
        content.querySelector("#certZoomInBtn")?.click();
        return;
      }
      if (content && event.key === "-") {
        event.preventDefault();
        content.querySelector("#certZoomOutBtn")?.click();
        return;
      }
      if (content && event.key === "0") {
        event.preventDefault();
        content.querySelector("#certZoomFitBtn")?.click();
        return;
      }
    }

    // Focus trap strictly inside visible, enabled controls of active modal
    if (event.key === "Tab") {
      const focusables = getVisibleModalFocusables(modal);
      if (!focusables.length) {
        event.preventDefault();
        modal.querySelector(".modal-panel")?.focus({ preventScroll: true });
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (!modal.contains(active) || !focusables.includes(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus({ preventScroll: true });
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus({ preventScroll: true });
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus({ preventScroll: true });
      }
    }
  });
}

// ==========================================================================
// 9. CONTROLS, SEARCH, FILTERING & DELEGATED CLICKS
// ==========================================================================
function setupProjectControls() {
  const searchInput = document.getElementById("projectSearch");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const sortSelect = document.getElementById("projectSort");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const loadMoreBtn = document.getElementById("loadMoreArchiveBtn");
  const toggleArchiveBtn = document.getElementById("toggleArchiveSectionBtn");
  const browseAllBtn = document.getElementById("browseAllProjectsBtn");
  const toggleFiltersBtn = document.getElementById("toggleFiltersPanelBtn");
  const controlsDrawer = document.getElementById("projectsControlsDrawer");

  const setFiltersOpen = (open) => {
    if (controlsDrawer) controlsDrawer.hidden = !open;
    if (toggleFiltersBtn) {
      toggleFiltersBtn.setAttribute("aria-expanded", open ? "true" : "false");
    }
    window.dispatchEvent(new CustomEvent("mk:layoutchange"));
  };

  toggleFiltersBtn?.addEventListener("click", () => {
    setFiltersOpen(Boolean(controlsDrawer?.hidden));
  });

  browseAllBtn?.addEventListener("click", () => {
    cancelPendingSearch();
    projectState.browseAllMode = true;
    projectState.filter = "all";
    projectState.search = "";
    projectState.sort = "featured";
    projectState.visibleArchiveCount = 6;
    projectState.autoExpandedForQuery = false;
    projectState.autoExpandedForKey = null;
    projectState.manualCollapseForKey = null;
    projectState.prevArchiveExpanded = true;

    if (searchInput) searchInput.value = "";
    if (clearSearchBtn) clearSearchBtn.hidden = true;
    if (sortSelect) sortSelect.value = "featured";
    filterButtons.forEach((item) => {
      const isAll = item.dataset.filter === "all";
      item.classList.toggle("active", isAll);
      item.setAttribute("aria-selected", isAll ? "true" : "false");
    });

    setFiltersOpen(true);
    setArchiveExpanded(true, { emit: false });
    updateProjectView({ animate: true });
    const target = document.getElementById("browseAllBanner") || document.getElementById("featuredProjectsGrid");
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    target?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    window.requestAnimationFrame(() => document.getElementById("browseAllHeading")?.focus({ preventScroll: true }));
  });

  document.getElementById("returnToShowcaseBtn")?.addEventListener("click", () => {
    projectState.browseAllMode = false;
    resetAllFilters({ restoreFocus: false, keepBrowseMode: false });
    setArchiveExpanded(false, { emit: false });
    const runway = document.getElementById("projectsCinemaRunway");
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    runway?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    window.requestAnimationFrame(() => runway?.querySelector(".pc-chap-btn.is-active")?.focus({ preventScroll: true }));
  });

  searchInput?.addEventListener("input", (e) => {
    const raw = e.target.value;
    if (clearSearchBtn) clearSearchBtn.hidden = raw.length === 0;
    cancelPendingSearch();
    const seq = searchDebounceSeq;
    searchDebounceTimer = window.setTimeout(() => {
      if (seq !== searchDebounceSeq) return;
      searchDebounceTimer = null;
      projectState.search = (searchInput.value || "").trim().toLowerCase();
      projectState.visibleArchiveCount = 6;
      updateProjectView({ animate: true });
    }, 120);
  });

  clearSearchBtn?.addEventListener("click", () => {
    cancelPendingSearch();
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus();
    }
    clearSearchBtn.hidden = true;
    projectState.search = "";
    projectState.visibleArchiveCount = 6;
    updateProjectView({ animate: true });
  });

  sortSelect?.addEventListener("change", (e) => {
    cancelPendingSearch();
    projectState.search = (searchInput?.value || "").trim().toLowerCase();
    projectState.sort = e.target.value;
    updateProjectView({ animate: true });
  });

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      cancelPendingSearch();
      projectState.search = (searchInput?.value || "").trim().toLowerCase();
      projectState.filter = btn.dataset.filter || "all";
      projectState.visibleArchiveCount = 6;
      filterButtons.forEach((item) => {
        const active = item === btn;
        item.classList.toggle("active", active);
        item.setAttribute("aria-selected", active ? "true" : "false");
      });
      updateProjectView({ animate: true });
    });
  });

  loadMoreBtn?.addEventListener("click", () => {
    projectState.visibleArchiveCount += 6;
    renderArchiveProjects(getFilteredProjects(), { animate: true });
    window.dispatchEvent(new CustomEvent("mk:layoutchange"));
  });

  toggleArchiveBtn?.addEventListener("click", () => {
    const nextExpanded = !projectState.isArchiveExpanded;
    const isFiltering = projectState.filter !== "all" || projectState.search.trim().length > 0;
    const key = getActiveFilterKey();
    if (isFiltering) {
      projectState.manualCollapseForKey = nextExpanded ? null : key;
      if (nextExpanded && !projectState.autoExpandedForQuery) {
        projectState.autoExpandedForQuery = true;
        projectState.prevArchiveExpanded = false;
      }
    } else {
      projectState.autoExpandedForQuery = false;
      projectState.autoExpandedForKey = null;
      projectState.manualCollapseForKey = null;
      projectState.prevArchiveExpanded = nextExpanded;
    }
    setArchiveExpanded(nextExpanded);
  });

  document.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) {
      copyText(copyBtn.dataset.copy, copyBtn.dataset.copyLabel || "Value");
      return;
    }

    if (e.target.closest("#resetProjectFilters") || e.target.closest("#resetStatusFiltersBtn")) {
      const fromStatus = Boolean(e.target.closest("#resetStatusFiltersBtn"));
      resetAllFilters({ restoreFocus: fromStatus });
      return;
    }

    const trigger = e.target.closest(".project-open-trigger");
    if (trigger && !e.target.closest("a")) {
      const id = trigger.dataset.projectId;
      const inCinema = Boolean(trigger.closest("#projectsCinemaRunway"));
      if (id) openProjectModal(id, { context: inCinema ? "cinema" : "filtered" });
    }
  });
}

// ==========================================================================
// 10. MOBILE NAVIGATION DRAWER
// ==========================================================================
function setupMobileNav() {
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primaryNav");
  if (!navToggle || !nav) return;

  const getNavFocusables = () =>
    Array.from(nav.querySelectorAll("a[href], button:not([disabled])")).filter((el) => {
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    });

  const setOpen = (open, { returnFocus = false } = {}) => {
    const wasOpen = nav.classList.contains("open");
    nav.classList.toggle("open", open);
    navToggle.classList.toggle("active", open);
    navToggle.setAttribute("aria-expanded", String(open));
    if (open && !wasOpen) {
      window.requestAnimationFrame(() => {
        const items = getNavFocusables();
        if (items.length) items[0].focus({ preventScroll: true });
      });
    } else if (!open && wasOpen && returnFocus) {
      navToggle.focus({ preventScroll: true });
    }
  };

  navToggle.addEventListener("click", () => {
    setOpen(!nav.classList.contains("open"));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (!nav.classList.contains("open")) return;
    if (e.key === "Escape") {
      setOpen(false, { returnFocus: true });
      return;
    }
    if (e.key === "Tab") {
      const focusables = [navToggle, ...getNavFocusables()];
      if (focusables.length <= 1) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (!focusables.includes(active)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus({ preventScroll: true });
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus({ preventScroll: true });
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus({ preventScroll: true });
      }
    }
  });

  document.addEventListener("click", (e) => {
    if (!nav.classList.contains("open")) return;
    if (!e.target.closest("#primaryNav") && !e.target.closest(".nav-toggle")) {
      setOpen(false);
    }
  });

  window.addEventListener(
    "resize",
    () => {
      if (nav.classList.contains("open")) setOpen(false);
    },
    { passive: true }
  );
}

// ==========================================================================
// 11. THEME TOGGLE (DARK DEFAULT & HIGH-CONTRAST LIGHT)
// ==========================================================================
function setupThemeToggle() {
  const themeToggle = document.querySelector(".theme-toggle");
  const icon = themeToggle?.querySelector("i");
  const metaTheme = document.getElementById("metaThemeColor");

  const applyIcon = (theme) => {
    if (icon) icon.className = theme === "dark" ? "fas fa-moon" : "fas fa-sun";
    if (metaTheme) metaTheme.setAttribute("content", theme === "light" ? "#FAF7F0" : "#050505");
  };

  const initial = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  applyIcon(initial);

  themeToggle?.addEventListener("click", () => {
    themeToggle.classList.add("rotating");
    window.setTimeout(() => themeToggle.classList.remove("rotating"), 520);

    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("mk-theme", next);
    } catch (e) {}
    applyIcon(next);
    window.dispatchEvent(new CustomEvent("mk:themechange", { detail: { theme: next } }));
  });
}

// ==========================================================================
// 12. CONTACT FORM VALIDATION & MAILTO DISPATCH
// ==========================================================================
function buildContactDraft({ name, email, subject, message }) {
  const cleanSubject = `[Portfolio Inquiry] ${subject}`;
  const cleanBody = `Hello Mohamed,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
  const mailto = `mailto:mohamedelmagraby35@gmail.com?subject=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(cleanBody)}`;
  return { subject: cleanSubject, body: cleanBody, plainText: `To: mohamedelmagraby35@gmail.com\nSubject: ${cleanSubject}\n\n${cleanBody}`, mailto };
}

function setupContactForm() {
  const form = document.getElementById("contactForm");
  const fieldset = document.getElementById("contactFormFields");
  const feedbackEl = document.getElementById("formFeedback");
  const copyMsgBtn = document.getElementById("copyMessageBtn");
  const fallbackWrap = document.getElementById("copyFallbackWrap");
  const fallbackText = document.getElementById("copyFallbackText");
  if (!form || !feedbackEl) return;

  const fields = {
    name: { el: document.getElementById("name"), err: document.getElementById("nameError"), label: "your name" },
    email: { el: document.getElementById("email"), err: document.getElementById("emailError"), label: "a valid email" },
    subject: { el: document.getElementById("subject"), err: document.getElementById("subjectError"), label: "a subject" },
    message: { el: document.getElementById("message"), err: document.getElementById("messageError"), label: "message details" },
  };
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validateField(key) {
    const f = fields[key];
    if (!f?.el) return true;
    const val = f.el.value.trim();
    let error = "";
    if (!val) error = `Please enter ${f.label}.`;
    else if (key === "email" && !emailPattern.test(val)) error = "Please enter a valid email address.";
    else if (key === "message" && val.length < 10) error = "Please add a few more details (at least 10 characters).";

    f.el.setAttribute("aria-invalid", error ? "true" : "false");
    if (f.err) f.err.textContent = error;
    return !error;
  }

  Object.keys(fields).forEach((key) => {
    fields[key].el?.addEventListener("input", () => {
      if (fields[key].el.getAttribute("aria-invalid") === "true") validateField(key);
    });
    fields[key].el?.addEventListener("blur", () => {
      if (fields[key].el.value.trim().length > 0) validateField(key);
    });
  });

  function showFeedback(text, isError = false) {
    feedbackEl.textContent = text;
    feedbackEl.hidden = false;
    feedbackEl.classList.toggle("is-error", isError);
  }

  function readAndValidate() {
    const keys = Object.keys(fields);
    const results = keys.map((k) => validateField(k));
    if (results.includes(false)) {
      const firstBad = keys[results.indexOf(false)];
      fields[firstBad].el?.focus();
      showFeedback("Please review the highlighted fields first.", true);
      return null;
    }
    return {
      name: fields.name.el.value.trim(),
      email: fields.email.el.value.trim(),
      subject: fields.subject.el.value.trim(),
      message: fields.message.el.value.trim(),
    };
  }

  copyMsgBtn?.addEventListener("click", async () => {
    const data = readAndValidate();
    if (!data) return;
    const draft = buildContactDraft(data);
    const ok = await copyText(draft.plainText, "Message draft");
    if (ok) {
      if (fallbackWrap) fallbackWrap.hidden = true;
      showFeedback("Message copied to clipboard. Your draft remains intact below.", false);
    } else {
      if (fallbackWrap && fallbackText) {
        fallbackWrap.hidden = false;
        fallbackText.value = draft.plainText;
        fallbackText.focus();
        fallbackText.select();
      }
      showFeedback("Clipboard unavailable — select and copy your message below.", true);
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = readAndValidate();
    if (!data) return;
    const draft = buildContactDraft(data);
    showFeedback("Opening email app with your draft. Your text stays here until you send or edit it.", false);
    // Preserve draft intentionally — NO automatic form.reset()!
    window.location.href = draft.mailto;
  });

  // Enable progressively enhanced form ONLY after submit/copy handlers are safely registered
  if (fieldset) fieldset.disabled = false;

  // Expose pure builder for automated verification without triggering email client
  window.MKContact = { buildContactDraft };
}

// ==========================================================================
// 13. CLOSING REVEALS & BACK TO TOP (v5.4: footer clock removed)
// ==========================================================================
function setupClosingReveals() {
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const contactTitle = document.getElementById("contactTitle");
  const footerWordmark = document.getElementById("footerWordmark");
  const footerEl = document.getElementById("siteFooter");
  const targets = [contactTitle, footerWordmark].filter(Boolean);

  if (reduced || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-revealed"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          if (en.target === footerEl && footerWordmark) footerWordmark.classList.add("is-revealed");
          else en.target.classList.add("is-revealed");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08 });
    if (contactTitle) io.observe(contactTitle);
    // Observe unclipped #siteFooter so translateY(105%)-clipped wordmark always reveals at max scroll
    if (footerEl && footerWordmark) io.observe(footerEl);
  }

  document.getElementById("backToTopLink")?.addEventListener("click", (e) => {
    e.preventDefault();
    const isRed = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const home = document.getElementById("home");
    const focusHome = () => {
      if (!home) return;
      home.setAttribute("tabindex", "-1");
      home.focus({ preventScroll: true });
    };
    if (isRed || window.scrollY <= 2) {
      window.scrollTo({ top: 0, behavior: "auto" });
      focusHome();
      return;
    }
    let settled = false;
    let pollId = null;
    let capId = null;
    const finish = () => {
      if (settled) return;
      settled = true;
      window.removeEventListener("scrollend", onEnd);
      if (pollId) window.clearInterval(pollId);
      if (capId) window.clearTimeout(capId);
      focusHome();
    };
    const onEnd = () => {
      if (window.scrollY <= 4) finish();
    };
    window.addEventListener("scrollend", onEnd, { passive: true });
    pollId = window.setInterval(() => {
      if (window.scrollY <= 2) finish();
    }, 80);
    capId = window.setTimeout(finish, 2400);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ==========================================================================
// 14. INITIALIZATION
// ==========================================================================
function bootPortfolio() {
  if (window.__mkPortfolioBooted) return;
  window.__mkPortfolioBooted = true;
  window.MKPortfolio = {
    getProjects: () => projectData.slice(),
    getSecurityProjects: () =>
      projectData.filter((p) => normalizeCategories(p).includes("Cybersecurity & Systems")),
    getProjectById: (id) => projectData.find((p) => p.id === id) || null,
    getOptimizedImage,
    openProject: (id) => openProjectModal(id),
  };
  updateProjectView({ animate: false });
  renderCertificates();
  setupMobileNav();
  setupThemeToggle();
  setupProjectControls();
  setupContactForm();
  bindModalHandlers();
  setupClosingReveals();
  window.MKMotion?.init();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootPortfolio);
} else {
  bootPortfolio();
}
