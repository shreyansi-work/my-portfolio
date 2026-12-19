// Self-assessed working proficiency, not certifications or measured test scores.
// Percentages are deliberately conservative and reflect hands-on project use.
// Edit levels here — every skill section reads from this file.
export type Skill = { name: string; level: number };

export type SkillGroup = {
  key: string;
  title: string;
  short: string;
  blurb: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    key: 'frontend',
    title: 'Frontend',
    short: 'Interfaces',
    blurb: 'Product interfaces that stay fast and usable as features grow.',
    skills: [
      { name: 'React.js', level: 95 },
      { name: 'React Native', level: 88 },
      { name: 'Next.js', level: 80 },
      { name: 'Redux Toolkit', level: 90 },
      { name: 'RTK Query', level: 90 },
      { name: 'Material UI', level: 88 },
      { name: 'Bootstrap', level: 84 },
    ],
  },
  {
    key: 'backend',
    title: 'Backend',
    short: 'Services',
    blurb: 'APIs, real-time channels and business logic built to hold up in production.',
    skills: [
      { name: 'Node.js', level: 92 },
      { name: 'Express.js', level: 92 },
      { name: 'NestJS', level: 86 },
      { name: 'Python', level: 84 },
      { name: 'FastAPI', level: 86 },
      { name: 'REST APIs', level: 94 },
      { name: 'Socket.IO', level: 90 },
      { name: 'WebSockets', level: 86 },
    ],
  },
  {
    key: 'languages',
    title: 'Languages',
    short: 'Languages',
    blurb: 'The languages I reach for across frontend, backend and AI services.',
    skills: [
      { name: 'TypeScript', level: 92 },
      { name: 'JavaScript', level: 95 },
      { name: 'Python', level: 84 },
      { name: 'HTML5', level: 95 },
      { name: 'CSS3', level: 92 },
    ],
  },
  {
    key: 'ai',
    title: 'AI & LLM',
    short: 'AI systems',
    blurb: 'Retrieval, embeddings and agent workflows built for grounded answers.',
    skills: [
      { name: 'RAG', level: 88 },
      { name: 'Embeddings', level: 86 },
      { name: 'Vector Search', level: 86 },
      { name: 'pgvector', level: 82 },
      { name: 'OpenAI API', level: 88 },
      { name: 'Anthropic Claude API', level: 90 },
      { name: 'Google Gemini API', level: 82 },
      { name: 'Ollama', level: 76 },
      { name: 'Agentic AI', level: 84 },
      { name: 'Custom Python Agents', level: 82 },
      { name: 'MCP', level: 84 },
    ],
  },
  {
    key: 'data',
    title: 'Databases & Cloud',
    short: 'Data',
    blurb: 'Relational and document stores, caching, typed data access and object storage.',
    skills: [
      { name: 'PostgreSQL', level: 88 },
      { name: 'MongoDB', level: 90 },
      { name: 'SQLite', level: 78 },
      { name: 'Redis', level: 80 },
      { name: 'Prisma', level: 86 },
      { name: 'AWS S3', level: 82 },
    ],
  },
  {
    key: 'devops',
    title: 'Testing & DevOps',
    short: 'Delivery',
    blurb: 'Checks and pipelines that make shipping less dramatic.',
    skills: [
      { name: 'Jest', level: 82 },
      { name: 'Playwright', level: 78 },
      { name: 'Docker', level: 78 },
      { name: 'GitHub Actions', level: 80 },
      { name: 'CI/CD', level: 80 },
    ],
  },
  {
    key: 'tools',
    title: 'Tools',
    short: 'Craft',
    blurb: 'The day-to-day workspace, including an AI-assisted development loop.',
    skills: [
      { name: 'Git', level: 94 },
      { name: 'GitHub', level: 92 },
      { name: 'Jira', level: 88 },
      { name: 'Claude Code CLI', level: 90 },
      { name: 'Antigravity', level: 82 },
    ],
  },
];

// A compact strip used in the hero and the scrolling marquee.
export const coreStack = [
  'React.js',
  'React Native',
  'TypeScript',
  'Node.js',
  'NestJS',
  'Python',
  'FastAPI',
  'PostgreSQL',
  'MongoDB',
  'RAG',
  'Agentic AI',
  'MCP',
];
