export interface Experience {
  title: string;
  company: string;
  period: string;
  location: string;
  type: 'current' | 'past';
  achievements: string[];
  tech: string[];
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  category: 'Enterprise' | 'AI/ML' | 'Government' | 'Mobile' | 'E-Commerce';
  impact: string;
}

export interface SkillCategory {
  name: string;
  items: string[];
}

export interface Stat {
  label: string;
  value: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
  resumePath: string;
}

export interface SiteConfig {
  name: string;
  firstName: string;
  lastName: string;
  title: string;
  description: string;
  availability: string[];
  responseTime: string;
}

export const siteConfig: SiteConfig = {
  name: 'Ali Dakheel',
  firstName: 'Ali',
  lastName: 'Dakheel',
  title: 'Full-Stack & AI Engineer',
  description:
    'Building scalable web applications and AI-powered systems. 2+ years architecting enterprise solutions, leading teams of 5, and shipping 10+ projects with Django, FastAPI, React, and RAG systems.',
  availability: [
    'Full-time opportunities',
    'Freelance projects',
    'Technical consulting',
    'Team collaboration',
  ],
  responseTime: '< 24 hours',
};

export const contact: ContactInfo = {
  email: 'alidakheel122@gmail.com',
  phone: '+973 33063909',
  location: 'Bahrain',
  github: 'https://github.com/ali-dakheel',
  linkedin: 'https://linkedin.com/in/ali-dakheel',
  resumePath: '/ali_dakheel_res.pdf',
};

export const experiences: Experience[] = [
  {
    title: 'Full Stack Developer',
    company: 'Raincode Tech',
    period: 'Dec 2025 — Present',
    location: 'Bahrain',
    type: 'current',
    achievements: [
      'Developing AI-powered video automation systems with Phyron',
      'Building syncers for automated video generation workflows',
      'Implementing scalable backend services focusing on API integration and data synchronization',
    ],
    tech: ['Phyron', 'Python', 'API Integration', 'Video Automation'],
  },
  {
    title: 'Full-Stack & AI Engineer',
    company: 'Nasser Center for Science & Technology',
    period: 'Jul 2024 — Dec 2025',
    location: 'Bahrain',
    type: 'past',
    achievements: [
      'Managed team of 4 developers while owning backend architecture',
      'Led development of enterprise LMS serving K-12 and university platforms',
      'Built RESTful APIs with Django and FastAPI handling 200+ endpoints',
      'Developed React Native mobile app for Bahrain Aquatics with offline-first architecture',
      'Refactored authentication system, consolidating 500+ lines into reusable middleware across 60+ endpoints',
    ],
    tech: ['Django', 'FastAPI', 'React Native', 'PostgreSQL', 'Team Leadership'],
  },
];

export const projects: Project[] = [
  {
    title: 'Smart Learning Hub: Enterprise LMS',
    description:
      'Led full rebuild of a dual-track LMS supporting K-12 and university models with 60+ database tables, 270+ API endpoints, and a team of 5. Features AI-powered content generation (Gemini), book OCR with hierarchical TOC extraction, 4-scope learning paths, spaced repetition flashcards, quiz engine with 4 question types, GeoGebra STEM simulations, and comprehensive analytics. Migrated from FastAPI to Django with Celery async jobs.',
    tech: ['Django', 'Next.js 15', 'PostgreSQL', 'Celery', 'Gemini AI', 'FastAPI', 'Team of 5'],
    category: 'Enterprise',
    impact: '270+ APIs · 60+ Tables · Team of 5',
  },
  {
    title: 'NassHire: AI-Powered ATS',
    description:
      'Final year thesis. ATS automating recruitment with OCR for CV parsing, Ollama Llama 3.2 for candidate ranking, and Microsoft Graph API for interview scheduling.',
    tech: ['React', 'Django', 'OCR', 'Ollama Llama 3.2', 'Microsoft Graph API', 'PostgreSQL'],
    category: 'AI/ML',
    impact: 'Thesis Project · AI-Driven',
  },
  {
    title: 'Audit AI System',
    description:
      'Built AI agents for risk register analysis using RAG over 15 Excel sheets. Migrated vector storage from ChromaDB to OpenSearch for production-grade BM25 + vector hybrid search. Incorporated ML models with extensive data cleaning pipelines.',
    tech: ['Django', 'Next.js', 'RAG', 'OpenSearch', 'ChromaDB', 'ML Pipeline'],
    category: 'AI/ML',
    impact: 'Confidential · RAG System',
  },
  {
    title: 'Parliamentary Hansard System',
    description:
      'Parliamentary record retrieval system with AI chatbot in Arabic for Bahrain Shura Council. Automated Word document styling with Puppeteer and built an inline editor using Editor.js to automate the hansard stages workflow.',
    tech: ['Node.js', 'Express', 'Next.js', 'FastAPI', 'Puppeteer', 'Editor.js', 'NLP Arabic'],
    category: 'Government',
    impact: 'Bahrain Shura Council',
  },
  {
    title: 'NAIRDC Project Tracking Dashboard',
    description:
      'Centralized R&D project tracking and monitoring dashboard for NAIRDC. Features annual plan upload with automatic project/task extraction, real-time KPIs, RAG AI model for natural language querying of project data, role-based access with bilingual support (Arabic/English), and holiday-aware scheduling.',
    tech: ['Django', 'Next.js', 'PostgreSQL', 'RAG', 'OpenSearch', 'Celery'],
    category: 'Government',
    impact: 'NAIRDC · AI-Powered',
  },
  {
    title: 'Bahrain Customs Project Tracker',
    description:
      'Full-stack bilingual (Arabic/English) project management platform for Bahrain Customs, replacing manual Excel-based tracking. Built Excel import pipeline to migrate existing data directly into a structured PostgreSQL database with automatic project and task extraction.',
    tech: ['Django', 'Next.js', 'PostgreSQL', 'Excel Import', 'Arabic RTL'],
    category: 'Government',
    impact: 'Bahrain Customs',
  },
  {
    title: 'Bahrain Aquatics Mobile App',
    description:
      'React Native mobile app with Django REST API backend featuring offline-first architecture, real-time data sync, and integration with Zebra ZC300 card printers for printing custom ID card designs generated from the Django backend.',
    tech: ['React Native', 'Django REST', 'Zebra ZC300', 'Offline-First', 'Real-time Sync'],
    category: 'Mobile',
    impact: 'Production App',
  },
  {
    title: 'Industrial Anode Prediction System',
    description:
      'Full-stack ML system for aluminum manufacturing quality prediction with real-time predictions enabling data-driven decisions.',
    tech: ['Next.js 15', 'Shadcn UI', 'Django', 'PostgreSQL', 'ML Pipeline'],
    category: 'AI/ML',
    impact: 'Confidential · Manufacturing',
  },
  {
    title: 'BakeryCart: E-Commerce Platform',
    description:
      'Production-grade e-commerce platform for a wholesale French bakery in Bahrain. Designed a normalized 30+ table PostgreSQL schema with comprehensive auditing, bilingual content (Arabic/English), multi-variant products with real-time inventory, dynamic pricing, and order workflows. Clean architecture with Service/Repository layers.',
    tech: ['Laravel 12', 'PHP 8.3', 'PostgreSQL 16', 'Next.js 15', 'Redis', 'Docker', 'TypeScript', 'Zustand'],
    category: 'E-Commerce',
    impact: 'Production · 30+ DB Tables',
  },
];

export const skills: SkillCategory[] = [
  { name: 'Languages', items: ['Python', 'JavaScript', 'TypeScript', 'PHP', 'Java', 'C#', 'SQL'] },
  { name: 'Backend', items: ['Django', 'FastAPI', 'Laravel', 'Node.js/Express', 'Spring Boot', 'ASP.NET Core'] },
  { name: 'Frontend', items: ['React', 'Next.js', 'Vue.js', 'Angular', 'React Native'] },
  { name: 'Databases', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'MariaDB', 'Oracle'] },
  { name: 'AI / ML', items: ['RAG Systems', 'AI Agents', 'ML Pipelines', 'OCR', 'Claude API', 'Gemini API', 'Ollama', 'Data Cleaning'] },
  { name: 'DevOps', items: ['Docker', 'AWS', 'CI/CD', 'Nginx'] },
  { name: 'Testing', items: ['Jest', 'Cypress', 'PHPUnit', 'Unit Testing', 'Integration Testing'] },
];

export const stats: Stat[] = [
  { label: 'Years Experience', value: '2+' },
  { label: 'Team Size Led', value: '5' },
  { label: 'Projects Shipped', value: '10+' },
  { label: 'Technologies', value: '35+' },
];

export const navItems = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
] as const;
