export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  category: 'Full Stack' | 'Mobile / Flutter' | 'AI & ML' | 'FastAPI / Cloud';
  image: string;
  demoUrl: string;
  githubUrl: string;
  techStack: string[];
  features: string[];
  architecture?: string[];
  challenges?: string[];
  learnings?: string[];
  featured: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  skills: {
    name: string;
    level: number;
    icon: string;
    description: string;
  }[];
}

export interface TechItem {
  name: string;
  category: string;
  icon: string;
  color: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'Full-Time' | 'Contract' | 'Open Source' | 'Freelance';
  description: string[];
  skills: string[];
  achievements: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  grade: string;
  courses: string[];
  highlights: string[];
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl: string;
  image: string;
  tags: string[];
}

export interface OpenSourceRepo {
  id: string;
  name: string;
  description: string;
  stars: number;
  forks: number;
  language: string;
  url: string;
  tags: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  icon: string;
  deliverables: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  description: string;
  badge: string;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
  details: string[];
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
}

export interface Statistic {
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
  description: string;
}
