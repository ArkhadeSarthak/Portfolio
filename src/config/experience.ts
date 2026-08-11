import type { ExperienceItem } from '../types';

export const experienceConfig: ExperienceItem[] = [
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
      'Engineered multi-agent RAG workflow powering 2M daily queries'
    ]
  }
];

export const EXPERIENCES = experienceConfig;
