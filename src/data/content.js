import bannerLight from "../assets/aswin portfolio white.png";
import bannerDark from "../assets/aswin portfolio dark.png";
import resume from "../assets/Aswin_Resume.pdf";
import medicuranceImg from "../assets/medicurance.png";
import smartStudyImg from "../assets/smartstudy.png";
import airaImg from "../assets/chatbot.png";
import cartImg from "../assets/cart.png";
import wasteImg from "../assets/waste.jpg";
import taskserImg from "../assets/taskser.png";
import platstatImg from "../assets/platstat.png";
import handcricketImg from "../assets/handcricket.png";
import webinarImg2 from "../assets/uitm 2.jpeg";
import mentorImg from "../assets/thinkml.jpeg";
import mentorImg2 from "../assets/thinkml2.jpeg";
import conferenceImg from "../assets/conference.jpeg";
import buildathonImg from "../assets/buildathon.jpg";
import buildinaiImg from "../assets/buildinai.jpg";
import esummitImg from "../assets/ideathon.jpeg";
import codextremeImg from "../assets/codextreme.png";
import certificateImg from "../assets/certificate.jpg";

/* Brand / technology marks served from public icon CDNs. */
const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";
const SIMPLE = "https://cdn.simpleicons.org";

export const TECH_LOGOS = {
  Python: `${DEVICON}/python/python-original.svg`,
  Java: `${DEVICON}/java/java-original.svg`,
  C: `${DEVICON}/c/c-original.svg`,
  JavaScript: `${DEVICON}/javascript/javascript-original.svg`,
  HTML5: `${DEVICON}/html5/html5-original.svg`,
  CSS3: `${DEVICON}/css3/css3-original.svg`,
  React: `${DEVICON}/react/react-original.svg`,
  "React.js": `${DEVICON}/react/react-original.svg`,
  Flask: `${DEVICON}/flask/flask-original.svg`,
  "Node.js": `${DEVICON}/nodejs/nodejs-original.svg`,
  "Express.js": `${SIMPLE}/express/94A3B8`,
  PostgreSQL: `${DEVICON}/postgresql/postgresql-original.svg`,
  MongoDB: `${DEVICON}/mongodb/mongodb-original.svg`,
  Supabase: `${SIMPLE}/supabase`,
  Pandas: `${DEVICON}/pandas/pandas-original.svg`,
  NumPy: `${DEVICON}/numpy/numpy-original.svg`,
  "Scikit-learn": `${DEVICON}/scikitlearn/scikitlearn-original.svg`,
  Git: `${DEVICON}/git/git-original.svg`,
  GitHub: `${SIMPLE}/github/8B949E`,
  OpenCV: `${DEVICON}/opencv/opencv-original.svg`,
  Vite: `${DEVICON}/vite/vite-original.svg`,
  "Socket.IO": `${SIMPLE}/socketdotio/22D3C5`,
  Arduino: `${SIMPLE}/arduino/00979D`,
};

export const PROFILE = {
  name: "Aswin N",
  shortName: "Aswin",
  role: "AI Engineer",
  tagline: "MLOps / Agentic AI / Intelligent Systems",
  location: "Coimbatore, Tamil Nadu",
  college: "Kalaignar Karunanidhi Institute of Technology",
  program: "B.E CSE — Artificial Intelligence & Machine Learning",
  cgpa: "9.31 / 10",
  status: "Open to internships & full-time roles",
  email: "kit28.24bam009@email.com",
  github: "https://github.com/Aswin-Hitech",
  linkedin: "https://www.linkedin.com/in/aswin-n-62502b287",
  bannerLight,
  bannerDark,
  resume,
  intro:
    "I design and ship intelligent software — from retrieval-augmented pipelines and agentic workflows to the backend systems and interfaces that make them usable.",
  introShort:
    "Building production-oriented AI systems where models, infrastructure and product thinking meet.",
};

export const NAV = [
  { id: "home", label: "Home", index: "01" },
  { id: "about", label: "About", index: "02" },
  { id: "experience", label: "Experience", index: "03" },
  { id: "arsenal", label: "Technical Skills", index: "04" },
  { id: "projects", label: "Projects", index: "05" },
  { id: "research", label: "Research", index: "06" },
  { id: "achievements", label: "Awards", index: "07" },
  { id: "leadership", label: "Leadership", index: "08" },
  { id: "problem-solving", label: "DSA", index: "09" },
  { id: "contact", label: "Contact", index: "10" },
];

export const HERO_STATS = [
  { value: "9.31", label: "CGPA" },
  { value: "1,468+", label: "DSA solved" },
  { value: "2", label: "IEEE papers" },
];

export const ABOUT_FACTS = [
  { k: "Focus", v: "Generative AI · RAG · Agents" },
  { k: "Based in", v: "Coimbatore, India" },
  { k: "Studying", v: "B.E CSE (AI & ML)" },
  { k: "CGPA", v: "9.31 / 10" },
];

export const EDUCATION = [
  {
    title: "B.E — Computer Science & Engineering",
    meta: "Artificial Intelligence & Machine Learning",
    place: "Kalaignar Karunanidhi Institute of Technology, Coimbatore",
    detail:
      "Hands-on across AI, machine learning, deep learning, computer vision, NLP, full-stack development and modern AI frameworks — combining coursework with shipped projects.",
    current: true,
  },
  {
    title: "Higher Secondary (HSC)",
    meta: "Biology–Mathematics stream · 85.6% (512/600)",
    place: "Shaanthi Matriculation Higher Secondary School, Pollachi",
    detail:
      "Built a strong foundation in mathematics, science and logical reasoning that shaped my analytical thinking.",
  },
  {
    title: "SSLC",
    meta: "92.2% (461/500)",
    place: "Shaanthi Matriculation Higher Secondary School, Pollachi",
    detail:
      "Early grounding in reasoning and problem solving that led me toward engineering.",
  },
];

export const EXPERIENCE = [
  {
    type: "Internship",
    role: "Data Analytics Intern",
    org: "Ociuz Infotech Pvt. Ltd.",
    period: "2026",
    summary:
      "Worked on data analytics projects end to end — from raw, messy datasets to dashboards that decision-makers can actually use.",
    bullets: [
      "Cleaned and preprocessed raw datasets with Python (Pandas) and SQL — handling missing values, duplicates and inconsistent formats before analysis.",
      "Ran exploratory data analysis (EDA) to surface category-level trends and KPI movements, translating raw data into clear, decision-ready insights.",
      "Built interactive Power BI dashboards with KPI tracking, category-wise analysis and trend visualisations for stakeholder reporting.",
    ],
    tags: ["Power BI", "Python", "Pandas", "SQL", "EDA"],
    links: [
      {
        label: "LinkedIn post",
        href: "https://lnkd.in/p/diWgnekw",
      },
      {
        label: "Certificate",
        href: "https://lnkd.in/p/dH8p8qgE",
      },
    ],
    certificate: certificateImg,
  },
  {
    type: "Speaking",
    role: "International Webinar Speaker",
    org: "Universiti Teknologi MARA (UiTM), Malaysia",
    summary:
      "Delivered an international technical webinar on emerging AI technologies, their practical applications and career opportunities in AI — with interactive discussion for participants.",
    tags: ["Generative AI", "Career Guidance", "Public Speaking"],
  },
  {
    type: "Research",
    role: "Research Presenter",
    org: "ICON REACT 4K · Sri Shakthi Institute of Engineering and Technology",
    summary:
      "Presented the SmartStudy research paper at an international conference, applying AI, OCR and large language models to build an intelligent exam-preparation assistant.",
    tags: ["Research", "AI", "LLMs"],
  },
];

export const SKILL_GROUPS = [
  {
    id: "ai",
    title: "AI & Machine Learning",
    blurb: "Applied modelling, evaluation and intelligent automation.",
    items: [
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "Computer Vision",
      "BERT",
      "Scikit-learn",
      "Feature Engineering",
    ],
  },
  {
    id: "genai",
    title: "Generative AI & LLMs",
    blurb: "Retrieval, prompting and agentic application design.",
    items: [
      "Large Language Models",
      "RAG",
      "LangChain",
      "Prompt Engineering",
      "AI Agents",
      "Vector Search",
    ],
  },
  {
    id: "languages",
    title: "Languages",
    blurb: "The base layer of everything I build.",
    items: ["Python", "Java", "C", "SQL", "JavaScript", "HTML5", "CSS3"],
  },
  {
    id: "backend",
    title: "Backend Engineering",
    blurb: "APIs, services and data flow.",
    items: ["Flask", "REST APIs", "Node.js", "Express.js"],
  },
  {
    id: "frontend",
    title: "Frontend",
    blurb: "Interfaces that make systems usable.",
    items: ["React.js", "Vite", "Responsive UI", "Component Architecture"],
  },
  {
    id: "data",
    title: "Databases & Data",
    blurb: "Modelling, querying and insight.",
    items: ["PostgreSQL", "MongoDB", "Supabase", "Pandas", "NumPy", "Power BI"],
  },
  {
    id: "tools",
    title: "Tools & Core CS",
    blurb: "Engineering practice and fundamentals.",
    items: ["Git", "GitHub", "OCR", "OpenCV", "DSA", "OOP", "DBMS"],
  },
];

export const PROJECTS = [
  {
    id: "medicurance",
    name: "Medicurance",
    subtitle: "AI Medical Claim Validation",
    status: "Built",
    featured: true,
    summary:
      "An intelligent healthcare claim validation platform that automates pensioner medical reimbursement using RAG, LLMs, OCR and fraud detection.",
    problem:
      "Medical reimbursement claims are verified manually — slow, inconsistent and hard to audit at scale.",
    solution:
      "An AI pipeline that reads medical documents, checks them against scheme guidelines and produces explainable validation reports for officers.",
    contribution:
      "Built the document-extraction and RAG validation flow, the Flask backend and the data layer across MongoDB, PostgreSQL and Supabase storage.",
    architecture: [
      "OCR + image preprocessing",
      "RAG over scheme guidelines",
      "LLM validation & confidence scoring",
      "Flask API + database layer",
      "Officer review & reports",
    ],
    stack: ["Python", "Flask", "RAG", "LLMs", "OCR", "MongoDB", "PostgreSQL", "Supabase"],
    image: medicuranceImg,
    links: { github: "https://github.com/Aswin-Hitech/Medicurance" },
  },
  {
    id: "handcricket",
    name: "Hand Cricket",
    subtitle: "Real-time Web Cricket",
    status: "Live",
    spotlight: true,
    summary:
      "A fully playable web version of hand cricket — real-time gameplay, an interactive match UI, responsive controls and sound effects that make every ball feel alive.",
    problem:
      "Hand cricket lives in the gaps of a classroom or a bus ride — there was no polished, instantly playable digital version with real feedback.",
    solution:
      "A browser game with ball-by-ball hand input, a live scoring engine, audio cues and a responsive match interface that works across devices.",
    contribution:
      "Built the game engine, the real-time match flow, the responsive UI and the audio interaction layer.",
    architecture: [
      "Match setup & player input",
      "Ball-by-ball hand resolution",
      "Live score & wicket engine",
      "Sound effects & audio feedback",
      "Responsive match interface",
    ],
    stack: ["React", "Vite", "Socket.IO", "Web Audio API", "Responsive UI"],
    image: handcricketImg,
    links: { live: "https://fold-cricket.vercel.app/" },
  },
  {
    id: "aira",
    name: "AIRA",
    subtitle: "AI Railway Assistant",
    status: "Built",
    summary:
      "An intelligent railway complaint system that classifies issues and detects urgency from natural language.",
    problem:
      "Manual complaint triage delays urgent safety and medical cases in public transport.",
    solution:
      "BERT-based urgency detection and complaint categorisation that routes issues to the right department with priority escalation.",
    contribution:
      "Designed the NLP classification approach and the routing pipeline for complaints.",
    architecture: [
      "Complaint intake",
      "BERT urgency detection",
      "Category routing",
      "Priority escalation",
    ],
    stack: ["Python", "BERT", "NLP", "Machine Learning"],
    image: airaImg,
    links: {},
  },
  {
    id: "platstat",
    name: "PlatStat",
    subtitle: "Competitive Programming Analytics",
    status: "Live",
    summary:
      "A companion web app that turns competitive-programming activity into a single analyzer and dashboard view.",
    problem:
      "Progress across coding platforms is scattered across separate profiles and hard to see at a glance.",
    solution:
      "An analyzer and dashboard that bring platform statistics together into one readable view.",
    contribution:
      "Designed and built the app — from the analysis views to the dashboard interface.",
    architecture: [
      "Platform data intake",
      "Analyzer views",
      "Dashboard summaries",
      "Deployed web interface",
    ],
    stack: ["Web", "Analytics", "Dashboards"],
    image: platstatImg,
    links: { live: "https://platstat.vercel.app/" },
  },
  {
    id: "smartstudy",
    name: "SmartStudy",
    subtitle: "AI Exam Preparation Assistant",
    status: "Built",
    summary:
      "A personalised learning assistant that evaluates preparation and generates adaptive study guidance.",
    problem:
      "Generic study material rarely adapts to a student's actual weak areas.",
    solution:
      "OCR of notes and papers plus LLM-generated explanations, summaries and revision strategies, with progress analytics.",
    contribution:
      "Built the end-to-end application and the AI assistant flow, later presented as conference research.",
    architecture: [
      "OCR from notes & papers",
      "LLM explanations & summaries",
      "Adaptive revision plans",
      "Progress analytics",
    ],
    stack: ["Python", "OCR", "LLMs", "Machine Learning"],
    image: smartStudyImg,
    links: { github: "https://github.com/Aswin-Hitech/SmartStudy-Assist" },
  },
  {
    id: "pulsecart",
    name: "PulseCart",
    subtitle: "Java Shopping Cart System",
    status: "Built",
    summary:
      "A desktop e-commerce application built with Java Swing and object-oriented design.",
    problem:
      "A practical exercise in turning OOP principles into a real, usable desktop application.",
    solution:
      "A modular Swing app with product browsing, cart management, billing and live price calculation.",
    contribution:
      "Architected the product, customer, order and cart classes and the full GUI.",
    architecture: [
      "Modular OOP class model",
      "Java Swing GUI",
      "Cart & billing engine",
      "Event handling",
    ],
    stack: ["Java", "Java Swing", "OOP"],
    image: cartImg,
    links: { github: "https://github.com/Aswin-Hitech/PULSECART" },
  },
  {
    id: "taskser",
    name: "Taskser",
    subtitle: "AI Productivity & Career Platform",
    status: "In progress",
    summary:
      "A full-stack productivity platform combining AI-assisted scheduling, contest tracking and AI career roadmaps.",
    problem:
      "Planning tools rarely connect daily tasks to longer-term career goals.",
    solution:
      "AI-assisted scheduling and roadmap tracking that ties day-to-day work to outcomes, with authenticated user accounts.",
    contribution:
      "Designing the product model, the AI scheduling assistance and the authentication flow.",
    architecture: [
      "AI scheduling assistant",
      "Contest tracking",
      "AI career roadmaps",
      "JWT authentication",
    ],
    stack: ["React", "JWT", "AI", "Backend"],
    image: taskserImg,
    links: {},
  },
  {
    id: "waste",
    name: "Smart Waste Segregator",
    subtitle: "IoT Waste Automation",
    status: "Hackathon",
    summary:
      "An IoT system that automatically separates dry and wet waste, built during a 36-hour hackathon.",
    problem:
      "Manual waste segregation is inconsistent and inefficient at the source.",
    solution:
      "Sensors and actuators identify and separate waste, with planned automated zipping and rinsing.",
    contribution:
      "Built the hardware automation flow as part of a team during the hackathon.",
    architecture: [
      "Sensor detection",
      "Arduino control",
      "Motor-driven separation",
      "Planned mobile integration",
    ],
    stack: ["Arduino", "Sensors", "Embedded Systems"],
    image: wasteImg,
    links: {},
  },
];

export const PUBLICATIONS = [
  {
    title:
      "StudySmart Assistant: An AI-Driven Exam Preparation Platform with Automated Question Generation, Real-Time Proctoring, and Personalized Learning Analytics",
    kind: "IEEE Publication",
    venue: "IEEE Proceedings",
    date: "November 2026",
    authors: "Aswin N, Melvin Jessan, Manojkumar C",
    guide: "Ms. Anu Priya A",
    summary:
      "An AI-driven exam preparation platform that combines automated question generation, real-time proctoring and personalised learning analytics to build adaptive study experiences.",
    contribution:
      "Co-authored the platform design and the AI pipeline spanning question generation, proctoring and learning analytics.",
    paper: "https://lnkd.in/gVEAukRY",
    post: "https://lnkd.in/p/dr3Kyjzh",
  },
  {
    title:
      "ScabXAI: An Explainable AI Framework for Early Scabies Detection Using EfficientNetV2-S, Grad-CAM, and Large Language Models",
    kind: "IEEE Publication",
    venue: "IEEE Proceedings",
    date: "November 2026",
    authors: "Aswin N, Melvin Jessan, Manojkumar C",
    guide: "Ms. Anu Priya A",
    summary:
      "An explainable AI framework for early scabies detection — EfficientNetV2-S for image classification, Grad-CAM for visual explainability and large language models for intelligent assistance.",
    contribution:
      "Co-authored the explainability-focused framework, connecting model predictions with interpretable visual evidence and LLM-assisted guidance.",
    paper: "https://lnkd.in/gKnqtkTi",
    post: "https://lnkd.in/p/df7dGQD2",
  },
];

export const HACKATHONS = [
  {
    event: "Buildathon 2026",
    title: "Jury's Choice — Best Project Award",
    org: "Kalaignar Karunanidhi Institute of Technology, Coimbatore",
    description:
      "Recognised by the jury as the best project at Buildathon 2026 — a build sprint judged on originality, execution and demo quality.",
    tag: "Award",
    image: buildathonImg,
    post: "https://lnkd.in/p/dbWejktS",
  },
  {
    event: "BuildInAI India Hackathon",
    title: "Top 1.5% Finalist",
    org: "600+ competing teams",
    description:
      "Finished in the top 1.5% of a national AI hackathon field of more than 600 teams.",
    tag: "Finalist",
    image: buildinaiImg,
    post: "https://lnkd.in/p/dmfvD-SQ",
  },
  {
    event: "IIITDM Kancheepuram E-Summit",
    title: "National Finalist",
    org: "E-Summit · IIITDM Kancheepuram",
    description:
      "Reached the national finals of the E-Summit ideathon with a working prototype and a full pitch.",
    tag: "Finalist",
    image: esummitImg,
    post: "https://lnkd.in/p/dacZqkdp",
  },
  {
    event: "CodeXtreme 24-Hour Hackathon",
    title: "Top 5 in my college",
    org: "24-hour coding challenge",
    description:
      "Placed in the top five contestants in a 24-hour hackathon — solved DSA problems consistently to stay up in the league.",
    tag: "Top 5",
    image: codextremeImg,
  },
];

export const VOLUNTEERING = [
  {
    role: "Technical Seminar Series",
    org: "Buddy Bytes",
    description:
      "Ran technical seminars for junior students covering programming fundamentals, software development practice and structured problem solving — built around live examples and open Q&A.",
    tags: ["Mentoring", "Programming", "Problem Solving"],
    image: mentorImg,
  },
  {
    role: "PlatStat — Developer & Maintainer",
    org: "Community tool",
    description:
      "Built and maintain PlatStat, a public analytics companion for competitive programmers that brings scattered platform stats into one analyzer and dashboard.",
    tags: ["Analytics", "Web", "Community"],
    link: "https://platstat.vercel.app/",
    linkLabel: "Open PlatStat",
    image: platstatImg,
  },
];

export const GALLERY = [webinarImg2, mentorImg2, conferenceImg, mentorImg];

export const DSA_STATS = [
  { value: "1,468+", label: "Problems solved" },
  { value: "163+", label: "Contests" },
  { value: "308+", label: "Day streak" },
  { value: "Top 13.07%", label: "LeetCode" },
];

export const PLATFORMS = [
  {
    name: "LeetCode",
    handle: "Aswin_codekit",
    accent: "#ffa116",
    logo: `${SIMPLE}/leetcode/FFA116`,
    metrics: [
      { k: "Rating", v: "1714" },
      { k: "Highest", v: "1714" },
      { k: "Solved", v: "750+" },
      { k: "Global", v: "Top 13.07%" },
    ],
    url: "https://leetcode.com/u/Aswin_codekit",
  },
  {
    name: "CodeChef",
    handle: "kit28aiml009",
    accent: "#c08a5e",
    logo: `${SIMPLE}/codechef/C08A5E`,
    metrics: [
      { k: "Rating", v: "1580" },
      { k: "Highest", v: "1602" },
      { k: "Solved", v: "671+" },
      { k: "Badge", v: "2★" },
      { k: "Global", v: "17,445" },
    ],
    url: "https://www.codechef.com/users/kit28aiml009",
  },
  {
    name: "Codeforces",
    handle: "kit28.24bam009",
    accent: "#3b82f6",
    logo: `${SIMPLE}/codeforces/3B82F6`,
    metrics: [
      { k: "Rating", v: "817" },
      { k: "Highest", v: "1020" },
      { k: "Rank", v: "Newbie" },
    ],
    url: "https://codeforces.com/profile/kit28.24bam009",
  },
  {
    name: "GitHub",
    handle: "Aswin-Hitech",
    accent: "#8b949e",
    logo: `${SIMPLE}/github/8B949E`,
    metrics: [
      { k: "Profile", v: "Active" },
      { k: "Focus", v: "AI · ML · Full-stack" },
    ],
    url: "https://github.com/Aswin-Hitech",
  },
];

export const SOCIALS = [
  {
    label: "GitHub",
    href: PROFILE.github,
    logo: `${SIMPLE}/github/8B949E`,
  },
  {
    label: "LinkedIn",
    href: PROFILE.linkedin,
    logo: `${DEVICON}/linkedin/linkedin-original.svg`,
  },
  {
    label: "CodeChef",
    href: "https://www.codechef.com/users/kit28aiml009",
    logo: `${SIMPLE}/codechef/C08A5E`,
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com/u/Aswin_codekit",
    logo: `${SIMPLE}/leetcode/FFA116`,
  },
  {
    label: "Codeforces",
    href: "https://codeforces.com/profile/kit28.24bam009",
    logo: `${SIMPLE}/codeforces/3B82F6`,
  },
];
