export interface Skill {
  name: string;
  category: 'Language' | 'Framework' | 'Tool' | 'Cloud' | 'Database';
  level: 'Expert' | 'Proficient' | 'Familiar';
}

export const skills: Skill[] = [
  { name: 'Python', category: 'Language', level: 'Expert' },
  { name: 'TypeScript', category: 'Language', level: 'Proficient' },
  { name: 'JavaScript', category: 'Language', level: 'Proficient' },
  { name: 'Java', category: 'Language', level: 'Proficient' },
  { name: 'SQL', category: 'Language', level: 'Proficient' },
  { name: 'Bash / Shell', category: 'Language', level: 'Proficient' },
  { name: 'C', category: 'Language', level: 'Familiar' },

  { name: 'React', category: 'Framework', level: 'Proficient' },
  { name: 'Next.js', category: 'Framework', level: 'Proficient' },
  { name: 'Backbone.js', category: 'Framework', level: 'Proficient' },
  { name: 'Node.js', category: 'Framework', level: 'Proficient' },
  { name: 'FastAPI', category: 'Framework', level: 'Familiar' },
  { name: 'Tailwind CSS', category: 'Framework', level: 'Proficient' },

  { name: 'Git & GitHub', category: 'Tool', level: 'Expert' },
  { name: 'Linux', category: 'Tool', level: 'Proficient' },
  { name: 'Docker', category: 'Tool', level: 'Familiar' },
  { name: 'GitHub Actions', category: 'Tool', level: 'Proficient' },
  { name: 'VS Code', category: 'Tool', level: 'Expert' },

  { name: 'AWS', category: 'Cloud', level: 'Proficient' },
  { name: 'Azure', category: 'Cloud', level: 'Familiar' },

  { name: 'PostgreSQL', category: 'Database', level: 'Proficient' },
  { name: 'MS SQL Server', category: 'Database', level: 'Proficient' },
  { name: 'MongoDB', category: 'Database', level: 'Familiar' },
];
