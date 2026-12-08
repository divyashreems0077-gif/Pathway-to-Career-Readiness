export type SkillCategoryIcon = 'code' | 'globe' | 'database' | 'wrench';

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: SkillCategoryIcon;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages & problem solving',
    icon: 'code',
    items: ['C', 'Python'],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    subtitle: 'Frontend interfaces & styling',
    icon: 'globe',
    items: ['HTML', 'CSS', 'JavaScript', 'React.js'],
  },
  {
    id: 'database-concepts',
    title: 'Database & Concepts',
    subtitle: 'Structured data modeling',
    icon: 'database',
    items: ['SQL', 'Database Management Systems (DBMS)'],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Version control, IDE & deployment',
    icon: 'wrench',
    items: ['Git', 'GitHub', 'VS Code', 'Vercel'],
  },
];
