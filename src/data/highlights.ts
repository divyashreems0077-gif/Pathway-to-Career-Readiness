export interface HighlightItem {
  id: string;
  metric: string;
  label: string;
  detail: string;
}

export const HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'btech-aiml',
    metric: 'B.Tech AI & ML',
    label: 'REVA University · 3rd Semester',
    detail: 'Undergraduate Computer Science student specializing in Artificial Intelligence & Machine Learning (Expected 2029).',
  },
  {
    id: 'puc-score',
    metric: '90%',
    label: 'Pre-University (PUC)',
    detail: 'Achieved 90% at Brindavan PU Independent College (2023–2025).',
  },
  {
    id: 'tenth-score',
    metric: '88.8%',
    label: '10th Standard',
    detail: 'Graduated from Bharathi Public School in 2023 with 88.8%.',
  },
  {
    id: 'core-programming',
    metric: 'C & Python',
    label: 'Programming Foundations',
    detail: 'Grounded in procedural and Python programming, data structures, and relational database concepts (SQL & DBMS).',
  },
  {
    id: 'web-projects',
    metric: 'Web Apps',
    label: 'Practical Development',
    detail: 'Built and published practical interfaces including Campus Lost & Found and Responsive Booking on GitHub.',
  },
  {
    id: 'continuous-learning',
    metric: 'Continuous',
    label: 'Technical Growth',
    detail: 'Completed Python and DSA coursework alongside ongoing exploration in React.js and AI/ML.',
  },
];
