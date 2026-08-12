import type { Project } from '../types';

export const projectsConfig: Project[] = [
  {
    id: 'janarakshak-ai',
    title: 'Janarakshak AI',
    subtitle: 'AI-Powered Indian Legal Assistant',
    description: 'An AI-powered legal assistance platform designed to make Indian legal information easier to understand and access.',
    longDescription: 'The platform combines conversational AI, legal document retrieval, multilingual interaction, law search, AI-powered explanations, government scheme discovery, document generation, and public-servant information into a unified application.',
    category: 'AI & ML',
    image: 'https://res.cloudinary.com/diygyxttl/image/upload/v1786450802/Screenshot_2026-08-11_174848_r8lbdu.png',
    demoUrl: 'https://janarakshakaifrontend.vercel.app/',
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
    image: 'https://res.cloudinary.com/diygyxttl/image/upload/v1786462187/Screenshot_2026-08-11_205929_f1x34d.png',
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
    title: 'Offline AI Chatbot',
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

export const PROJECTS = projectsConfig;
