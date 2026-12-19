export type ProjectGroup = 'professional' | 'personal' | 'ai';
export type ProjectKind = 'ai-platform' | 'saas' | 'mobile' | 'desktop' | 'enterprise' | 'ai-experiment' | 'ai-integration';
export type CoverKey =
  | 'narad'
  | 'paid'
  | 'mabel'
  | 'realtime'
  | 'bigdesk'
  | 'sotira'
  | 'giftcity'
  | 'storagedna'
  | 'finlens'
  | 'deepresearch'
  | 'food'
  | 'mcp';

export type ProjectLink = { label: string; href: string; type: 'github' | 'live' };

export type DiagramStage = { title: string; items: string[]; note?: string };

export type Project = {
  slug: string;
  name: string;
  subtitle: string;
  group: ProjectGroup;
  kind: ProjectKind;
  accent: 'flare' | 'beam' | 'mint' | 'gold' | 'violet';
  cover: CoverKey;
  category: string;
  company?: string;
  role: string;
  period?: string;
  tagline: string;
  summary: string;
  overview: string[];
  problem: string[];
  features: string[];
  contributions: string[];
  approach?: string[];
  architecture?: { intro: string; stages: DiagramStage[]; caveat?: string };
  tech: string[];
  techGroups: { label: string; items: string[] }[];
  notes?: string[];
  links?: ProjectLink[];
  related: string[];
};

export const projects: Project[] = [
  /* ------------------------------------------------------------------ */
  /* Professional — WebOsmotic                                          */
  /* ------------------------------------------------------------------ */
  {
    slug: 'narad',
    name: 'Narad',
    subtitle: 'AI-Powered Third-Party Risk Management Platform',
    group: 'professional',
    kind: 'ai-platform',
    accent: 'flare',
    cover: 'narad',
    category: 'Risk & compliance',
    company: 'WebOsmotic',
    role: 'AI Full-Stack Developer',
    period: '2024 – Present',
    tagline: 'Grounded answers for third-party risk, with sources attached.',
    summary:
      'A third-party risk management platform for vendor security and compliance assessments, document-based question answering and checker-maker approval workflows.',
    overview: [
      'Narad is a third-party risk management platform used to assess vendor security and compliance posture. It centralizes assessments, supporting documentation and controlled approval workflows so that risk decisions can be reviewed rather than made in isolation.',
      'My main contribution was the production RAG assistant: a Python and FastAPI service that reads policy and vendor documents, retrieves the relevant passages and answers questions with citations. I also worked across the React frontend, Node.js services, checker-maker workflows and third-party storage integrations.',
    ],
    problem: [
      'Risk and compliance teams work through large volumes of policy, security and vendor documentation. Finding the exact clause that answers a reviewer’s question is slow, and an answer without a source is difficult to defend in an audit.',
      'The platform needed document-based question answering that stays grounded in the uploaded material, shows where an answer came from, and fits inside an approval workflow rather than sitting beside it as a standalone demo.',
    ],
    features: [
      'Document-based question answering across policy and vendor documents',
      'Source citations attached to generated answers',
      'PDF and DOCX ingestion with document chunking',
      'Similarity search over embedded document chunks',
      'Checker-maker approval workflows',
      'Third-party risk and vendor assessment management',
      'Google Drive, OneDrive and Confluence integrations',
      'Custom Python agents and MCP server integration',
    ],
    contributions: [
      'Developed a production RAG chatbot using Python and FastAPI.',
      'Implemented PDF and DOCX parsing and document chunking.',
      'Integrated OpenAI embeddings and pgvector vector storage.',
      'Implemented similarity search and source citations.',
      'Supported document-based question answering across 150+ documents.',
      'Integrated OpenAI and Anthropic Claude APIs into production chatbot workflows.',
      'Used Ollama for local model testing.',
      'Integrated Google Gemini API for project requirements.',
      'Developed custom Python agents and MCP server integration.',
      'Implemented checker-maker workflows.',
      'Integrated Google Drive, OneDrive and Confluence.',
    ],
    approach: [
      'Documents are parsed, split into overlapping chunks and embedded. The embeddings are stored in PostgreSQL through pgvector so retrieval stays close to the rest of the application data.',
      'A question is embedded and matched against the stored chunks. The retrieved passages are passed to the language model as grounding context, and the response carries citations back to the source documents.',
      'The assistant is one capability inside the platform, not a separate product: answers sit alongside assessments and flow into the same review and approval process.',
    ],
    architecture: {
      intro:
        'A conceptual view of the retrieval pipeline behind the assistant. This is an illustration of the architecture, not a product screenshot.',
      stages: [
        { title: 'Ingestion', items: ['PDF & DOCX parsing', 'Layout-aware extraction', 'Document chunking'] },
        { title: 'Indexing', items: ['OpenAI embeddings', 'pgvector storage', 'Document metadata'] },
        { title: 'Retrieval', items: ['Similarity search', 'Relevant passages', 'Source references'] },
        { title: 'Generation', items: ['OpenAI API', 'Anthropic Claude', 'Grounded prompt'] },
        { title: 'Response', items: ['Answer', 'Inline citations', 'Reviewer context'] },
        { title: 'Tooling', items: ['Custom Python agents', 'MCP integration', 'Ollama local testing'] },
      ],
      caveat: 'Architecture illustration only. The production codebase, documents and data are private.',
    },
    tech: [
      'Python',
      'FastAPI',
      'OpenAI API',
      'Anthropic Claude',
      'Google Gemini API',
      'Ollama',
      'PostgreSQL',
      'pgvector',
      'React.js',
      'Node.js',
      'TypeScript',
      'MongoDB',
      'MCP',
    ],
    techGroups: [
      { label: 'AI & retrieval', items: ['Python', 'FastAPI', 'OpenAI API', 'Anthropic Claude', 'Google Gemini API', 'Ollama', 'pgvector', 'MCP'] },
      { label: 'Application', items: ['React.js', 'Node.js', 'TypeScript', 'MongoDB'] },
      { label: 'Data & integrations', items: ['PostgreSQL', 'Google Drive', 'OneDrive', 'Confluence'] },
    ],
    notes: [
      'Built as part of the product team at WebOsmotic. Employer code, customer names and product data are private and are not reproduced here.',
      'All visuals on this page are original illustrations, not application screenshots.',
    ],
    related: ['paid', 'real-time-dashboard', 'claude-mcp-integration'],
  },
  {
    slug: 'paid',
    name: 'Paid',
    subtitle: 'Website Management, Payments and POS SaaS Platform',
    group: 'professional',
    kind: 'saas',
    accent: 'gold',
    cover: 'paid',
    category: 'SaaS platform',
    company: 'WebOsmotic',
    role: 'Full-Stack Developer',
    period: '2024 – Present',
    tagline: 'Payments, subscriptions, inventory and POS in one operating surface.',
    summary:
      'A SaaS platform for website management, payments, subscriptions, inventory, POS and analytics, with real-time updates and reusable management interfaces.',
    overview: [
      'Paid is a SaaS product that brings website management, payments, subscriptions, inventory, point-of-sale operations and analytics into one platform. The work spans both the React frontend and the Node.js services behind it.',
      'I built management workflows end to end: the interface, the state layer, the API integration and the real-time updates that keep operational data consistent across screens.',
    ],
    problem: [
      'Small businesses often run their website, payments, stock and in-person sales in separate tools. That separation creates duplicate data entry and makes it hard to see what is actually happening across the business.',
      'The platform needed one consistent operational view, with payment and inventory state that stays accurate as orders, subscriptions and POS activity happen in real time.',
    ],
    features: [
      'Website management workflows',
      'Payment and subscription handling',
      'Inventory management',
      'Point-of-sale operations',
      'Analytics and management dashboards',
      'Real-time operational updates',
      'Reusable React component system',
    ],
    contributions: [
      'Developed end-to-end website management workflows.',
      'Implemented payment and subscription features.',
      'Worked on inventory and POS workflows.',
      'Developed reusable React components and management interfaces.',
      'Implemented Redux Toolkit and RTK Query state management.',
      'Worked on analytics and dashboard interfaces.',
      'Improved application performance using lazy loading, memoization and code optimization.',
      'Used Web Workers and Socket.IO for application functionality and real-time updates.',
    ],
    approach: [
      'The frontend is organized around reusable management components and a typed RTK Query data layer. Server state is cached and invalidated explicitly, which keeps payment, subscription and inventory screens consistent without duplicating fetch logic.',
      'Socket.IO channels carry real-time updates so operational views reflect changes without a manual refresh. Heavier client-side work is moved into Web Workers to keep interactions responsive.',
    ],
    architecture: {
      intro: 'A simplified view of how the client, API and real-time layer fit together.',
      stages: [
        { title: 'Client', items: ['React.js', 'TypeScript', 'Redux Toolkit', 'RTK Query'] },
        { title: 'Services', items: ['Node.js', 'Express.js', 'REST APIs'] },
        { title: 'Operations', items: ['Payments', 'Subscriptions', 'Inventory', 'POS'] },
        { title: 'Live layer', items: ['Socket.IO', 'Real-time updates', 'Web Workers'] },
      ],
      caveat: 'Illustrative architecture. Product code and data are private.',
    },
    tech: ['React.js', 'TypeScript', 'Redux Toolkit', 'RTK Query', 'Node.js', 'Express.js', 'Socket.IO'],
    techGroups: [
      { label: 'Frontend', items: ['React.js', 'TypeScript', 'Redux Toolkit', 'RTK Query'] },
      { label: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs'] },
      { label: 'Real-time & performance', items: ['Socket.IO', 'Web Workers', 'Lazy loading', 'Memoization'] },
    ],
    notes: [
      'Built as part of the product team at WebOsmotic. The product codebase, customer data and business metrics are private.',
      'Illustrations on this page are original, not product screenshots.',
    ],
    related: ['narad', 'mabel', 'real-time-dashboard'],
  },
  {
    slug: 'mabel',
    name: 'Mabel',
    subtitle: 'Food Ordering and Collection Application',
    group: 'professional',
    kind: 'mobile',
    accent: 'violet',
    cover: 'mabel',
    category: 'Mobile application',
    company: 'WebOsmotic',
    role: 'Full-Stack Developer',
    period: '2024 – Present',
    tagline: 'Order ahead, pay securely, collect without the queue.',
    summary:
      'A React Native food ordering and collection application with authentication, cart and checkout, Stripe payments, real-time chat, notifications and inventory synchronization.',
    overview: [
      'Mabel is a mobile food ordering and collection application. Customers browse the menu, build a cart, pay and collect their order, while the business keeps inventory and order state in sync.',
      'I worked across the React Native application and the NestJS backend, covering authentication, ordering, payments and real-time communication.',
    ],
    problem: [
      'Ordering food for collection usually means a phone call, a queue or a third-party marketplace that takes a cut and hides the customer relationship.',
      'The product needed a direct mobile ordering flow with secure payment, accurate order state and a way for staff and customers to communicate without leaving the app.',
    ],
    features: [
      'Authentication and OTP verification',
      'Password recovery',
      'User profiles',
      'Cart and checkout',
      'Order management',
      'Stripe payment workflows',
      'Real-time chat and notifications',
      'Inventory synchronization',
      'Deep linking',
    ],
    contributions: [
      'Developed React Native mobile application features.',
      'Implemented authentication, OTP verification and password recovery.',
      'Worked on user profiles, cart, checkout and order management.',
      'Developed backend APIs and business logic using NestJS.',
      'Integrated Stripe payment workflows.',
      'Implemented real-time chat and notifications.',
      'Worked on inventory synchronization and deep linking.',
    ],
    approach: [
      'The React Native client talks to a NestJS API backed by PostgreSQL. Stripe handles payment collection, and order state is updated through the same backend so the app and operations view agree on what has been paid and prepared.',
      'Socket.IO carries chat and notification events. Deep links route customers back into the right order or screen from messages and notifications.',
    ],
    architecture: {
      intro: 'A conceptual view of the mobile client, backend services and integrations.',
      stages: [
        { title: 'Mobile app', items: ['React Native', 'Auth & OTP', 'Cart & checkout', 'Deep linking'] },
        { title: 'Backend', items: ['NestJS', 'REST APIs', 'Order logic'] },
        { title: 'Integrations', items: ['Stripe payments', 'Inventory sync', 'Socket.IO'] },
        { title: 'Data', items: ['PostgreSQL', 'Order records', 'User profiles'] },
      ],
      caveat: 'Illustrative architecture. The product codebase and customer data are private.',
    },
    tech: ['React Native', 'NestJS', 'PostgreSQL', 'Stripe', 'Socket.IO', 'Deep Linking'],
    techGroups: [
      { label: 'Mobile', items: ['React Native', 'Deep Linking'] },
      { label: 'Backend', items: ['NestJS', 'REST APIs'] },
      { label: 'Payments & real-time', items: ['Stripe', 'Socket.IO'] },
      { label: 'Data', items: ['PostgreSQL'] },
    ],
    notes: [
      'Built as part of the product team at WebOsmotic. Store listings, customer data and product metrics are not reproduced here.',
      'Illustrations on this page are original, not application screenshots.',
    ],
    related: ['paid', 'food-analyzer', 'real-time-dashboard'],
  },
  {
    slug: 'real-time-dashboard',
    name: 'Real-Time Dashboard',
    subtitle: 'Live Event Monitoring Platform',
    group: 'professional',
    kind: 'saas',
    accent: 'beam',
    cover: 'realtime',
    category: 'Real-time platform',
    company: 'WebOsmotic',
    role: 'Full-Stack Developer',
    period: '2024 – Present',
    tagline: 'Live audience signals, rendered the moment they happen.',
    summary:
      'A real-time dashboard for monitoring live event activity and audience interactions, with live polling, audience reactions, display walls and WebSocket updates.',
    overview: [
      'The Real-Time Dashboard monitors live event activity and audience interactions. It combines live polling, audience reactions and display-wall views with responsive dashboards for the people running the event.',
      'I worked on both the live frontend experience and the backend services that push events to connected clients.',
    ],
    problem: [
      'Live events generate a constant stream of audience activity. A dashboard that refreshes on a timer shows stale information and undermines the sense of a shared, live moment.',
      'The platform needed low-latency updates across multiple views, including large display walls, without asking presenters or operators to reload anything.',
    ],
    features: [
      'Live polling',
      'Audience reactions',
      'Real-time updates over WebSockets',
      'Display wall views',
      'Responsive dashboards',
      'AI prompt service integration',
    ],
    contributions: [
      'Developed live polling and audience reaction features.',
      'Implemented real-time updates using WebSockets and Socket.IO.',
      'Developed backend APIs and application services.',
      'Worked on display wall functionality and responsive dashboards.',
      'Integrated AI prompt services into application workflows.',
    ],
    approach: [
      'Socket.IO and WebSocket channels push activity to every connected view. Redis and MongoDB support the event data behind the dashboards, while Express services handle the API surface.',
      'Display-wall layouts are treated as a first-class view: large type, high contrast and minimal chrome so the screen reads from a distance.',
    ],
    architecture: {
      intro: 'A conceptual view of the live event data path.',
      stages: [
        { title: 'Audience', items: ['Live polls', 'Reactions', 'Event interactions'] },
        { title: 'Services', items: ['Node.js', 'Express.js', 'REST APIs'] },
        { title: 'Live transport', items: ['WebSockets', 'Socket.IO', 'Redis'] },
        { title: 'Views', items: ['Operator dashboard', 'Display wall', 'Responsive layouts'] },
      ],
      caveat: 'Illustrative architecture. Event data and product code are private.',
    },
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Redis', 'WebSockets', 'Socket.IO'],
    techGroups: [
      { label: 'Frontend', items: ['React.js', 'Responsive dashboards', 'Display wall'] },
      { label: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs'] },
      { label: 'Real-time', items: ['WebSockets', 'Socket.IO'] },
      { label: 'Data', items: ['MongoDB', 'Redis'] },
    ],
    notes: [
      'Built as part of the product team at WebOsmotic. Event data, client names and product code are private.',
      'Illustrations on this page are original, not product screenshots.',
    ],
    related: ['paid', 'narad', 'bigdesk'],
  },

  /* ------------------------------------------------------------------ */
  /* Professional — Bigscal                                             */
  /* ------------------------------------------------------------------ */
  {
    slug: 'bigdesk',
    name: 'BigDesk',
    subtitle: 'Employee Activity Tracking Desktop Application',
    group: 'professional',
    kind: 'desktop',
    accent: 'beam',
    cover: 'bigdesk',
    category: 'Desktop application',
    company: 'Bigscal Technologies',
    role: 'Full-Stack Developer',
    period: '2022 – 2023',
    tagline: 'A desktop view of how work time is actually spent.',
    summary:
      'A cross-platform desktop application for employee activity and work-time tracking, including dual-monitor screenshot capture and real-time activity updates.',
    overview: [
      'BigDesk is a cross-platform desktop application for employee activity and work-time tracking. It captures activity across monitors and gives teams a live view of working time.',
      'I developed desktop features with Electron.js and React.js and connected them to the backend services that store and stream activity data.',
    ],
    problem: [
      'Work-time tracking is only useful if it is accurate across real working setups. Employees often use more than one monitor, and activity data needs to reach managers without manual collection.',
      'The application needed to run as a desktop client, capture both screens consistently and keep the live activity view current.',
    ],
    features: [
      'Cross-platform desktop application',
      'Dual-monitor screenshot capture',
      'Employee activity tracking',
      'Work-time monitoring',
      'Real-time activity updates',
      'Reusable React management interfaces',
    ],
    contributions: [
      'Developed desktop application features using Electron.js and React.js.',
      'Implemented dual-monitor screenshot capture functionality.',
      'Worked on employee activity tracking and work-time monitoring.',
      'Integrated real-time employee activity updates using Socket.IO.',
      'Integrated frontend components with backend APIs.',
      'Managed application state using Redux Toolkit.',
    ],
    approach: [
      'Electron provides the desktop shell, while React renders the interface inside it. Activity and screenshot data move through Express APIs into MongoDB.',
      'Socket.IO pushes live activity updates to the client, and Redux Toolkit keeps the desktop state predictable as events arrive.',
    ],
    architecture: {
      intro: 'A conceptual view of the desktop client and its supporting services.',
      stages: [
        { title: 'Desktop', items: ['Electron.js', 'React.js', 'Dual-monitor capture'] },
        { title: 'State', items: ['Redux Toolkit', 'Activity views'] },
        { title: 'Services', items: ['Node.js', 'Express.js', 'REST APIs'] },
        { title: 'Live & storage', items: ['Socket.IO', 'MongoDB'] },
      ],
      caveat: 'Illustrative architecture. The product codebase and employee data are private.',
    },
    tech: ['Electron.js', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'Redux Toolkit'],
    techGroups: [
      { label: 'Desktop', items: ['Electron.js', 'React.js'] },
      { label: 'State', items: ['Redux Toolkit'] },
      { label: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs'] },
      { label: 'Real-time & data', items: ['Socket.IO', 'MongoDB'] },
    ],
    notes: [
      'Built as part of the product team at Bigscal Technologies. Employee data and product code are private.',
      'Illustrations on this page are original, not application screenshots.',
    ],
    related: ['storagedna', 'real-time-dashboard', 'sotira'],
  },
  {
    slug: 'sotira',
    name: 'Sotira',
    subtitle: 'All-in-One Financial Management Platform',
    group: 'professional',
    kind: 'enterprise',
    accent: 'gold',
    cover: 'sotira',
    category: 'Financial platform',
    company: 'Bigscal Technologies',
    role: 'Frontend Developer',
    period: '2022 – 2023',
    tagline: 'One financial workspace for sellers and resellers.',
    summary:
      'A financial management platform for sellers and resellers, centralizing business operations and financial workflows in a single application.',
    overview: [
      'Sotira is a financial management platform designed for sellers and resellers. It brings business operations and financial workflows into one centralized application.',
      'I worked on the React.js and TypeScript frontend, building reusable interfaces for seller and reseller workflows.',
    ],
    problem: [
      'Sellers and resellers often manage financial activity across spreadsheets and disconnected tools, which makes day-to-day operations harder to follow.',
      'The product needed a centralized, consistent interface for those workflows without exposing users to unnecessary complexity.',
    ],
    features: [
      'Seller and reseller workflows',
      'Centralized financial management interface',
      'Reusable UI components',
      'Responsive application layout',
    ],
    contributions: [
      'Developed frontend application features using React.js and TypeScript.',
      'Built reusable UI components and interfaces for seller and reseller workflows.',
      'Contributed to the centralized financial management experience.',
      'Worked on user-facing application functionality and business workflows.',
    ],
    approach: [
      'The frontend is split into typed React.js components that represent seller and reseller workflows as reusable pieces. Shared interface patterns keep the centralised financial view consistent from one workflow to the next.',
      'TypeScript types sit at the component and API boundaries so the financial data each screen consumes stays explicit as the product grows.',
    ],
    architecture: {
      intro: 'A conceptual view of how the interface is layered over seller and reseller workflows.',
      stages: [
        { title: 'Interface', items: ['React.js', 'TypeScript'] },
        { title: 'Components', items: ['Reusable UI', 'Shared patterns'] },
        { title: 'Workflows', items: ['Seller operations', 'Reseller operations'] },
        { title: 'Outcome', items: ['One financial workspace', 'Responsive layout'] },
      ],
      caveat: 'Illustrative architecture. Product code and customer data are private.',
    },
    tech: ['React.js', 'TypeScript'],
    techGroups: [{ label: 'Frontend', items: ['React.js', 'TypeScript', 'Reusable components'] }],
    notes: [
      'Built as part of the product team at Bigscal Technologies. Product code, customer data and business metrics are private.',
      'Illustrations on this page are original, not product screenshots.',
    ],
    related: ['gift-city', 'storagedna', 'bigdesk'],
  },
  {
    slug: 'gift-city',
    name: 'GIFT City',
    subtitle: 'Unified Billing and Consumer Management Platform',
    group: 'professional',
    kind: 'enterprise',
    accent: 'gold',
    cover: 'giftcity',
    category: 'Utility billing',
    company: 'Bigscal Technologies',
    role: 'Frontend Developer',
    period: '2022 – 2023',
    tagline: 'Many utility services, one consumer and billing view.',
    summary:
      'A centralized billing and consumer management platform integrating multiple utility services, including power, district cooling, water, sewerage and waste management.',
    overview: [
      'GIFT City is a centralized billing and consumer management platform that brings multiple utility services into one interface. The services covered include power, district cooling, water, sewerage and waste management.',
      'I developed frontend interfaces for billing and consumer management workflows and built reusable components that work consistently across service categories.',
    ],
    problem: [
      'When each utility service has its own interface and records, consumers and operators have to reconcile information across systems.',
      'The platform needed a single, coherent way to view consumers and billing across several service categories without making each category feel like a different product.',
    ],
    features: [
      'Consumer management workflows',
      'Billing interfaces',
      'Multiple utility service categories',
      'Reusable React components',
      'Centralized consumer view',
    ],
    contributions: [
      'Developed frontend interfaces for billing and consumer management workflows.',
      'Built reusable React components.',
      'Implemented user interfaces for multiple utility service categories.',
      'Contributed to centralized consumer and billing management functionality.',
    ],
    approach: [
      'Each utility service category — power, district cooling, water, sewerage and waste management — is presented through shared React component patterns instead of separate one-off screens.',
      'That keeps the consumer and billing experience consistent across categories while letting the interface adapt to the data each service provides.',
    ],
    architecture: {
      intro: 'A conceptual view of the shared frontend across several utility service categories.',
      stages: [
        { title: 'Service categories', items: ['Power', 'District cooling', 'Water', 'Sewerage', 'Waste management'] },
        { title: 'Shared components', items: ['Reusable React components', 'Consistent interface patterns'] },
        { title: 'Workflows', items: ['Consumer management', 'Billing interfaces'] },
        { title: 'Outcome', items: ['Centralized consumer view', 'Responsive layout'] },
      ],
      caveat: 'Illustrative architecture. Consumer data and product code are private.',
    },
    tech: ['React.js'],
    techGroups: [{ label: 'Frontend', items: ['React.js', 'Reusable components', 'Responsive interfaces'] }],
    notes: [
      'Built as part of the product team at Bigscal Technologies. Consumer data and product code are private.',
      'Illustrations on this page are original, not product screenshots.',
    ],
    related: ['sotira', 'storagedna', 'bigdesk'],
  },
  {
    slug: 'storagedna',
    name: 'StorageDNA',
    subtitle: 'Enterprise Storage Management Platform',
    group: 'professional',
    kind: 'enterprise',
    accent: 'beam',
    cover: 'storagedna',
    category: 'Enterprise storage',
    company: 'Bigscal Technologies',
    role: 'Frontend Developer',
    period: '2022 – 2023',
    tagline: 'Large record collections, made navigable.',
    summary:
      'A secure enterprise storage platform that helps organizations store and manage large volumes of digital records.',
    overview: [
      'StorageDNA is an enterprise storage platform for organizations that need to store and manage large volumes of digital records securely.',
      'I developed frontend features with React.js and TypeScript, building reusable components for storage-management workflows.',
    ],
    problem: [
      'Enterprise record collections grow large and are difficult to navigate. Users need clear interfaces for finding, organizing and managing records without fighting the tool.',
      'The platform needed a maintainable frontend that could handle dense information while staying responsive.',
    ],
    features: [
      'Storage management workflows',
      'Record management interfaces',
      'Reusable component system',
      'Responsive frontend',
    ],
    contributions: [
      'Developed frontend application features using React.js and TypeScript.',
      'Built reusable components and interfaces for storage management workflows.',
      'Implemented user-facing interfaces for managing organizational records.',
      'Contributed to responsive and maintainable frontend functionality.',
    ],
    approach: [
      'The frontend is organised around reusable React.js and TypeScript components for record and storage-management workflows. Dense organisational data is presented through consistent, responsive interfaces rather than custom screens for every view.',
      'TypeScript types keep record structures explicit at the component boundary, which supports maintaining the interface as the storage-management feature set evolves.',
    ],
    architecture: {
      intro: 'A conceptual view of how the interface layers handle large record collections.',
      stages: [
        { title: 'Records', items: ['Organizational records', 'Large digital volumes'] },
        { title: 'Components', items: ['React.js', 'TypeScript', 'Reusable UI'] },
        { title: 'Workflows', items: ['Storage management', 'Record management'] },
        { title: 'Outcome', items: ['Secure storage platform', 'Responsive interface'] },
      ],
      caveat: 'Illustrative architecture. Organisational records and product code are private.',
    },
    tech: ['React.js', 'TypeScript'],
    techGroups: [{ label: 'Frontend', items: ['React.js', 'TypeScript', 'Reusable components'] }],
    notes: [
      'Built as part of the product team at Bigscal Technologies. Organizational records and product code are private.',
      'Illustrations on this page are original, not product screenshots.',
    ],
    related: ['sotira', 'gift-city', 'bigdesk'],
  },

  /* ------------------------------------------------------------------ */
  /* Personal GitHub projects                                           */
  /* ------------------------------------------------------------------ */
  {
    slug: 'finlens-rag-ai',
    name: 'FinLens RAG AI',
    subtitle: 'Agentic RAG Research Analyst for Indian Listed Companies',
    group: 'personal',
    kind: 'ai-platform',
    accent: 'mint',
    cover: 'finlens',
    category: 'Personal project · Agentic RAG',
    role: 'Personal project',
    tagline: 'Ask a financial question. Get an answer with evidence, or an honest abstention.',
    summary:
      'An agentic RAG research analyst that answers questions about Indian listed companies using annual reports, quarterly results and earnings-call transcripts.',
    overview: [
      'FinLens is a personal project: an agentic RAG research analyst for Indian listed companies. It works over annual reports, quarterly results and earnings-call transcripts.',
      'The system combines document ingestion, hybrid retrieval and a small set of agent tools so that answers are grounded in retrieved evidence and structured financial data. When the evidence is not there, it says so.',
      'Default execution is deterministic and offline. Ollama and Groq are optional model providers, and the sample financial data is synthetic.',
    ],
    problem: [
      'Financial research questions often need two kinds of evidence at once: narrative passages from filings and precise numbers from structured financial data. A plain vector search over PDFs handles the first poorly and the second not at all.',
      'It is also easy for an AI system to produce a confident answer with no support. The project treats abstention and page-level citations as first-class outcomes rather than edge cases.',
    ],
    features: [
      'Layout-aware PDF parsing with financial table extraction',
      'Multiple chunking strategies with document metadata',
      'Hybrid retrieval: dense search, BM25 and Reciprocal Rank Fusion',
      'Reranking, MMR and metadata filtering',
      'Agentic query routing with SQL, calculator, graph and retrieval tools',
      'Financial numeric calculations over structured SQL data',
      'Page-level citations and evidence-grounded responses',
      'Explicit abstention when evidence is missing',
      'Anonymous isolated document-upload workspaces',
      'Streaming responses, query tracing and caching',
      'Golden and held-out evaluation sets',
      'Ablation studies and bootstrap confidence intervals',
    ],
    contributions: [
      'Developed a document ingestion pipeline with layout-aware PDF parsing and financial table extraction.',
      'Implemented multiple chunking strategies and document metadata.',
      'Built hybrid retrieval using dense search, BM25 and Reciprocal Rank Fusion.',
      'Implemented reranking, MMR and metadata filtering.',
      'Developed agentic workflows with query routing, SQL, calculator, graph and retrieval tools.',
      'Implemented financial numeric calculations using structured SQL data.',
      'Built page-level citations and evidence-grounded responses.',
      'Added explicit abstention when evidence is missing.',
      'Implemented anonymous isolated document-upload workspaces.',
      'Added streaming responses, query tracing and caching.',
      'Built a golden evaluation set and a separate held-out evaluation set.',
      'Implemented ablation studies and bootstrap confidence intervals.',
    ],
    approach: [
      'Ingestion is layout-aware: PDFs are parsed with attention to financial tables and split with multiple chunking strategies, each chunk carrying document metadata. Retrieval then combines dense search and BM25 through Reciprocal Rank Fusion, followed by reranking, MMR and metadata filters.',
      'Above retrieval sits an agent layer that routes each query and chooses between SQL, calculator, graph and retrieval tools. Numeric financial questions are answered from structured SQL data, while narrative questions are grounded in retrieved passages with page-level citations.',
      'Answers are evaluated against a golden set and a separate held-out set, with ablation studies and bootstrap confidence intervals. Default execution is deterministic and offline; Ollama and Groq are optional providers, and sample data is synthetic.',
    ],
    architecture: {
      intro:
        'The research path from document ingestion to a grounded answer. Retrieval and agent tools are deliberately separable so each can be evaluated.',
      stages: [
        { title: 'Ingestion', items: ['Layout-aware PDF parsing', 'Financial tables', 'Chunking + metadata'] },
        { title: 'Retrieval', items: ['Dense search', 'BM25', 'Reciprocal Rank Fusion'] },
        { title: 'Refinement', items: ['Reranking', 'MMR', 'Metadata filters'] },
        { title: 'Agent tools', items: ['Query routing', 'SQL', 'Calculator', 'Graph'] },
        { title: 'Answer', items: ['Evidence-grounded text', 'Page citations', 'Abstain when missing'] },
        { title: 'Evaluation', items: ['Golden set', 'Held-out set', 'Ablations + bootstrap CI'] },
      ],
      caveat: 'Architecture illustration. Sample companies and figures in the project are synthetic.',
    },
    tech: [
      'Python',
      'FastAPI',
      'SQLite',
      'FTS5',
      'NumPy',
      'Ollama',
      'Groq API',
      'Docker',
      'RAG',
      'Agentic AI',
      'BM25',
      'RRF',
      'SQL',
      'SSE',
      'GitHub Actions',
    ],
    techGroups: [
      { label: 'Backend & AI', items: ['Python', 'FastAPI', 'RAG', 'Agentic AI', 'Ollama', 'Groq API'] },
      { label: 'Retrieval', items: ['Dense search', 'BM25', 'RRF', 'Reranking', 'MMR'] },
      { label: 'Data', items: ['SQLite', 'FTS5', 'SQL', 'NumPy'] },
      { label: 'Delivery', items: ['Docker', 'GitHub Actions', 'SSE'] },
    ],
    links: [
      { label: 'GitHub repository', href: 'https://github.com/shreyansi-work/finlens-rag-ai', type: 'github' },
      { label: 'Live demo', href: 'https://finlens-rag-ai.onrender.com/', type: 'live' },
    ],
    notes: [
      'Sample financial companies and figures are synthetic.',
      'Default execution is deterministic and offline; Ollama and Groq are optional.',
      'Benchmark results are not real-company filing performance claims.',
      'The Anthropic Claude API is not integrated in this project.',
      'The live demo is hosted on Render and may take time to wake.',
    ],
    related: ['deepresearch-ai', 'claude-mcp-integration', 'narad'],
  },
  {
    slug: 'deepresearch-ai',
    name: 'DeepResearch AI',
    subtitle: 'Multi-Stage AI Research and Report Generation Platform',
    group: 'personal',
    kind: 'ai-platform',
    accent: 'mint',
    cover: 'deepresearch',
    category: 'Personal project · Research orchestration',
    role: 'Personal project',
    tagline: 'A controlled research pipeline with traceable sources, not a chat wrapper.',
    summary:
      'An AI research platform where users enter a topic and the system searches the web, retrieves and analyzes sources, compares evidence and generates structured research reports with traceable citations.',
    overview: [
      'DeepResearch AI is a personal project that turns a topic into a structured research report. It searches the web, retrieves and analyzes sources, compares evidence and writes a report with traceable citations.',
      'The system is split into independently deployable pieces: a React frontend, an Express and TypeScript backend that orchestrates research, and a separate MCP server that exposes the research tools.',
      'The work emphasizes architecture, source traceability and controlled orchestration rather than an open-ended agent loop.',
    ],
    problem: [
      'General-purpose AI chat can summarize the web, but it rarely shows where each claim came from or how one source was weighed against another.',
      'A useful research tool needs a repeatable pipeline, stable source identifiers, progress the user can follow and the ability to stop and resume without losing work.',
    ],
    features: [
      'Fixed research pipeline built with LangGraph',
      'Web search, page fetching, source comparison and report generation tools',
      'MCP server exposing four research tools',
      'MCP client over Streamable HTTP with bearer-token authentication',
      'Server-Sent Events for live research progress',
      'Stop-and-resume research workflows',
      'Persisted research progress and results',
      'JWT authentication with ownership-checked history',
      'Stable source identifiers for traceability',
      'SSRF protection, rate limiting, security headers and secret scanning',
    ],
    contributions: [
      'Designed a monorepo with independently deployable frontend, backend and MCP server.',
      'Implemented a fixed research pipeline using LangGraph.',
      'Developed an MCP server exposing four research tools.',
      'Implemented web search, page fetching, source comparison and report generation tools.',
      'Developed an MCP client using Streamable HTTP and bearer-token authentication.',
      'Integrated Tavily and Groq.',
      'Implemented Server-Sent Events for live research progress.',
      'Built stop-and-resume research workflows.',
      'Persisted research progress and results in PostgreSQL.',
      'Implemented JWT authentication and ownership-checked research history.',
      'Added source traceability with stable source identifiers.',
      'Implemented SSRF protection, rate limiting, security headers and secret scanning.',
      'Prepared deployment configurations for Render, Vercel and Neon.',
    ],
    approach: [
      'The project is organised as a monorepo with independently deployable pieces: a React and Vite frontend, an Express and TypeScript backend that orchestrates research, and a separate MCP server that exposes the research tools. A fixed LangGraph pipeline coordinates the research stages instead of an open-ended agent loop.',
      'The backend acts as an MCP client over Streamable HTTP with bearer-token authentication. Research progress streams to the client over Server-Sent Events, and progress plus results are persisted in PostgreSQL through Prisma so a run can be stopped and resumed.',
      'Ownership-checked history is protected by JWT authentication, and the backend includes SSRF protection, rate limiting, security headers and secret scanning. Deployment configuration for Render, Vercel and Neon is prepared, but the project is not yet deployed.',
    ],
    architecture: {
      intro:
        'The deployment shape: a Vercel frontend, a Render orchestrator, an independently hosted MCP server, and a Neon PostgreSQL database.',
      stages: [
        { title: 'Frontend', items: ['React', 'Vite', 'TypeScript', 'Vercel'] },
        { title: 'Orchestrator', items: ['Express', 'LangGraph', 'SSE', 'JWT', 'Render'] },
        { title: 'MCP client', items: ['Streamable HTTP', 'Bearer token'] },
        { title: 'MCP server', items: ['4 research tools', 'Search', 'Fetch', 'Compare', 'Report'] },
        { title: 'External services', items: ['Tavily search', 'Groq models'] },
        { title: 'Data', items: ['PostgreSQL', 'Prisma', 'Neon'] },
      ],
      caveat: 'Architecture illustration. Deployment configuration is prepared; the project is not yet deployed.',
    },
    tech: [
      'React',
      'Vite',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'LangGraph',
      'MCP',
      'Groq',
      'Tavily',
      'PostgreSQL',
      'Prisma',
      'JWT',
      'SSE',
      'Zod',
    ],
    techGroups: [
      { label: 'Frontend', items: ['React', 'Vite', 'TypeScript', 'Tailwind CSS'] },
      { label: 'Backend', items: ['Node.js', 'Express.js', 'LangGraph', 'Zod', 'JWT', 'SSE'] },
      { label: 'AI & retrieval', items: ['MCP', 'Groq', 'Tavily'] },
      { label: 'Data & delivery', items: ['PostgreSQL', 'Prisma', 'Neon', 'Render', 'Vercel'] },
    ],
    links: [{ label: 'GitHub repository', href: 'https://github.com/shreyansi-work/deepresearch-ai', type: 'github' }],
    notes: [
      'Deployment configuration is prepared, but the project is not yet deployed.',
      'There is no live demo link, and the project is not serving real users.',
      'The focus of the project is architecture, source traceability and controlled research orchestration.',
    ],
    related: ['finlens-rag-ai', 'claude-mcp-integration', 'narad'],
  },

  /* ------------------------------------------------------------------ */
  /* AI projects & experiments                                          */
  /* ------------------------------------------------------------------ */
  {
    slug: 'food-analyzer',
    name: 'AI Food Analyzer',
    subtitle: 'Food Recognition and Nutrition Estimation',
    group: 'ai',
    kind: 'ai-experiment',
    accent: 'violet',
    cover: 'food',
    category: 'AI/ML proof of concept',
    role: 'Personal experiment',
    tagline: 'Point a camera at a plate; read back what is on it.',
    summary:
      'An AI-powered mobile proof of concept that analyzes food images, identifies food items, estimates calories and nutrition, and classifies dishes as vegetarian, non-vegetarian or vegan.',
    overview: [
      'AI Food Analyzer is a proof-of-concept mobile application. A user captures a food image, and the app identifies the food items, estimates calories and nutritional information, and classifies the dish as vegetarian, non-vegetarian or vegan.',
      'The project was an exploration of combining a React Native frontend with a Python and FastAPI backend and an AI/ML image-analysis pipeline.',
    ],
    problem: [
      'Nutrition information is usually entered manually, which is slow and easy to skip.',
      'This proof of concept explored whether an image-first flow could produce a useful first estimate without asking the user to search a database for every ingredient.',
    ],
    features: [
      'Food image capture and analysis',
      'Food item identification',
      'Calorie and nutrition estimation',
      'Vegetarian, non-vegetarian and vegan classification',
    ],
    contributions: [
      'Developed a React Native mobile frontend.',
      'Built backend functionality using Python and FastAPI.',
      'Integrated AI/ML capabilities for food image analysis.',
      'Implemented food item identification.',
      'Implemented calorie and nutritional information estimation.',
      'Implemented vegetarian, non-vegetarian and vegan classification.',
    ],
    approach: [
      'A React Native client captures the food image and sends it to a Python and FastAPI backend. The backend runs the AI/ML image-analysis pipeline and returns the identified food items, calorie and nutrition estimates, and the vegetarian, non-vegetarian or vegan classification.',
      'The project was a proof of concept for combining a mobile interface with an image-first AI flow, not a production nutrition product.',
    ],
    architecture: {
      intro: 'A conceptual view of the image-first proof of concept.',
      stages: [
        { title: 'Capture', items: ['React Native', 'Food image'] },
        { title: 'Backend', items: ['Python', 'FastAPI'] },
        { title: 'AI analysis', items: ['AI/ML pipeline', 'LLM integration'] },
        { title: 'Output', items: ['Food items identified', 'Calorie & nutrition estimate', 'Veg · Non-veg · Vegan'] },
      ],
      caveat: 'Illustrative architecture for a proof of concept. No accuracy figures are claimed.',
    },
    tech: ['React Native', 'Python', 'FastAPI', 'AI/ML', 'LLM integration'],
    techGroups: [
      { label: 'Mobile', items: ['React Native'] },
      { label: 'Backend', items: ['Python', 'FastAPI'] },
      { label: 'AI', items: ['AI/ML', 'LLM integration'] },
    ],
    notes: [
      'This is a proof of concept, not a nutrition product.',
      'It does not provide diet recommendations or health advice.',
      'No model accuracy or nutrition accuracy metrics are claimed.',
    ],
    related: ['mabel', 'finlens-rag-ai', 'claude-mcp-integration'],
  },
  {
    slug: 'claude-mcp-integration',
    name: 'Claude MCP Integration',
    subtitle: 'API-Based AI Assistant over Production REST APIs',
    group: 'ai',
    kind: 'ai-integration',
    accent: 'mint',
    cover: 'mcp',
    category: 'AI integration · MCP',
    role: 'Personal project',
    tagline: 'Existing APIs, exposed as tools an assistant can actually call.',
    summary:
      'An integration that exposes existing production backend REST APIs to Claude through the Model Context Protocol, letting the assistant discover and invoke backend tools from natural language.',
    overview: [
      'This project connects existing production backend APIs to Claude through the Model Context Protocol. An MCP server exposes backend API capabilities as callable tools, and Claude is configured as an MCP client.',
      'The backend APIs already existed in production. The MCP server is the integration layer that makes them discoverable and invocable from a conversation.',
    ],
    problem: [
      'A production backend already exposes the operations users need, but an AI assistant cannot use them unless they are described in a way it can discover and call.',
      'The task was to add that integration layer without rebuilding the backend or turning the work into a separate document-retrieval system.',
    ],
    features: [
      'MCP server exposing production API endpoints as tools',
      'Tool definitions for backend API functionality',
      'Claude configured as an MCP client',
      'Tool discovery and invocation',
      'Natural-language requests that trigger backend API calls',
      'API-backed information returned in Claude’s responses',
    ],
    contributions: [
      'Developed an MCP server to expose existing production backend API endpoints as tools.',
      'Defined tools for accessing backend API functionality.',
      'Connected Claude as an MCP client.',
      'Enabled Claude to discover and invoke available tools.',
      'Implemented natural-language interactions that trigger relevant backend API calls.',
      'Returned API-backed information in Claude’s responses.',
    ],
    approach: [
      'The production REST APIs stay exactly as they are. The new layer is an MCP server that describes selected backend endpoints as tools, maps a tool call to the right API request, and returns the result to the client.',
      'Claude is configured as an MCP client. It discovers the available tools, selects the relevant one for a natural-language request and invokes it, so the conversation can retrieve or act on API-backed information.',
    ],
    architecture: {
      intro: 'The assistant is the client; the integration layer turns existing endpoints into tools.',
      stages: [
        { title: 'User', items: ['Natural-language request'] },
        { title: 'Claude', items: ['MCP client', 'Tool discovery', 'Tool selection'] },
        { title: 'MCP server', items: ['Tool definitions', 'Request mapping'] },
        { title: 'Production APIs', items: ['Existing REST endpoints', 'Existing business logic'] },
        { title: 'Response', items: ['API-backed result', 'Returned in conversation'] },
      ],
      caveat: 'Illustration of the integration boundary. The production backend and its data are private.',
    },
    tech: ['MCP', 'Claude', 'MCP Server', 'MCP Client', 'REST APIs'],
    techGroups: [
      { label: 'Protocol', items: ['MCP', 'MCP Server', 'MCP Client'] },
      { label: 'AI', items: ['Claude'] },
      { label: 'Backend', items: ['Existing production REST APIs'] },
    ],
    notes: [
      'The backend APIs already existed in production; the MCP server is the integration layer.',
      'Claude acts as the MCP client.',
      'This is an API tool-integration project, not a RAG document-ingestion system.',
      'The integration was used with existing production APIs, not built as a standalone proof of concept.',
    ],
    related: ['narad', 'deepresearch-ai', 'finlens-rag-ai'],
  },
];

export const professionalProjects = projects.filter((project) => project.group === 'professional');
export const personalProjects = projects.filter((project) => project.group === 'personal');
export const aiProjects = projects.filter((project) => project.group === 'ai');

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getRelated(project: Project) {
  return project.related
    .map((slug) => getProject(slug))
    .filter((item): item is Project => Boolean(item));
}
