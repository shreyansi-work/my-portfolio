export type JobProject = { name: string; slug: string };

export type Job = {
  company: string;
  role: string;
  period: string;
  start: string;
  end: string;
  current?: boolean;
  location?: string;
  summary: string;
  highlights: string[];
  stack: string[];
  projects: JobProject[];
};

export const jobs: Job[] = [
  {
    company: 'WebOsmotic Private Limited',
    role: 'AI Full-Stack Developer',
    period: 'January 2024 – Present',
    start: '2024',
    end: 'Now',
    current: true,
    location: 'Surat, Gujarat',
    summary: 'Owning product features end to end across web, mobile and production AI systems.',
    highlights: [
      'Delivered full-stack features using React.js, React Native, TypeScript, Node.js, Express.js and NestJS.',
      'Developed and maintained 50+ REST APIs.',
      'Developed production RAG chatbot capabilities using Python, FastAPI, OpenAI and Anthropic Claude.',
      'Implemented document processing, embeddings, vector search and source citations.',
      'Worked on custom Python agents and MCP integrations.',
      'Implemented payment, subscription, order, inventory and notification workflows.',
      'Improved frontend performance using code splitting, lazy loading and memoization.',
      'Supported testing, debugging and CI/CD workflows.',
    ],
    stack: ['React.js', 'React Native', 'TypeScript', 'Node.js', 'Express.js', 'NestJS', 'Python', 'FastAPI', 'RAG', 'MCP'],
    projects: [
      { name: 'Narad', slug: 'narad' },
      { name: 'Paid', slug: 'paid' },
      { name: 'Mabel', slug: 'mabel' },
      { name: 'Real-Time Dashboard', slug: 'real-time-dashboard' },
    ],
  },
  {
    company: 'Bigscal Technologies Pvt. Ltd.',
    role: 'Full-Stack Developer',
    period: 'January 2022 – December 2023',
    start: '2022',
    end: '2023',
    current: false,
    location: 'Surat, Gujarat',
    summary: 'Building frontend and desktop experiences for enterprise and workforce products.',
    highlights: [
      'Developed Electron.js desktop application features.',
      'Built reusable React components and interfaces.',
      'Used Redux Toolkit and RTK Query for state management and API data handling.',
      'Integrated REST APIs.',
      'Developed responsive interfaces.',
      'Participated in debugging, optimization and application maintenance.',
    ],
    stack: ['Electron.js', 'React.js', 'TypeScript', 'Redux Toolkit', 'RTK Query', 'Material UI'],
    projects: [
      { name: 'BigDesk', slug: 'bigdesk' },
      { name: 'Sotira', slug: 'sotira' },
      { name: 'GIFT City', slug: 'gift-city' },
      { name: 'StorageDNA', slug: 'storagedna' },
    ],
  },
];
