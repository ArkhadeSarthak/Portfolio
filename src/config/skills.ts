import type { SkillCategory } from '../types';

export const skillsConfig: SkillCategory[] = [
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

export const SKILL_CATEGORIES = skillsConfig;
