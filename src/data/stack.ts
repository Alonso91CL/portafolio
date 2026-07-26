export interface StackCategory {
  name: string;
  icon: string;
  items: string[];
}

export const stackCategories: StackCategory[] = [
  {
    name: 'Backend',
    icon: 'database',
    items: ['Node.js', 'Laravel', 'C#', 'JavaScript', 'PHP'],
  },
  {
    name: 'Frontend',
    icon: 'web',
    items: ['Angular', 'React', 'HTML5', 'CSS3', 'Tailwind'],
  },
  {
    name: 'Cloud & Infra',
    icon: 'cloud',
    items: ['AWS (EC2, S3)', 'Lambda', 'RDS', 'Linux', 'Docker'],
  },
  {
    name: 'Metodologías',
    icon: 'terminal',
    items: ['Scrum', 'REST API', 'SQL', 'NoSQL', 'JWT'],
  },
];
