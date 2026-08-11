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
      'Database Management Systems',
      'Web Development',
      'Object-Oriented Programming'
    ],
    highlights: [
      'Developed academic projects using modern programming technologies',
      'Participated in coding competitions and technical events'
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
      'Mathematics',
      'Computer Science',
      'Physics',
      'Chemistry'
    ],
    highlights: [
      'Strong academic performance in science and mathematics',
      'Built a strong foundation for higher studies in computer applications'
    ]
  }
];

export const EDUCATION = educationConfig;
