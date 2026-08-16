export const personalInfo = {
  name: "Nithiyanila Sivakumar",
  title: "Frontend Developer & UI Engineer",
  tagline: "Frontend Developer crafting clean, responsive web experiences — open for freelance work",
  shortBio: "Computer Science Engineering student with hands-on frontend, web development, and software testing experience.",
  fullBio: "Computer Science Engineering student (graduating 2027) with a strong foundation in Java, SQL, OOP, DBMS, Data Structures, HTML, CSS and JavaScript. Hands-on experience across web development, frontend development, and software testing through internships and academic projects. Comfortable with Git, GitHub, and React.js, and now taking on freelance frontend work.",
  status: "Open for freelance work",
  location: "India",
  education: "B.E. Computer Science Engineering, Dhirajlal Gandhi College of Technology (2023–Present)",
  email: "nithiyanilasivakumar@gmail.com",
  linkedin: "https://linkedin.com/in/nithiyanila-sivakumar",
  github: "https://github.com/Nila_7",
  avatarUrl: "/avatar.png",
};

export const quickFacts = [
  {
    label: "Education",
    value: "B.E. Computer Science Engineering",
    subtext: "Dhirajlal Gandhi College of Technology (2023–Present)",
    icon: "GraduationCap",
  },
  {
    label: "Location",
    value: "India",
    subtext: "Available for remote worldwide work",
    icon: "MapPin",
  },
  {
    label: "Status",
    value: "Open for Freelance Projects",
    subtext: "Accepting landing pages, React apps & UI work",
    icon: "Sparkles",
  },
  {
    label: "Focus Area",
    value: "Frontend Development & Testing",
    subtext: "React.js, Tailwind CSS, Responsive UI & QA",
    icon: "Code2",
  },
];

export const skillCategories = [
  {
    id: "languages",
    title: "Programming Languages",
    icon: "Code",
    description: "Core logic and problem-solving foundations",
    skills: ["Java", "Python", "C", "C++", "JavaScript", "SQL"],
  },
  {
    id: "web",
    title: "Web Technologies",
    icon: "Globe",
    description: "Modern frontend frameworks and styling tools",
    skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Bootstrap", "Laravel (Basics)"],
  },
  {
    id: "database",
    title: "Database Systems",
    icon: "Database",
    description: "Data management and relational structure querying",
    skills: ["Oracle", "Firebase", "SQL", "DBMS Concepts"],
  },
  {
    id: "tools",
    title: "Tools & Testing",
    icon: "Wrench",
    description: "Development workflow and software quality assurance",
    skills: ["Git", "GitHub", "VS Code", "Eclipse", "Manual Testing", "Test Case Writing", "Bug Reporting", "Jira (learning)"],
  },
];

export const projects = [
 
  {
    id: "bpo-call-center",
    title: "BPO Call Center System",
    subtitle: "Role-Based Management Portal",
    description: "Comprehensive web application featuring Firebase Authentication, Cloud Firestore integration, role-based admin/agent dashboards, and real-time data listeners.",
    details: "Enables multi-tier user role management (agents, supervisors, managers), real-time ticket tracking, call metrics visualization, and live state syncing across connected clients.",
    tech: ["React.js", "Firebase Auth", "Firestore", "Tailwind CSS"],
    category: "Web Applications",
    featured: true,
    github: "https://github.com/Nila-7/calltrack-bpo-management.git",
    liveUrl: "https://calltrack-bpo-management.vercel.app/",
    hasLiveDemo: true,
    gradient: "from-violet-600 to-fuchsia-600",
  },
   {
    id: "ai-content-automation",
    title: "AI Content Automation",
    subtitle: "AI-Powered Social Media Content Workflow",
    description:
      "AI-powered content automation workflow that generates tailored social media content and streamlines publishing across multiple platforms.",
    details:
      "Built an automated content generation workflow using n8n and AI APIs to create platform-specific content for LinkedIn, X/Twitter, and Instagram, reducing repetitive content creation tasks.",
    tech: [
      "n8n",
      "Groq API",
      "Node.js",
      "AI Automation",
      "Prompt Engineering",
    ],
    category: "AI & Automation",
    featured: true,
    github: "https://github.com/Nila-7/ai-content-automation.git",
    liveUrl: "https://us2.make.com/public/shared-scenario/dlJ8aWU4AY5/integration-google-sheets",
    hasLiveDemo: false,
    gradient: "from-fuchsia-600 to-purple-600",
  },
   {
    id: "intellisecurex",
    title: "IntelliSecureX",
    subtitle: "Identity-Aware Document Deception Engine",
    description:
      "Security-focused web application designed for identity-aware access, role-based user management, document protection, and intelligent security workflows.",
    details:
      "Built with a modern Next.js architecture integrating Firebase authentication and data services with AI-powered entity detection to support secure document handling and role-aware experiences.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Firebase",
      "Genkit AI",
    ],
    category: "Security & AI",
    featured: true,
    github: "https://github.com/Nila-7/IntelliSecureX.git",
    liveUrl: "https://intellisecurex.netlify.app/",
    hasLiveDemo: false,
    gradient: "from-violet-600 to-indigo-600",
  },
  {
    id: "hintly",
    title: "Hintly",
    subtitle: "Interactive Code Learning Platform",
    description: "Programming learning platform guiding users through coding challenges with step-by-step hints and an integrated syntax-highlighted CodeMirror editor with smart indentation.",
    details: "Features real-time syntax checking, adaptive step-by-step problem guidance, custom code runner hooks, and responsive multi-pane IDE layout.",
    tech: ["React.js", "CodeMirror API", "JavaScript", "Tailwind CSS"],
    category: "Web Applications",
    featured: true,
    github: "https://github.com/Nila-7/hintly.git",
    liveUrl: "https://hintly.vercel.app/",
    hasLiveDemo: true,
    gradient: "from-blue-600 to-purple-600",
  },
  {
    id: "bookmyshow",
    title: "BookMyShow",
    subtitle: "Movie Booking Web Experience",
    description:
      "Modern movie discovery and booking interface inspired by real-world cinema platforms, with responsive layouts and interactive user experiences.",
    details:
      "Designed and developed a responsive frontend experience focused on movie discovery, cinema browsing, booking flows, and a polished entertainment-focused interface.",
    tech: [
      "React",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Responsive Design",
    ],
    category: "Web Applications",
    featured: true,
    github: "https://github.com/Nila-7/bookmyshow-home-base.git",
    liveUrl: "https://bookmyshow-home-base.vercel.app/",
    hasLiveDemo: true,
    gradient: "from-red-600 to-orange-600",
  },
  {
    id: "creative-learning",
    title: "Creative Learning Platform",
    subtitle: "Interactive Educational Portal",
    description: "Interactive HTML/CSS/JS platform with educational video courses, knowledge testing quizzes, progress tracking, and fully responsive UI.",
    details: "Designed for seamless mobile and desktop learning with video chapter markers, automated quiz scoring, dynamic feedback, and clean modern aesthetics.",
    tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
    category: "Web Applications",
    featured: false,
    github: "https://github.com/Nila-7/Creative-Learning.git",
    liveUrl: "https://creative-learning-weld.vercel.app/",
    hasLiveDemo: true,
    gradient: "from-emerald-600 to-teal-600",
  },
   {
    id: "nexus",
    title: "NEXUS",
    subtitle: "Futuristic Desktop AI Assistant",
    description: "Futuristic desktop assistant app with a sci-fi aesthetic, multi-mode AI chat interface, integrated task manager, and built-in music player.",
    details: "Built with a futuristic sci-fi visual style featuring customizable ambient themes, AI conversation models, interactive productivity task widgets, and background audio controls for deep work focus.",
    tech: ["React.js", "Tailwind CSS", "AI API", "Web Audio API", "LocalStorage"],
    category: "AI & Tools",
    featured: true,
    github: "https://github.com/Nila-7/Nexus.git",
    liveUrl: "https://nexus-six-rust-60.vercel.app/",
    hasLiveDemo: true,
    gradient: "from-purple-600 to-indigo-600",
  },
  {
    id: "dreamweaver",
    title: "Dreamweaver Stories",
    subtitle: "Interactive Storytelling Platform",
    description:
      "Creative storytelling web application designed to present immersive stories through a modern and engaging digital experience.",
    details:
      "Focused on creating an expressive storytelling interface with smooth navigation, responsive layouts, and an immersive visual presentation for readers.",
    tech: [
      "React",
      "JavaScript",
      "CSS3",
      "Responsive Design",
    ],
    category: "Creative Web Applications",
    featured: true,
    github: "https://github.com/Nila-7/dreamweaver-stories.git",
    liveUrl: "https://dreamweaver-stories-alpha.vercel.app/",
    hasLiveDemo: true,
    gradient: "from-purple-600 to-pink-600",
  },{
    id: "threadnest",
    title: "ThreadNest",
    subtitle: "Chat-to-Memory Knowledge Platform",
    description:
      "A modern application that transforms conversations into organized, reusable memories and knowledge through a chat-centered experience.",
    details:
      "Designed to turn meaningful conversations into structured memories while providing an intuitive interface for organizing and revisiting saved information.",
    tech: [
      "React",
      "Vite",
      "JavaScript",
      "Supabase",
      "Tailwind CSS",
    ],
    category: "AI & Tools",
    featured: false,
    github: "https://github.com/Nila-7/chat-to-memory-weaver.git",
    liveUrl: "https://chat-to-memory-weaver.vercel.app/",
    hasLiveDemo: true,
    gradient: "from-cyan-600 to-blue-600",
  },

];

export const experience = [
  {
    id: "airavad",
    role: "Web Developer Intern",
    company: "Airavad Web Solutions Pvt. Ltd.",
    period: "August 2025",
    type: "Internship",
    location: "Remote / Onsite",
    highlights: [
      "Developed custom AJAX-based form validation to enhance user experience without page reloads.",
      "Contributed to UI design improvements and layout optimization for client projects.",
      "Assisted senior developers with frontend debugging, cross-browser compatibility, and manual testing."
    ],
    tech: ["JavaScript", "AJAX", "HTML/CSS", "Frontend Testing", "UI Optimization"],
  },
  {
    id: "cognifyz",
    role: "Frontend Development Intern",
    company: "Cognifyz Technologies",
    period: "April 2025 – May 2025",
    type: "Internship",
    location: "Remote",
    highlights: [
      "Built responsive, mobile-first web pages using modern HTML5, CSS3, and Bootstrap framework.",
      "Improved site usability and accessibility across mobile, tablet, and desktop viewports.",
      "Collaborated on front-end code reviews, responsive layout refactoring, and bug fixes."
    ],
    tech: ["HTML5", "CSS3", "Bootstrap", "Responsive Design", "Git"],
  },
  {
    id: "internship-studio",
    role: "Data Science Intern",
    company: "Internship Studio",
    period: "July 2025 – August 2025",
    type: "Internship",
    location: "Remote",
    highlights: [
      "Learned fundamentals of data science and data analysis.",
      "Worked with datasets and explored basic machine learning concepts.",
      "Gained hands-on experience in data preprocessing and data visualization."
    ],
    tech: ["Python", "Data Science", "Data Analysis", "Machine Learning", "Data Visualization"],
  },
  {
    id: "pci-analytics",
    role: "PCI IT & Analytics",
    company: "PCI IT & Analytics",
    period: "2026 – Present",
    type: "Internship",
    location: "Remote",
    isCurrent: true,
    highlights: [
      "Gaining hands-on industrial practice in IT systems, data engineering, analytics workflows, and modern software solutions."
    ],
    tech: ["PCI IT & Analytics", "Data Analytics", "IT Systems", "Software Engineering"],
  },
];

export const journeyTimeline = [
  {
    id: "pci-analytics-2026",
    year: "2026",
    category: "Current & Internships",
    title: "PCI IT & Analytics — Current Internship",
    subtitle: "Active Industry Internship Role",
    isCurrent: true,
    badge: "CURRENT",
    iconType: "Activity",
    highlights: [
      "Selected for active IT & Analytics internship role, contributing to analytics workflows and software solutions.",
      "Gaining hands-on industrial practice in IT systems, data engineering, and modern web application development."
    ],
    tags: ["PCI IT & Analytics", "Current Internship", "IT Systems", "Analytics"],
  },
  {
    id: "corizo-iit-bombay-2026",
    year: "2026",
    category: "Certifications",
    title: "Data Science Training — Corizo x IIT Bombay",
    subtitle: "In collaboration with IIT Bombay Mood Indigo (Jan 2026 – Feb 2026)",
    isCurrent: false,
    badge: "IIT Bombay Partnered",
    iconType: "GraduationCap",
    highlights: [
      "Completed comprehensive training in data science concepts, statistical modeling, and data analytics.",
      "Hands-on practice in dataset preprocessing, exploratory data analysis (EDA), and machine learning fundamentals."
    ],
    tags: ["Data Science", "Machine Learning", "Corizo", "IIT Bombay Mood Indigo"],
  },
  {
    id: "workshops-events-2025",
    year: "2025–2026",
    category: "Hackathons & Events",
    title: "Workshops, Quizzes & Skill Acceleration",
    subtitle: "AI Workflows, BIS Quiz & Naukri BiQuest #22",
    isCurrent: false,
    badge: "Workshops",
    iconType: "Presentation",
    highlights: [
      "NxtWave MCP Mega Workshop — AI Workflows & Prompt Engineering",
      "National Level Quiz — World Standards Day (Bureau of Indian Standards / BIS)",
      "Naukri Campus BiQuest #22 — Business Terminology Quiz",
      "Attended technical podcasts and expert-led workshops",
      "Participated in college-level technical events including hackathons, paper presentations, code debugging, and workshops"
    ],
    tags: ["AI Workflows", "BIS Quiz", "Naukri BiQuest", "Hackathons", "Code Debugging"],
  },
  {
    id: "leadership-sih-2025",
    year: "2025",
    category: "Leadership",
    title: "RACE Chairman & Hackathons & Innovation",
    subtitle: "Executive Leadership & National Competitions",
    isCurrent: false,
    badge: "Leadership",
    iconType: "ShieldCheck",
    highlights: [
      "Chairman — RACE (2025–2026) executive student leadership role",
      "Smart India Hackathon (SIH) Participant",
      "TANCAM Participant & TNWISE Participant",
      "Kalam's Young Achievers Award Participant",
      "24-Hour SDG Challenge Participant"
    ],
    tags: ["RACE Chairman", "Smart India Hackathon", "TANCAM", "TNWISE", "SDG Challenge"],
  },
  {
    id: "internships-2025",
    year: "2025",
    category: "Current & Internships",
    title: "Industry Internships (Cognifyz, Internship Studio & Airavad)",
    subtitle: "Frontend Development, Data Science & Web Engineering",
    isCurrent: false,
    badge: "3 Internships",
    iconType: "Briefcase",
    highlights: [
      "Frontend Development Intern — Cognifyz Technologies (Apr 2025 – May 2025): Developed responsive web pages using HTML, CSS, and Bootstrap.",
      "Data Science Intern — Internship Studio (July 2025 – Aug 2025): Fundamental data analysis, preprocessing, datasets & machine learning visualization.",
      "Web Developer Intern — Airavad Web Solutions Pvt. Ltd. (Aug 2025): AJAX-based form validation, UI improvements, debugging & web testing."
    ],
    tags: ["Cognifyz Technologies", "Internship Studio", "Airavad Web Solutions", "AJAX", "Data Analysis"],
  },
  {
    id: "certifications-2025",
    year: "2025",
    category: "Certifications",
    title: "NPTEL, AWS Educate & Infosys Springboard",
    subtitle: "9 Technical & Professional Certifications",
    isCurrent: false,
    badge: "9 Certifications",
    iconType: "Award",
    highlights: [
      "NPTEL — Programming in Java — 69% (2025)",
      "NPTEL — Database Management System — 55% (2025)",
      "AWS Educate — Introduction to Generative AI",
      "Infosys Springboard — Digital Dexterity, High Impact Presentations, Time Management",
      "NxtWave — Static Website Development, Responsive Web Development, Introduction to Database"
    ],
    tags: ["NPTEL Java (69%)", "NPTEL DBMS (55%)", "AWS GenAI", "Infosys Springboard", "NxtWave"],
  },
  {
    id: "csi-leadership-2024",
    year: "2024–2025",
    category: "Leadership",
    title: "CSI Joint Secretary & Technical Activities",
    subtitle: "Joint Secretary — Computer Society of India (2024–2025)",
    isCurrent: false,
    badge: "CSI Executive",
    iconType: "Users",
    highlights: [
      "Joint Secretary — Computer Society of India (CSI) (2024–2025)",
      "Participated in technical events, workshops, hackathons, paper presentations, code debugging events, and technical activities."
    ],
    tags: ["CSI Joint Secretary", "Technical Events", "Paper Presentation", "Code Debugging"],
  },
  {
    id: "pgdca-dca-2023",
    year: "2023",
    category: "Certifications",
    title: "Computer Application Diplomas (PGDCA & DCA)",
    subtitle: "TCDS Certifications (2023)",
    isCurrent: false,
    badge: "Diplomas",
    iconType: "GraduationCap",
    highlights: [
      "Post Graduate Diploma in Computer Applications (PGDCA) — TCDS (2023)",
      "Diploma in Computer Applications (DCA) — TCDS (2023)"
    ],
    tags: ["PGDCA", "DCA", "TCDS Diploma", "Computer Applications"],
  },
];
