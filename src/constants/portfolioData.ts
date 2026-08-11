import type {
  TechItem,
  Certificate,
  OpenSourceRepo,
  ServiceItem,
  AchievementItem,
  ProcessStep,
  Testimonial,
  Statistic
} from '../types';

import { portfolioConfig as PERSONAL_INFO } from '../config/portfolio';
import { skillsConfig as SKILL_CATEGORIES } from '../config/skills';
import { projectsConfig as PROJECTS } from '../config/projects';
import { experienceConfig as EXPERIENCES } from '../config/experience';
import { educationConfig as EDUCATION } from '../config/education';

export { PERSONAL_INFO, SKILL_CATEGORIES, PROJECTS, EXPERIENCES, EDUCATION };

export const STATISTICS: Statistic[] = [
  { label: 'Projects Shipped', value: 15, suffix: '+', description: 'Production apps across Web, Mobile & AI' },
  { label: 'Years Experience', value: 2, suffix: ' Years', description: 'Architecting scalable software solutions' },
  { label: 'GitHub Commits', value: 1000, suffix: '+', description: 'Open source & enterprise contributions' },
  { label: 'Client Satisfaction', value: 99.8, suffix: '%', description: 'Consistently rated 5 stars by partners' }
];


export const TECH_STACK: TechItem[] = [
  { name: 'React', category: 'Frontend', icon: 'SiReact', color: '#61DAFB' },
  { name: 'Flutter', category: 'Mobile', icon: 'SiFlutter', color: '#02569B' },
  { name: 'FastAPI', category: 'Backend', icon: 'SiFastapi', color: '#009688' },
  { name: 'Python', category: 'Language', icon: 'SiPython', color: '#3776AB' },
  { name: 'JavaScript', category: 'Language', icon: 'SiJavascript', color: '#F7DF1E' },
  { name: 'Dart', category: 'Language', icon: 'SiDart', color: '#F7DF1E' },
  { name: 'HTML', category: 'Language', icon: 'SiHtml5', color: '#F7DF1E' },
  { name: 'CSS', category: 'Language', icon: 'SiCss3', color: '#F7DF1E' },
  { name: 'SQL', category: 'Database', icon: 'SiSql', color: '#F7DF1E' },
  { name: 'TypeScript', category: 'Language', icon: 'SiTypescript', color: '#3178C6' },
  { name: 'PostgreSQL', category: 'Database', icon: 'SiPostgresql', color: '#4169E1' },
  { name: 'Firebase', category: 'Authentication', icon: 'SiFirebase', color: '#FFCA28' },
  { name: 'Git', category: 'Tools', icon: 'SiGit', color: '#F05032' },
  { name: 'GitHub', category: 'Tools', icon: 'SiGithub', color: '#FFFFFF' },
  // { name: 'Docker', category: 'DevOps', icon: 'SiDocker', color: '#2496ED' },
  { name: 'Tailwind', category: 'Styling', icon: 'SiTailwindcss', color: '#06B6D4' },
  { name: 'Bootstrap', category: 'Styling', icon: 'SiBootstrap', color: '#7952B3' },
  // { name: 'TensorFlow', category: 'AI', icon: 'SiTensorflow', color: '#FF6F00' },
  // { name: 'PyTorch', category: 'AI', icon: 'SiPytorch', color: '#EE4C2C' },
  { name: 'LangChain', category: 'AI', icon: 'SiLangchain', color: '#1C3C3C' },
  { name: 'OpenAI', category: 'AI', icon: 'SiOpenai', color: '#10A37F' },
  { name: 'Gemini', category: 'AI', icon: 'SiGooglecloud', color: '#4285F4' },
  { name: 'Ollama', category: 'AI', icon: 'SiCpu', color: '#A0AEC0' },
  { name: 'ChromaDB', category: 'Vector DB', icon: 'SiDatabase', color: '#FF4081' },
  { name: 'Qdrant', category: 'Vector DB', icon: 'SiVector', color: '#DC2626' },
  { name: 'Neon', category: 'Database', icon: 'SiPostgresql', color: '#00E599' },
  { name: 'Cloudinary', category: 'Media', icon: 'SiCloudinary', color: '#3448C5' }
];


export const CERTIFICATES: Certificate[] = [
  {
    id: 'cert-1',
    title: 'Google Cloud Certified Professional Cloud Architect',
    issuer: 'Google Cloud Platform',
    date: 'Jan 2025',
    credentialUrl: 'https://example.com/credential/gcp-architect',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
    tags: ['GCP', 'Cloud Architecture', 'DevOps', 'Kubernetes']
  },
  {
    id: 'cert-2',
    title: 'Deep Learning Specialization & Generative AI',
    issuer: 'DeepLearning.AI / Coursera',
    date: 'Nov 2024',
    credentialUrl: 'https://example.com/credential/dl-specialization',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80',
    tags: ['PyTorch', 'Generative AI', 'Transformers', 'LLMs']
  },
  {
    id: 'cert-3',
    title: 'AWS Certified Solutions Architect – Professional',
    issuer: 'Amazon Web Services',
    date: 'Aug 2024',
    credentialUrl: 'https://example.com/credential/aws-pro',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80',
    tags: ['AWS', 'Microservices', 'Serverless', 'Security']
  },
  {
    id: 'cert-4',
    title: 'Meta Certified Senior Mobile App Developer',
    issuer: 'Meta Engineers Guild',
    date: 'Mar 2024',
    credentialUrl: 'https://example.com/credential/meta-mobile',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
    tags: ['Flutter', 'React Native', 'Mobile Architecture']
  }
];

export const OPEN_SOURCE_REPOS: OpenSourceRepo[] = [
  {
    id: 'repo-1',
    name: 'Personal-AI-ChatBot',
    description: 'Retrieval-Augmented Generation (RAG)-based AI chatbot platform enabling users to upload, query, and manage knowledge bases with vector search.',
    stars: 14,
    forks: 5,
    language: 'TypeScript',
    url: 'https://github.com/ArkhadeSarthak/Personal-AI-ChatBot',
    tags: ['RAG', 'AI ChatBot', 'TypeScript', 'Vector Search']
  },
  {
    id: 'repo-2',
    name: 'Assistant',
    description: 'An intelligent AI Assistant engineered for executing multi-step tasks, system automation, and natural language command parsing.',
    stars: 12,
    forks: 3,
    language: 'Python',
    url: 'https://github.com/ArkhadeSarthak/Assistant',
    tags: ['Python', 'AI Agent', 'FastAPI', 'Automation']
  },
  {
    id: 'repo-3',
    name: 'offline-ai-chatbot',
    description: 'High-performance cross-platform Flutter application for running on-device offline LLM inference without internet dependency.',
    stars: 9,
    forks: 2,
    language: 'Dart',
    url: 'https://github.com/ArkhadeSarthak/offline-ai-chatbot',
    tags: ['Flutter', 'Dart', 'Offline LLM', 'On-Device AI']
  },
  {
    id: 'repo-4',
    name: 'AI-ChatBot',
    description: 'Full-stack AI Conversational Interface integrating Google Gemini API keys with FastAPI backend and responsive web frontend.',
    stars: 8,
    forks: 2,
    language: 'Python',
    url: 'https://github.com/ArkhadeSarthak/AI-ChatBot',
    tags: ['Gemini API', 'FastAPI', 'Python', 'Web']
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'service-1',
    title: 'Flutter Cross-Platform Development',
    tagline: 'High-Performance iOS & Android Mobile Apps',
    description: 'Custom mobile application engineering with pixel-perfect designs, butter-smooth 60fps animations, native hardware integrations, and robust offline sync.',
    icon: 'Smartphone',
    deliverables: ['iOS & Android Apps', 'State Management (BLoC/Riverpod)', 'Biometric & Native SDKs', 'App Store / Play Store Deployment']
  },
  {
    id: 'service-2',
    title: 'AI & Agentic Systems Engineering',
    tagline: 'Custom LLM Solutions, RAG & Autonomous Workflows',
    description: 'Designing end-to-end intelligent AI workflows, multi-agent supervisors using LangGraph, structured API integration, vector databases, and fine-tuned embeddings.',
    icon: 'Brain',
    deliverables: ['LangGraph Agent Systems', 'Vector Search RAG Pipelines', 'OpenAI / Gemini / Ollama Setup', 'Private Data Fine-tuning']
  },
  {
    id: 'service-3',
    title: 'Modern Web Application Engineering',
    tagline: 'Awwwards-Level Responsive React & Next.js Platforms',
    description: 'Building modern, high-speed, SEO-optimized web applications utilizing React 19, TypeScript, Tailwind CSS, Framer Motion, and WebGL elements.',
    icon: 'Layout',
    deliverables: ['React 19 & Next.js Platforms', 'Glassmorphism UI Systems', '3D WebGL / Canvas Animations', 'Full Lighthouse 100 Performance']
  },
  {
    id: 'service-4',
    title: 'FastAPI Backend & Cloud Architecture',
    tagline: 'Scalable Microservices, APIs & Async Pipelines',
    description: 'Architecting rock-solid backend microservices with FastAPI, Python, PostgreSQL, Docker containers, Celery task workers, and cloud auto-scaling.',
    icon: 'Server',
    deliverables: ['FastAPI Async Microservices', 'PostgreSQL & Redis Setup', 'Docker & Kubernetes Specs', 'CI/CD Automated Deployment']
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'achieve-1',
    title: 'Grand Winner - Global AI Hackathon 2025',
    organization: 'OpenAI & Developer Community',
    date: 'Feb 2025',
    description: 'Awarded 1st place out of 1,200 international teams for building an autonomous voice-guided software code review agent.',
    badge: 'Trophy'
  },
  {
    id: 'achieve-2',
    title: 'Awwwards Site of the Day (Honorable Mention)',
    organization: 'Awwwards Digital Board',
    date: 'Nov 2024',
    description: 'Recognized for visual innovation, WebGL motion choreography, and fluid interactive glassmorphism UI design.',
    badge: 'Award'
  },
  {
    id: 'achieve-3',
    title: 'Top 1% GitHub Global Open Source Contributor',
    organization: 'GitHub Tech Insights',
    date: '2024',
    description: 'Recognized for impactful contributions to major open-source repositories in AI pipelines and cross-platform mobile tools.',
    badge: 'Star'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Discovery & Vision',
    description: 'Deep diving into core objectives, user personas, system metrics, design direction, and architectural goals.',
    details: ['Requirements gathering', 'User journey mapping', 'Technical stack selection', 'Timeline & roadmap planning'],
    icon: 'Search'
  },
  {
    stepNumber: '02',
    title: 'Architecture & UX Design',
    description: 'Crafting wireframes, interactive glassmorphic design prototypes, database schemas, and API contracts.',
    details: ['High-fidelity interactive mockups', 'System architecture diagrams', 'Database schema design', 'Design token setup'],
    icon: 'Layers'
  },
  {
    stepNumber: '03',
    title: 'Agile Engineering & AI Integration',
    description: 'Building clean, modular, production-ready code with continuous testing, animation polish, and performance profiling.',
    details: ['Clean code architecture', 'Framer Motion & GSAP choreography', 'Async FastAPI & AI integration', 'Automated test suite'],
    icon: 'Code'
  },
  {
    stepNumber: '04',
    title: 'Deployment & Scaling',
    description: 'Deploying with zero downtime, configuring edge caching, container orchestration, SEO optimizations, and post-launch monitoring.',
    details: ['Docker container deployment', 'Lighthouse 100 SEO & Speed tuning', 'Monitoring & logs setup', 'Continuous maintenance'],
    icon: 'Rocket'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Elena Rostova',
    role: 'VP of Product',
    company: 'Nexus Scale Labs',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    content: 'Alexandre is an absolute visionary. He transformed our complex multi-agent AI concept into a breathtaking, butter-smooth web platform in record time. His attention to design detail and technical mastery is rare.',
    rating: 5
  },
  {
    id: 'test-2',
    name: 'Marcus Vance',
    role: 'CTO & Co-Founder',
    company: 'Aether Mobility',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    content: 'Working with Alexandre on our Flutter cross-platform mobile application was a game changer. The app boasts 99.99% crash-free sessions and standard-setting UI performance that our users rave about.',
    rating: 5
  },
  {
    id: 'test-3',
    name: 'Sophia Chen',
    role: 'Lead AI Engineer',
    company: 'Hyperion Systems',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    content: 'Alexandre seamlessly combined FastAPI backend architecture with 3D WebGL visuals. The result was an Awwwards-worthy experience that directly drove a 140% boost in conversion.',
    rating: 5
  }
];
