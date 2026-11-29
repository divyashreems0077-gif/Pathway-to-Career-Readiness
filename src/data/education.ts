export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  specialization?: string;
  period: string;
  statusOrScoreLabel: string;
  statusOrScoreValue: string;
  details: string;
  isCurrent?: boolean;
}

export const EDUCATION: EducationEntry[] = [
  {
    id: 'reva-university',
    institution: 'REVA University',
    degree: 'B.Tech, Computer Science',
    specialization: 'Artificial Intelligence and Machine Learning (AI & ML)',
    period: 'Currently Studying · Expected Graduation 2029',
    statusOrScoreLabel: 'Current Stage',
    statusOrScoreValue: '3rd Semester',
    details:
      'Pursuing undergraduate coursework in computer science fundamentals, programming, database management systems, and artificial intelligence & machine learning.',
    isCurrent: true,
  },
  {
    id: 'brindavan-pu',
    institution: 'Brindavan PU Independent College',
    degree: 'Pre-University Course (PUC)',
    period: '2023 – 2025',
    statusOrScoreLabel: 'Final Score',
    statusOrScoreValue: '90%',
    details:
      'Completed higher secondary pre-university education with strong academic performance across core science and mathematics subjects.',
  },
  {
    id: 'bharathi-public-school',
    institution: 'Bharathi Public School',
    degree: '10th Standard',
    period: 'Passed 2023',
    statusOrScoreLabel: 'Final Score',
    statusOrScoreValue: '88.8%',
    details:
      'Completed secondary school education with consistent academic standing and foundational analytical skills.',
  },
];
