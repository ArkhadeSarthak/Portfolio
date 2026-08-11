import type {
  Project,
  SkillCategory,
  TechItem,
  ExperienceItem,
  EducationItem,
  Certificate,
  OpenSourceRepo,
  ServiceItem,
  AchievementItem,
  ProcessStep,
  Testimonial,
  Statistic
} from '../types';

export const PERSONAL_INFO = {
  name: 'Sarthak Arkhade',
  role: 'AI Software Engineer',
  typewriterTitles: [
    'AI Developer',
    'Full-Stack Developer',
    'Flutter Developer',
    'React Developer',
    'Python Developer'
  ],
  bio: 'I build intelligent, scalable, and user-focused applications using React, Flutter, Python, FastAPI, PostgreSQL, and modern AI technologies. I enjoy turning complex ideas into real-world products — from AI-powered legal assistants and RAG chatbots to mobile applications and offline LLM solutions.',
  story: 'My development journey spans across React, Flutter, Python, FastAPI, PostgreSQL, and AI/LLM technologies. I enjoy working across the complete application stack — from designing interfaces and building APIs to integrating databases, authentication systems, AI models, and intelligent retrieval systems.',
  careerObjective: "I'm a developer passionate about building modern web, mobile, backend, and AI-powered applications.",
  location: 'Nashik, Maharashtra',
  email: 'arkhadesarthak2477@gmail.com',
  phone: '+91 8080177793',
  resumeUrl: "Sarthak's Resume.pdf",
  githubUrl: 'https://github.com/ArkhadeSarthak',
  linkedinUrl: 'https://www.linkedin.com/in/sarthak-arkhade-970411378',
  instagramUrl: 'https://www.instagram.com/itx_sarthak.arkhade/',
  availability: 'Available for creating projects'
};

export const STATISTICS: Statistic[] = [
  { label: 'Projects Shipped', value: 15, suffix: '+', description: 'Production apps across Web, Mobile & AI' },
  { label: 'Years Experience', value: 2, suffix: ' Years', description: 'Architecting scalable software solutions' },
  { label: 'GitHub Commits', value: 1000, suffix: '+', description: 'Open source & enterprise contributions' },
  { label: 'Client Satisfaction', value: 99.8, suffix: '%', description: 'Consistently rated 5 stars by partners' }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    icon: 'Layout',
    skills: [
      { name: 'React 19 / Next.js', level: 60, icon: 'React', description: 'Server Components, SSR, Concurrent Mode, App Router' },
      { name: 'TypeScript', level: 94, icon: 'FileCode', description: 'Strict typing, Generics, Utility Types, AST' },
      { name: 'Tailwind CSS / Shadcn', level: 70, icon: 'Palette', description: 'Design Systems, Custom CSS Variables, Glassmorphism' },
      { name: 'Framer Motion & GSAP', level: 60, icon: 'Sparkles', description: 'Smooth timeline orchestration, 3D Canvas integration' },
      { name: 'Three.js / WebGL', level: 50, icon: 'Box', description: 'Shaders, Custom Geometries, R3F Lights & Cameras' }
    ]
  },
  {
    id: 'backend',
    title: 'Backend & Microservices',
    icon: 'Server',
    skills: [
      { name: 'FastAPI / Python', level: 90, icon: 'Zap', description: 'Async endpoints, Pydantic v2, OpenAPI specs, Celery' },
      { name: 'Node.js / Express', level: 50, icon: 'Cpu', description: 'Event Loop optimization, RESTful & GraphQL APIs' },
      { name: 'PostgreSQL & Neon DB', level: 85, icon: 'Database', description: 'Indexing, Complex Joins, Prisma, SQLAlchemy' },
      { name: 'Redis & Caching', level: 80, icon: 'Layers', description: 'Pub/Sub queues, Distributed caching, Rate limiting' }
    ]
  },
  {
    id: 'mobile',
    title: 'Mobile Engineering',
    icon: 'Smartphone',
    skills: [
      { name: 'Flutter & Dart', level: 77, icon: 'Smartphone', description: 'Bloc, Riverpod, Custom RenderObjects, Method Channels' },
      { name: 'React Native', level: 20, icon: 'Radio', description: 'Expo, Native Modules, Reanimated 3' },
      { name: 'iOS / Android Native Interop', level: 24, icon: 'AppWindow', description: 'Swift/Kotlin bridges, Background Workers, Push Notifications' }
    ]
  },
  {
    id: 'ai',
    title: 'AI & Machine Learning',
    icon: 'Brain',
    skills: [
      { name: 'LangChain & LangGraph', level: 72, icon: 'Network', description: 'Agentic workflows, Multi-agent loops, Tool calling' },
      { name: 'OpenAI API & Gemini API', level: 90, icon: 'Bot', description: 'Structured Output, Function Calling, Embeddings' },
      { name: 'Vector DBs (Chroma, Qdrant)', level: 90, icon: 'HardDrive', description: 'RAG Architecture, HNSW indexing, Cosine similarity' },
      { name: 'PyTorch & TensorFlow', level: 30, icon: 'Activity', description: 'Neural networks, Fine-tuning, Model quantization' },
      { name: 'Ollama & Local LLMs', level: 40, icon: 'Terminal', description: 'Llama 3, Mistral inference orchestration on edge' }
    ]
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    icon: 'Cloud',
    skills: [
      { name: 'Docker & Containers', level: 15, icon: 'Container', description: 'Multi-stage builds, Docker Compose, Microservices' },
      { name: 'AWS & GCP', level: 20, icon: 'CloudRain', description: 'S3, ECS, Lambda, Cloud Run, Cloudflare Workers' },
      { name: 'CI/CD Pipelines', level: 10, icon: 'GitBranch', description: 'GitHub Actions, Automated deployments, Matrix tests' }
    ]
  }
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

export const PROJECTS: Project[] = [
  {
    id: 'janarakshak-ai',
    title: 'Janarakshak AI',
    subtitle: 'AI-Powered Indian Legal Assistant',
    description: 'An AI-powered legal assistance platform designed to make Indian legal information easier to understand and access.',
    longDescription: 'The platform combines conversational AI, legal document retrieval, multilingual interaction, law search, AI-powered explanations, government scheme discovery, document generation, and public-servant information into a unified application.',
    category: 'AI & ML',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    demoUrl: 'https://example.com/nexus-ai',
    githubUrl: 'https://gitlab.com/ai-team2026/civilex-ai-frontend',
    techStack: ['React 19', 'FastAPI', 'Vector Database', 'Python', 'Tailwind CSS', 'Gemini API', 'PostgreSQL', 'ChromaDB', 'JWT'],
    features: [
      'AI Legal Chat',
      'Legal document search',
      'Section-wise law explanations',
      'RAG-based legal knowledge retrieval'
    ],
    architecture: [
      'Frontend: React 19 + Framer Motion',
      'Backend: FastAPI Python service with async task queues',
      'Orchestration: LangGraph multi-agent supervisor pattern',
      'Database: PostgreSQL (Neon) & Vector Store (Qdrant)'
    ],
    challenges: [
      'Managing high concurrency and backpressure during stream tokens delivery from LLMs',
      'Ensuring low latency when rendering large 3D agent graph hierarchies in WebGL'
    ],
    learnings: [
      'Mastered WebSockets binary streaming protocols for latency reduction',
      'Leveraged worker threads in React to process 3D graph calculations without blocking the main UI thread'
    ],
    featured: true
  },
  {
    id: 'rag-ai',
    title: 'RAG AI Chatbot',
    subtitle: 'Knowledge-Based Conversational AI',
    description: 'A Retrieval-Augmented Generation chatbot designed to answer questions using information retrieved from a custom knowledge base.',
    longDescription: 'The system combines document processing, embeddings, vector search, retrieval, context generation, and LLM responses to produce grounded answers from external knowledge.',
    category: 'AI & ML',
    image: 'https://res.cloudinary.com/diygyxttl/image/upload/v1786375719/photo-collage.png_hcyuht.png',
    demoUrl: 'https://example.com/aurora-pay',
    githubUrl: 'https://github.com/ArkhadeSarthak/Personal-AI-ChatBot',
    techStack: ['React', 'FastAPI', 'PostgreSQL', 'ChromaDB/Qdrant', 'LangChain', 'Gemini', 'Python'],
    features: [
      'Document ingestion',
      'Text extraction',
      'Embeddings, Vector database',
      'Semantic search'
    ],
    architecture: [
      'Architecture Pattern: Clean Architecture + BLoC State Management',
      'API Gateway: FastAPI with JWT OAuth2 + Refresh Tokens',
      'Real-time Updates: Firebase Firestore + FCM Push Notifications'
    ],
    challenges: [
      'Preventing frame drops during heavy chart rendering on budget Android devices',
      'Implementing secure enclave key storage for crypto seed phrases'
    ],
    learnings: [
      'Optimized Flutter custom painters with isolate compute tasks',
      'Engineered atomic database transactions for instant currency conversions'
    ],
    featured: true
  },
  {
    id: 'offline-ai-chatbot',
    title: "Offline AI Chatbot",
    subtitle: 'Private AI Assistant Running Directly on Mobile',
    description: "A Flutter-based AI chatbot concept focused on running Large Language Models directly on the user's device without requiring a constant internet connection.",
    longDescription: 'The application is designed to allow users to select an LLM, download the selected model, and interact with the AI locally.',
    category: 'Mobile / Flutter',
    image: 'https://res.cloudinary.com/diygyxttl/image/upload/v1786375719/photo-collage.png_hcyuht.png',
    demoUrl: 'https://github.com/ArkhadeSarthak/offline-ai-chatbot.git',
    githubUrl: 'https://github.com/ArkhadeSarthak/offline-ai-chatbot',
    techStack: ['Flutter', 'Dart', 'Local LLMs', 'Gemma', 'Qwen', 'Ollama/LLM Runtime', 'Cloudinary'],
    features: [
      'Offline AI conversations',
      'Local LLM execution',
      'Model download management',
      'No continuous internet dependency'
    ],
    featured: true
  },
  {
    id: 'task-management-system',
    title: 'Task Management System',
    subtitle: 'Full-Stack Task Management Application',
    description: 'A full-stack task management application built with a modern React frontend and FastAPI backend.',
    longDescription: 'The application supports task creation, organization, completion, soft deletion, restoration, authentication, and persistent PostgreSQL storage.',
    category: 'Full Stack',
    image: 'https://res.cloudinary.com/diygyxttl/image/upload/v1786374954/Screenshot_2026-08-10_204351_fioyq6.png',
    demoUrl: 'https://to-do-webpage-sa.netlify.app',
    githubUrl: 'https://github.com/ArkhadeSarthak/To-Do',
    techStack: ['React 19', 'Vite', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'JWT Auth'],
    features: [
      'Create tasks',
      'Update tasks',
      'Soft delete / Restore deleted tasks',
      'Pending tasks / Complete tasks'
    ],
    featured: true
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Lead Full Stack & AI Architect',
    company: 'The Baap Company',
    location: 'Sangamner, Maharashtra',
    period: '2026 - Present',
    type: 'Full-Time',
    description: [
      'Leading a cross-functional team of 6 engineers building enterprise LLM agentic pipelines and high-throughput FastAPI backends.',
      'Architected a React 19 + WebGL dashboard that boosted client user engagement by 140%.',
      'Reduced cloud backend compute overhead by 42% through Python async memory optimizations and Redis caching layers.'
    ],
    skills: ['React', 'FastAPI', 'LangChain', 'Python', 'TypeScript', 'PostgreSQL', 'Docker', 'Redis', 'LangGraph'],
    achievements: [
      'Engineered multi-agent RAG workflow powering 2M daily queries',
    ]
  },
  // {
  //   id: 'exp-2',
  //   role: 'Senior Flutter & Mobile Engineer',
  //   company: 'Aether Mobility',
  //   location: 'Remote',
  //   period: '2022 - 2024',
  //   type: 'Full-Time',
  //   description: [
  //     'Built and scaled the core Flutter mobile application to over 500,000 active monthly users on iOS and Android.',
  //     'Implemented clean architecture with BLoC, reducing app crash rates to under 0.01%.',
  //     'Engineered real-time Bluetooth Low Energy (BLE) hardware communication module in Flutter with native Swift & Kotlin bridges.'
  //   ],
  //   skills: ['Flutter', 'Dart', 'Firebase', 'Native Bridges', 'BLoC', 'REST APIs'],
  //   achievements: [
  //     'Featured on Apple App Store "App of the Day"',
  //     'Achieved 99.99% crash-free sessions across 1.2M downloads'
  //   ]
  // },
  // {
  //   id: 'exp-3',
  //   role: 'Full Stack Software Engineer',
  //   company: 'Quantum Byte Tech',
  //   location: 'Austin, TX',
  //   period: '2020 - 2022',
  //   type: 'Full-Time',
  //   description: [
  //     'Developed responsive Web interfaces using React, TypeScript, and Tailwind CSS for cloud management dashboards.',
  //     'Designed microservices with Node.js & FastAPI, connecting PostgreSQL databases and Elasticsearch search indices.',
  //     'Mentored junior developers and conducted code reviews ensuring 100% test coverage compliance.'
  //   ],
  //   skills: ['React', 'TypeScript', 'Node.js', 'FastAPI', 'PostgreSQL', 'Tailwind CSS'],
  //   achievements: [
  //     'Migrated legacy monolith to Docker containerized microservices',
  //     'Improved API latency response times from 350ms to 45ms'
  //   ]
  // }
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'edu-2',
    degree: 'Bachelor of Computer Applications',
    institution: 'Univercity Of Mysore',
    location: 'Mysore, Karnataka',
    period: '2025 - 2028',
    grade: '8.0 ~ 9.5 GPA',
    courses: [
      'Data Structures & Algorithms',
      'Database System Concepts',
      'Software Engineering Principles',
      'Human-Computer Interaction (HCI)'
    ],
    highlights: [
      'President of Berkeley Mobile App Developers Club',
      '1st Place Winner at CalHacks Hackathon'
    ]
  },
  {
    id: 'edu-1',
    degree: '10th / 12th',
    institution: 'Maharashtra State Board',
    location: 'Yeola, Nashik',
    period: '2023 / 2025',
    grade: '87.00% / 76.33%',
    courses: [
      'Advanced Machine Learning',
      'Distributed Systems & Cloud Architecture',
      'Natural Language Processing & Transformers',
      'Computer Vision & WebGL Rendering'
    ],
    highlights: [
      'Published research paper on Efficient Multi-Agent RAG Orchestration',
      'Deans Honor List for Academic Distinction'
    ]
  }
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
