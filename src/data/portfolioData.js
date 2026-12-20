export const PROFILE = {
  name: "Akshay Dhumda",
  fullName: "Dhumda Akshaykumar Parkhabhai",
  initials: "AD",
  role: "IT Student & AI/ML Developer",
  email: "akshaydhumda@gmail.com",
  github: "https://github.com/Akshay2009-codder",
  githubHandle: "Akshay2009-codder",
  linkedin: "https://www.linkedin.com/in/akshay-dhumda-bbaa34377",
  resumePath: "/resume.pdf",
  location: "Palanpur, Gujarat, India",
  spi: "9.12",
  cgpa: "8.83",
  semester: "Sem 6 (Ongoing)",
  college: "Government Polytechnic, Palanpur (GTU)",
};

export const INTRO_LINES = [
  "Building Applied ML",
  "And Intelligent Systems",
  "For The Future.",
];

export const SKILL_CATEGORIES = [
  {
    title: "Languages",
    icon: "code",
    items: ["Python", "SQL", "Java"],
  },
  {
    title: "AI / ML & Vision",
    icon: "brain",
    items: [
      "Scikit-learn",
      "Isolation Forest",
      "XGBoost",
      "OpenCV",
      "NumPy",
      "Pandas",
    ],
  },
  {
    title: "Backend & Tools",
    icon: "server",
    items: [
      "FastAPI",
      "Flask",
      "Node.js",
      "Streamlit",
      "Docker",
      "Git",
    ],
  },
  {
    title: "Frontend & IoT",
    icon: "layers",
    items: [
      "React.js",
      "Three.js",
      "ESP32",
      "WebSockets",
    ],
  },
];

export const STAIRCASE_MILESTONES = [
  {
    year: "2024 – 2027",
    tag: "Education",
    tagClass: "tag-education",
    title: "Diploma in Information Technology (Student)",
    subtitle: "Government Polytechnic, Palanpur (GTU)",
    meta: "Current Sem SPI: 9.12  |  CGPA: 8.83",
    bullets: [
      "Currently pursuing Semester 6 in IT Engineering with 9.12 SPI and 8.83 CGPA.",
      "Core focus on Machine Learning, Python, Cyber Security, Java, and Web Development.",
    ],
  },
  {
    year: "9th April 2025",
    tag: "1st Rank Award",
    tagClass: "tag-award",
    title: "1st Rank — IT Category (New Palanpur for New India 3.0)",
    subtitle: "SSIP Cell • Government Polytechnic, Palanpur",
    meta: "Innovative Idea / Project Exhibition Winner",
    bullets: [
      "Secured 1st Rank in the Information Technology category at GP Palanpur.",
      "Recognized for building and presenting a practical student innovation project.",
    ],
  },
  {
    year: "13th March 2026",
    tag: "SSIP 4.0",
    tagClass: "tag-presentation",
    title: "SSIP Exhibition — New Palanpur for New India 4.0",
    subtitle: "SSIP Cell • Government Polytechnic, Palanpur",
    meta: "ThreatWatch AI System",
    bullets: [
      "Presented ThreatWatch, an unsupervised insider threat detection system.",
      "Demonstrated behavioral anomaly scoring and a live React analytics dashboard.",
    ],
  },
  {
    year: "15 – 30 June 2026",
    tag: "AI Training",
    tagClass: "tag-research",
    title: "GTU–IBM SkillsBuild Summer AI Training",
    subtitle: "BharatCares (CSRBOX) × IBM SkillsBuild",
    meta: "60-Hour Skill-Based Training Program",
    bullets: [
      "Completed 60 hours of hands-on training in AI, Data Science, and Agentic Systems.",
      "Earned IBM SkillsBuild badges in AI Fundamentals, Granite Models, and AI Agents.",
    ],
  },
  {
    year: "Jul – Nov 2026",
    tag: "Minor Project",
    tagClass: "tag-publication",
    title: "Virtual Circuit Builder — 3D Electronics Lab",
    subtitle: "Department of IT Engineering • GP Palanpur",
    meta: "NumPy MNA Solver + Three.js",
    bullets: [
      "Built a browser-based 3D electronics workbench powered by a NumPy circuit solver.",
      "Added interactive 3D boards (Arduino Uno, ESP32, RPi Pico, STM32) and Pytest checks.",
    ],
  },
  {
    year: "2025 – 2026",
    tag: "Labs & EDA",
    tagClass: "tag-education",
    title: "OSINT Security & Machine Learning Practice",
    subtitle: "College Security Labs & Python Repositories",
    meta: "OSINT · Pandas · LeetCode",
    bullets: [
      "Completed OSINT and cybersecurity case studies using SpiderFoot, Sherlock, and theHarvester.",
      "Practiced data preprocessing, visualization, and DSA problem solving in Python.",
    ],
  },
];

export const SERVICES = [
  {
    icon: "git-branch",
    title: "Machine Learning Systems",
    description:
      "I build practical ML pipelines with Scikit-learn, Isolation Forest, and XGBoost for anomaly detection, recommendations, and predictive scoring.",
  },
  {
    icon: "eye",
    title: "Computer Vision & Voice AI",
    description:
      "I create real-time vision and audio tools using OpenCV DNN, WebRTC video streams, and offline faster-whisper speech-to-text.",
  },
  {
    icon: "cpu",
    title: "3D Web, IoT & APIs",
    description:
      "I develop interactive Three.js 3D apps, ESP32 IoT dashboards, and clean FastAPI, Flask, and React web applications.",
  },
];

export const PROJECTS = [
  {
    id: "threatwatch",
    title: "ThreatWatch • Insider Threat Detection",
    stack: "Python   Scikit-learn   Isolation Forest   React.js",
    accent: "#add8e6",
    period: "Apr 2026",
    badge: "SSIP Innovation",
    github: "https://github.com/Akshay2009-codder/Threatwatch",
    live: "https://threatwatch-ai-two.vercel.app",
    summary:
      "Machine learning dashboard that detects unusual employee activity across login times, file access, USB events, and emails.",
    highlights: [
      "Trained an Isolation Forest anomaly detector across 6 behavioral features.",
      "Scores users from 0–100 across LOW, MODERATE, HIGH, and CRITICAL risk levels.",
      "Visualizes 30-day risk trends in a live React dashboard.",
    ],
  },
  {
    id: "virtual-circuit-builder",
    title: "Virtual Circuit Builder • 3D Simulator",
    stack: "Python   NumPy   Flask   Three.js   React.js",
    accent: "#f08080",
    period: "Jul – Nov 2026",
    badge: "Minor Project",
    github: "https://github.com/Akshay2009-codder/Virtual-Circuit-Builder-",
    live: "https://virtual-circuit-builder-pi.vercel.app",
    summary:
      "Interactive 3D electronics workbench for building and simulating circuits in the browser without physical hardware.",
    highlights: [
      "NumPy Modified Nodal Analysis (MNA) solver for node voltages and currents.",
      "3D models for Arduino Uno, ESP32, Raspberry Pi Pico, STM32, and micro:bit.",
      "User authentication, circuit sharing, and Pytest test coverage.",
    ],
  },
  {
    id: "blackvault",
    title: "BlackVault • 3D ML Puzzle Lab",
    stack: "FastAPI   Scikit-learn   XGBoost   Three.js",
    accent: "#ffffe0",
    period: "Aug – Oct 2026",
    badge: "3D ML Lab",
    github: "https://github.com/Akshay2009-codder/BlackVault",
    live: "https://blackvault-ml.vercel.app",
    summary:
      "Gamified 3D browser lab where users solve Classification, Regression, Clustering, and Anomaly Detection tasks to unlock doors.",
    highlights: [
      "FastAPI backend evaluating real Scikit-learn and XGBoost pipelines.",
      "1–3 star scoring based on model accuracy, attempts, and speed.",
      "Interactive Three.js facility with Web Speech voice feedback.",
    ],
  },
  {
    id: "living-plant",
    title: "Living Plant • ESP32 IoT 3D Twin",
    stack: "ESP32   Node.js   WebSockets   Three.js",
    accent: "#90ee90",
    period: "2026",
    badge: "IoT + 3D Twin",
    github: "https://github.com/Akshay2009-codder/living-plant",
    live: null,
    summary:
      "Real potted plant connected to ESP32 sensors with a live Three.js 3D twin that droops when soil moisture drops.",
    highlights: [
      "Tracks soil moisture, water tank level, temperature, and humidity.",
      "Predicts dry-out hours using linear regression over sensor history.",
      "Streams updates via WebSockets and sends Telegram bot alerts.",
    ],
  },
  {
    id: "faceiq",
    title: "FaceIQ • Age & Gender Detection",
    stack: "Python   Flask   OpenCV DNN   WebRTC",
    accent: "#e0ffff",
    period: "May 2026",
    badge: "Computer Vision",
    github: "https://github.com/Akshay2009-codder/Face-analyzer",
    live: "https://faceiq-ai.vercel.app",
    summary:
      "Real-time webcam app that detects multiple faces and predicts age brackets and gender using OpenCV deep learning models.",
    highlights: [
      "Haar Cascade multi-face detection with histogram contrast enhancement.",
      "Pre-trained Caffe CNN inference for gender and 8 age brackets.",
      "Flask /predict API returning bounding boxes and confidence scores.",
    ],
  },
  {
    id: "whisper-flow",
    title: "Whisper Flow • Offline Voice Typing",
    stack: "Python   faster-whisper   CustomTkinter",
    accent: "#20b2aa",
    period: "Nov 2026",
    badge: "Desktop AI",
    github: "https://github.com/Akshay2009-codder",
    live: null,
    summary:
      "Offline Windows voice typing tool powered by local faster-whisper with push-to-talk hotkeys and instant auto-paste.",
    highlights: [
      "Runs 100% locally with Voice Activity Detection—no cloud dependency.",
      "Floating dark-mode CustomTkinter widget with live audio level meter.",
      "Supports custom global hotkeys and automatic clipboard pasting.",
    ],
  },
  {
    id: "movie-recommender",
    title: "Movie Recommender • TMDB 5000",
    stack: "Python   Scikit-learn   Pandas   Streamlit",
    accent: "#ffb6c1",
    period: "Feb 2026",
    badge: "Recommender",
    github: "https://github.com/Akshay2009-codder/movie-recomanded-system",
    live: null,
    summary:
      "Content-based recommendation app that suggests top-5 similar movies using cosine similarity and live TMDB posters.",
    highlights: [
      "Vectorized cosine similarity across TMDB 5000 movie metadata.",
      "Interactive Streamlit UI with dynamic poster lookup via TMDB API.",
    ],
  },
  {
    id: "smart-expense-tracker",
    title: "Smart Expense Tracker • Group Android App",
    stack: "Java   Android SDK   Room DB   MPAndroidChart",
    accent: "#4ade80",
    period: "2026",
    badge: "Group Project",
    github: "https://github.com/Akshay2009-codder/expense-tracker",
    live: "https://smart-expense-tracker-eight-iota.vercel.app",
    apk: "/downloads/smart-expense-tracker.apk",
    summary:
      "Group Android project built in collaboration with Sahal (SAHAL-gpp-hub) for tracking daily income, expenses, and real-time balance with interactive category charts.",
    highlights: [
      "Built as a group project combined with Sahal (github.com/SAHAL-gpp-hub).",
      "Offline Room SQLite database for income and expense transactions with category icons.",
      "MPAndroidChart PieChart and category-wise spending progress breakdown in Financial Summary.",
      "Includes a live interactive browser preview on Vercel and direct Android APK download.",
    ],
  },
];

export const CERTIFICATES = [
  {
    id: "ssip-first-rank",
    title: "1st Rank — IT Category (New Palanpur for New India 3.0)",
    issuer: "SSIP Cell • Govt. Polytechnic Palanpur",
    date: "9th April 2025",
    image: "/certificates/ssip-first-rank-2025.jpg",
    color: "#fbbf24",
    badgeText: "1st Rank Winner",
    description:
      "Awarded 1st Rank in the Information Technology category at the 'Innovative Idea / Project Exhibition' under New Palanpur for New India 3.0.",
  },
  {
    id: "gtu-ibm-sbtp",
    title: "GTU–IBM SkillsBuild AI Training (BharatCares × IBM)",
    issuer: "BharatCares (SMTK Trust) × IBM",
    date: "15 – 30 June 2026",
    image: "/certificates/ibm-bharatcares-ai-training-2026.png",
    color: "#096EB4",
    badgeText: "AI Training",
    description:
      "Completed Skill Based Training in AI, Data Science & Agentic Systems (15th–30th June 2026) under Mr. Tushar Khandelwal, organized by BharatCares in collaboration with IBM.",
  },
  {
    id: "ssip-new-india-4",
    title: "SSIP Certificate — New Palanpur for New India 4.0",
    issuer: "SSIP • Govt. Polytechnic Palanpur",
    date: "13th March 2026",
    image: "/certificates/ssip-new-india-4-2026.jpg",
    color: "#34a3a3",
    badgeText: "SSIP 4.0",
    description:
      "Certificate of Participation for presenting an innovation project under 'New Palanpur for New India 4.0' at Government Polytechnic, Palanpur.",
  },
  {
    id: "ssip-new-india-3",
    title: "SSIP Exhibition — New Palanpur for New India 3.0",
    issuer: "SSIP Cell • Govt. Polytechnic Palanpur",
    date: "9th April 2025",
    image: "/certificates/ssip-new-india-3-2025.jpg",
    color: "#8a49ff",
    badgeText: "SSIP 3.0",
    description:
      "Certificate of Participation in the 'Innovative Idea / Project Exhibition' under New Palanpur for New India 3.0.",
  },
  {
    id: "ibm-ai-fundamentals",
    title: "Artificial Intelligence Fundamentals",
    issuer: "IBM SkillsBuild",
    date: "2026",
    image: null,
    color: "#06d79c",
    badgeText: "IBM SkillsBuild",
    description:
      "Digital credential covering machine learning, neural networks, and AI foundations.",
  },
  {
    id: "ibm-granite",
    title: "IBM Granite Models for Software Development",
    issuer: "IBM SkillsBuild",
    date: "2026",
    image: null,
    color: "#39a2db",
    badgeText: "IBM Granite",
    description:
      "Digital badge for applying IBM Granite models to software development workflows.",
  },
  {
    id: "ibm-ai-agents",
    title: "Unleashing the Power of AI Agents",
    issuer: "IBM SkillsBuild",
    date: "2026",
    image: null,
    color: "#fb839e",
    badgeText: "Agentic AI",
    description:
      "Digital badge covering AI agent architectures and multi-step reasoning.",
  },
];
