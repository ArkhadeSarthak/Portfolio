import type { EducationItem } from '../types';

export const educationConfig: EducationItem[] = [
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

export const EDUCATION = educationConfig;
