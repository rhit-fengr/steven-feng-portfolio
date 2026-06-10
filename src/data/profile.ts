export type NavItem = {
  label: string;
  href: string;
};

export type TimelineItem = {
  title: string;
  organization: string;
  location?: string;
  date: string;
  summary: string;
  highlights: string[];
};

export type Project = {
  id: string;
  title: string;
  category: string;
  tech: string[];
  summary: string;
  impact: string[];
};

export type SkillGroup = {
  title: string;
  skills: string[];
};

export type ResumeLink = {
  label: string;
  href?: string;
  primary?: boolean;
  comingSoon?: boolean;
};

const basePath = import.meta.env.BASE_URL;

export const profile = {
  name: 'Ruixin Feng (Steven)',
  location: 'Houston, TX',
  headline: 'Software Engineer | AI/LLM Evaluator | SDET & Automation | Data/GenAI Systems',
  intro:
    'I build and evaluate reliable software systems across backend platforms, AI workflows, QA automation, and industrial operations. My background combines computer science, mathematics, software engineering, operational technology, and AI model evaluation.',
  email: 'stevenfengruixin@gmail.com',
  linkedIn: 'https://www.linkedin.com/in/steven-feng-jfj',
  github: '',
  availability:
    'Open to software engineering, AI evaluation, SDET, data/GenAI, and technical operations opportunities.',
  resumePath: `${basePath}resume/Steven_Feng_Master_Resume.pdf`,
};

export const navItems: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];

export const aboutHighlights = [
  'B.S. in Mathematics & Computer Science from Rose-Hulman Institute of Technology.',
  'M.S. in Information Technology at Westcliff University.',
  'Experience across software engineering, QA automation, operational monitoring systems, and AI/LLM evaluation.',
  'Strong interest in reliable systems, AI-agent testing, and translating real-world operations into software workflows.',
];

export const timeline: TimelineItem[] = [
  {
    title: 'M.S. Information Technology / Information Systems',
    organization: 'Westcliff University',
    date: 'Sept 2025 - Present',
    summary: 'Graduate study focused on information systems and applied technology leadership.',
    highlights: ['Current graduate program in Information Technology.', 'Coursework supports data, systems, and technical operations work.'],
  },
  {
    title: 'Operation & Maintenance Manager / Technical Solutions Engineer',
    organization: 'Bitmain Technologies',
    location: 'Houston, TX',
    date: 'May 2023 - Present',
    summary: 'Supported multi-site industrial operations, facility reliability, and monitoring-system workflows.',
    highlights: [
      'Supported multi-site industrial operations and facility reliability.',
      'Helped supervise AntSentry operational monitoring system.',
      'Improved server load capacity by 210%+.',
      'Supported 99.5% long-term online qualification and operational availability.',
      'Worked across engineering, operations, after-sales, and client-facing teams.',
      'Built a bridge between software systems and real-world facility operations.',
    ],
  },
  {
    title: 'Software Engineer',
    organization: 'BeaconFire Solution',
    location: 'East Windsor, NJ',
    date: 'July 2022 - May 2023',
    summary: 'Built Java/Spring Boot microservice applications and automation coverage for backend services.',
    highlights: [
      'Built Java/Spring Boot microservice applications.',
      'Created REST APIs and database-backed backend services.',
      'Used MySQL, MongoDB, Spring MVC, Spring AOP, and Spring Actuator.',
      'Designed automation testing framework with Selenium, Java, JUnit, and Cucumber.',
      'Worked in an Agile/Scrum software development environment.',
    ],
  },
  {
    title: 'B.S. Mathematics & Computer Science',
    organization: 'Rose-Hulman Institute of Technology',
    date: 'Aug 2018 - May 2022',
    summary: 'Completed a double major with teaching, grading, and programming contest involvement.',
    highlights: [
      'Double major in Mathematics and Computer Science.',
      'Served as CS Teaching Assistant and Mathematics Grader.',
      'Participated in ACM/ICPC and Putnam-related activities.',
    ],
  },
  {
    title: 'AI Evaluation / QA Contract Work',
    organization: 'Outlier / Stellar / DataAnnotation-style evaluation experience',
    date: '2024 - Present',
    summary: 'Reviewed LLM outputs, prompt quality, instruction following, and AI-agent workflow behavior.',
    highlights: [
      'AI training and LLM output evaluation.',
      'Instruction-following review and prompt quality review.',
      'QA testing of AI-agent workflows.',
      'Rubric-based evaluation and defect documentation.',
    ],
  },
];

export const projects: Project[] = [
  {
    id: 'antsentry',
    title: 'AntSentry Industrial Monitoring System',
    category: 'Industrial Software / Monitoring / Reliability',
    tech: ['AWS', 'Golang', 'JavaScript', 'REST APIs', 'Monitoring Dashboards', 'Automation Testing'],
    summary:
      'Supported the development and supervision of an operational monitoring system used in industrial mining and data center environments.',
    impact: [
      'Increased server load capacity by 210%+.',
      'Supported auto-reboot and site-map visibility features.',
      'Improved operational visibility and reliability.',
      'Supported 24/7 workflows and multi-site operations.',
    ],
  },
  {
    id: 'bookshop',
    title: 'BeaconFire Online Book Shop Platform',
    category: 'Backend / Microservices / QA Automation',
    tech: ['Java', 'Spring Boot', 'Netflix Eureka', 'Feign', 'Hystrix', 'MySQL', 'MongoDB', 'Selenium', 'JUnit', 'Cucumber'],
    summary: 'Built and tested microservice-based backend services for an e-commerce platform.',
    impact: [
      'Developed REST APIs and database-backed services.',
      'Implemented ORM and AOP-based logging and exception handling.',
      'Built TDD automation testing framework.',
    ],
  },
  {
    id: 'rose-ride',
    title: 'Rose Ride App',
    category: 'Mobile / Product / UX',
    tech: ['Android Studio', 'Kotlin', 'Java', 'Figma', 'MVC Architecture', 'Authentication'],
    summary: 'Campus ride-hailing concept app for Rose-Hulman students.',
    impact: [
      'Designed prototype in Figma.',
      'Implemented authentication and app flow.',
      'Added fuzzy search and autocomplete features.',
      'Practiced mobile product thinking and user-centered design.',
    ],
  },
  {
    id: 'omp-ocr',
    title: 'OMP-Based Data Training / OCR Optimization',
    category: 'Applied Mathematics / ML / Optimization',
    tech: ['MATLAB', 'Orthogonal Matching Pursuit', 'Sparse Representation', 'OCR Classification'],
    summary: 'Academic research project applying sparse representation and optimization methods to data training and OCR tasks.',
    impact: [
      'Improved dictionary training efficiency by 15.42%.',
      'Reduced iteration and scanning time significantly.',
      'Documented methodology in thesis-style project report.',
    ],
  },
  {
    id: 'ai-evaluation',
    title: 'AI/LLM Evaluation & QA Work',
    category: 'AI Evaluation / Model Behavior / QA',
    tech: ['Python', 'Structured Rubrics', 'Prompt Review', 'Reasoning Evaluation', 'Test-Case Design'],
    summary:
      'Contract and project-based AI evaluation work reviewing LLM outputs, coding-agent behavior, reasoning quality, and instruction following.',
    impact: [
      'Evaluated factual consistency, reasoning quality, and response safety.',
      'Designed or reviewed rubrics and test cases.',
      'Documented defects and model failure modes.',
    ],
  },
];

export const skills: SkillGroup[] = [
  {
    title: 'Software Engineering',
    skills: ['Java', 'Python', 'C#', 'Golang', 'Kotlin', 'TypeScript', 'JavaScript', 'REST APIs', 'OOP', 'Data Structures', 'Algorithms'],
  },
  {
    title: 'Backend & Cloud',
    skills: ['Spring Boot', 'Microservices', 'MySQL', 'MongoDB', 'PostgreSQL', 'AWS', 'Google Cloud', 'Docker', 'Kubernetes'],
  },
  {
    title: 'QA / SDET / Automation',
    skills: ['Selenium', 'JUnit', 'Cucumber', 'TDD', 'Test Plans', 'Automation Frameworks', 'Regression Testing', 'Defect Documentation'],
  },
  {
    title: 'AI / LLM Evaluation',
    skills: ['LLM Response Evaluation', 'Prompt Review', 'Instruction-Following Analysis', 'Rubric-Based Scoring', 'Hallucination Detection', 'AI-Agent QA'],
  },
  {
    title: 'Data / Analytics',
    skills: ['SQL', 'Python Data Workflows', 'MATLAB', 'R', 'Data Visualization', 'Operational Reporting', 'KPI Tracking'],
  },
  {
    title: 'Product / UX / Operations',
    skills: ['Figma', 'Dashboard Workflows', 'Cross-Functional Coordination', 'Technical Training', 'Operations Systems', 'Process Optimization'],
  },
];

export const resumeLinks: ResumeLink[] = [
  { label: 'Master Resume', href: profile.resumePath, primary: true },
  { label: 'Software Engineer Resume', comingSoon: true },
  { label: 'AI / LLM Evaluator Resume', comingSoon: true },
  { label: 'SDET / QA Automation Resume', comingSoon: true },
  { label: 'Data / GenAI Resume', comingSoon: true },
];
