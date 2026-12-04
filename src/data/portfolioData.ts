export type ProjectCategory = 'All' | 'Full-Stack & Web' | 'AI & Vision' | 'Systems & IoT';

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: string;
  focus: string;
}

export interface SkillGroup {
  id: 'programming' | 'web' | 'databases' | 'tools';
  title: string;
  description: string;
  items: {
    name: string;
    context: string;
  }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  focus: string;
  category: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  stack: string[];
  summary: string;
  highlights: string[];
  githubUrl: string;
  visualType:
    | 'dineease'
    | 'resume-analyzer'
    | 'library-sql'
    | 'football-booking'
    | 'water-iot'
    | 'aerodoc'
    | 'vision-editor';
  year: string;
}

export const PROFILE = {
  monogram: 'HAG',
  name: 'Hanish Aradhya G',
  roleHighlight: 'Full-Stack & AI/ML Developer',
  title: 'B.Tech CSE (AIML) Student at REVA University | Full-Stack & AI/ML Developer',
  availability: 'Available for Internships & AI/ML Projects',
  bio: 'Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning at REVA University, Bengaluru. Passionate about programming, problem-solving, full-stack web applications, and practical AI/ML systems.',
  aboutParagraphs: [
    'I am pursuing my B.Tech in Computer Science Engineering (AIML) at REVA University, Bengaluru, focusing on building reliable software systems that bridge full-stack web engineering with practical machine learning.',
    'From relational database backends in PostgreSQL and Supabase to Python computer vision tools and embedded IoT sensor pipelines, I enjoy taking ideas from clean architecture to deployed products.',
  ],
  location: 'Bengaluru, India',
  email: 'hanisharadhya@gmail.com',
  phone: '+91 8971454355',
  githubUrl: 'https://github.com/hanisharadhyag',
  linkedinUrl: 'https://www.linkedin.com/in/hanish-aradhya-g-02321b368/',
};

export const SUMMARY_METRICS = [
  { label: 'Program', value: 'B.Tech CSE (AIML)' },
  { label: 'Cohort', value: '2025–2029' },
  { label: 'Projects Shipped', value: '07 Builds' },
  { label: 'Certifications', value: '03 Verified' },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'reva-btech',
    degree: 'B.Tech in CSE (AIML)',
    institution: 'REVA University, Bengaluru',
    location: 'Bengaluru, Karnataka',
    period: '2025–2029',
    status: 'Undergraduate Degree',
    focus:
      'Specializing in Artificial Intelligence, Machine Learning, Data Structures, Database Systems, and Full-Stack Software Engineering.',
  },
  {
    id: 'narayana-puc',
    degree: '2nd PUC',
    institution: 'Narayana PU College',
    location: 'Bengaluru, Karnataka',
    period: '2024–2025',
    status: 'Pre-University',
    focus:
      'Completed senior secondary coursework with a strong foundation in Mathematics, Physics, and Computer Science fundamentals.',
  },
  {
    id: 'widia-10th',
    degree: '10th Standard',
    institution: 'Widia Poorna Prajna School',
    location: 'Bengaluru, Karnataka',
    period: '2022–2023',
    status: 'Secondary School',
    focus:
      'Built early analytical problem-solving habits, logical reasoning, and foundational programming interest.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Core languages for algorithms, systems logic, and applied AI.',
    items: [
      { name: 'C', context: 'Procedural & memory control' },
      { name: 'C++', context: 'OOP & data structures' },
      { name: 'Python', context: 'AI/ML & computer vision' },
      { name: 'SQL', context: 'Relational query design' },
    ],
  },
  {
    id: 'web',
    title: 'Web Development',
    description: 'Modern frontend interfaces and responsive web engineering.',
    items: [
      { name: 'HTML', context: 'Semantic web markup' },
      { name: 'CSS', context: 'Responsive styling systems' },
      { name: 'JavaScript', context: 'Interactive browser logic' },
      { name: 'React', context: 'Component architecture' },
      { name: 'Vite', context: 'Fast bundling & dev server' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Structured persistence, authentication, and backend APIs.',
    items: [
      { name: 'PostgreSQL', context: 'ACID relational schemas' },
      { name: 'Supabase', context: 'Auth, REST & live data' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Version control, collaboration, and edge cloud deployment.',
    items: [
      { name: 'Git', context: 'Version history & branching' },
      { name: 'GitHub', context: 'Open-source & workflows' },
      { name: 'Vercel', context: 'Production web hosting' },
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'nptel-python',
    title: 'NPTEL Data Management in Python',
    issuer: 'NPTEL (IIT)',
    category: 'Data Systems',
    focus: 'Structured data handling, file parsing, and relational integration in Python.',
  },
  {
    id: 'ibm-ds',
    title: 'IBM Data Science and Analysis with Python',
    issuer: 'IBM',
    category: 'Data Science',
    focus: 'Exploratory data analysis, statistical workflows, and Python data pipelines.',
  },
  {
    id: 'wadhwani-ent',
    title: 'Wadhwani Foundation Entrepreneurship & Business Certification',
    issuer: 'Wadhwani Foundation',
    category: 'Product & Strategy',
    focus: 'Product discovery, venture planning, and user-centric problem framing.',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Full-Stack & Web',
  'AI & Vision',
  'Systems & IoT',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'dineease',
    title: 'DineEase',
    category: 'Full-Stack & Web',
    stack: ['React', 'Vite', 'Supabase', 'PostgreSQL'],
    summary:
      'Restaurant dine-in reservation web application enabling real-time table slot discovery, instant booking management, and structured guest records backed by PostgreSQL.',
    highlights: [
      'Real-time table availability checks powered by Supabase and PostgreSQL.',
      'Responsive reservation flow built with React and Vite for fast mobile and desktop booking.',
      'Structured relational schema separating restaurant capacity, time windows, and guest bookings.',
    ],
    githubUrl: 'https://github.com/hanisharadhyag',
    visualType: 'dineease',
    year: '2025',
  },
  {
    id: 'intelligent-resume-analyzer',
    title: 'Intelligent Resume Analyzer',
    category: 'AI & Vision',
    stack: ['Python', 'AI / NLP'],
    summary:
      'Automated Python and AI resume screening tool that parses candidate resumes, extracts key technical competencies, and evaluates alignment against role requirements.',
    highlights: [
      'Automated text extraction and skill taxonomy matching across unstructured resume PDFs.',
      'Structured candidate evaluation output highlighting missing requirements and role fit.',
      'Modular Python pipeline built for repeatable screening workflows.',
    ],
    githubUrl: 'https://github.com/hanisharadhyag',
    visualType: 'resume-analyzer',
    year: '2025',
  },
  {
    id: 'library-management-system',
    title: 'Library Management System',
    category: 'Systems & IoT',
    stack: ['C', 'C++', 'SQL'],
    summary:
      'Structured record management application built with C/C++ and SQL to handle book cataloging, member issuance, returns, and inventory queries.',
    highlights: [
      'Normalized SQL tables for books, members, and active circulation transactions.',
      'Fast C/C++ command-driven lookup, insertion, and return date reconciliation.',
      'Enforced referential integrity preventing duplicate or orphaned loan records.',
    ],
    githubUrl: 'https://github.com/hanisharadhyag',
    visualType: 'library-sql',
    year: '2024',
  },
  {
    id: 'football-tickets-booking',
    title: 'Football Tickets & Event Booking Website',
    category: 'Full-Stack & Web',
    stack: ['HTML', 'CSS', 'JavaScript', 'Supabase'],
    summary:
      'Interactive matchday ticket and event booking platform featuring fixture browsing, stand selection, and persistent booking confirmation via Supabase.',
    highlights: [
      'Clean fixture discovery and interactive stand/seat tier selection flow.',
      'Persistent ticket reservation state synchronized with Supabase backend tables.',
      'Mobile-first layout crafted with semantic HTML, modern CSS, and vanilla JavaScript.',
    ],
    githubUrl: 'https://github.com/hanisharadhyag',
    visualType: 'football-booking',
    year: '2024',
  },
  {
    id: 'water-quality-monitoring',
    title: 'Water Quality Monitoring System',
    category: 'Systems & IoT',
    stack: ['IoT', 'Turbidity Sensor', 'I2C'],
    summary:
      'Embedded hardware and sensor telemetry system measuring water turbidity levels in real time and streaming calibrated readings via I2C communication.',
    highlights: [
      'Continuous optical turbidity sensing with calibrated threshold evaluation.',
      'I2C bus communication driving live local readout modules with minimal wiring overhead.',
      'Reliable hardware-software integration for environmental water quality checks.',
    ],
    githubUrl: 'https://github.com/hanisharadhyag',
    visualType: 'water-iot',
    year: '2025',
  },
  {
    id: 'aerodoc',
    title: 'Aerodoc',
    category: 'AI & Vision',
    stack: ['AI Healthcare', 'Web Platform'],
    summary:
      'AI healthcare and online doctor consultation platform concept designed to streamline symptom intake, appointment scheduling, and remote clinical triage.',
    highlights: [
      'Guided symptom intake workflow connecting patients with relevant specialists.',
      'Unified consultation view bringing patient vitals, history, and scheduling together.',
      'Designed around accessible, low-friction digital healthcare interactions.',
    ],
    githubUrl: 'https://github.com/hanisharadhyag',
    visualType: 'aerodoc',
    year: '2025',
  },
  {
    id: '2d-editor-object-detection',
    title: '2D Editor & Object Detection System',
    category: 'AI & Vision',
    stack: ['Python', 'Computer Vision'],
    summary:
      'Python-powered 2D canvas editor integrated with computer vision object detection for visual annotation, bounding-box inspection, and image processing.',
    highlights: [
      'Interactive 2D image editing canvas combined with automated object localization.',
      'Real-time bounding-box rendering with class labels and spatial coordinate inspection.',
      'Built in Python using structured computer vision pipelines.',
    ],
    githubUrl: 'https://github.com/hanisharadhyag',
    visualType: 'vision-editor',
    year: '2025',
  },
];
