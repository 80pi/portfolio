export const profile = {
  name: 'Gopi Venkata Ajay Tammana',
  role: 'Software Engineer 2 at JPMorganChase',
  location: 'Hyderabad, India',
  linkedin: 'https://www.linkedin.com/in/gopi-venkata-ajay-tammana/',
  github: 'https://github.com/80pi',
}

export const impact = [
  { value: '56–62%', label: 'Reduction in build time' },
  { value: '~90%', label: 'Code coverage, up from 40%' },
  { value: '12+', label: 'Organization-wide AI skills' },
  { value: '4', label: 'Legacy workflows migrated' },
]

export const experience = [
  {
    company: 'JPMorganChase', role: 'Software Engineer 2', dates: 'May 2025 — Present', current: true, mark: 'JPMC',
    details: [
      'Core developer and technical lead for four legacy Java-based workflows migrated to React 19 in an enterprise banking application, improving responsiveness and usability.',
      'Delivered two end-to-end features and reusable Storybook components using TypeScript, XState and micro-frontend architecture; contributed to accessibility and production-ready business logic.',
      'Optimized build pipelines, reducing build time from 45 minutes to approximately 17–20 minutes (56–62%); increased overall code coverage from 40% to nearly 90% with Jest and React Testing Library.',
      'Led a team of three developers, mentored junior engineers, reviewed code and collaborated with cross-functional teams to resolve blockers; contributed to 5+ releases and deployments.',
      'Developed 8+ team-focused and 12+ organization-wide AI agent skills adopted by multiple teams; one API integration workflow went from roughly half a day to 15 minutes.',
      'Contributed to security readiness and vulnerability reviews, AI workshops and knowledge-sharing; placed 21st individually in the internal JPMC AWS AI League.',
    ],
  },
  { company: 'Accenture', role: 'Application Development Senior Analyst', dates: 'Jun 2024 — May 2025', mark: 'A', details: ['Led 5+ developers delivering React.js and Node.js applications for 2+ core projects on AWS Lambda.', 'Integrated REST and GraphQL APIs, improving interaction speed by 20% and reducing page load time by 30%.', 'Increased unit test coverage by 25% and reduced bugs by 20%; improved user satisfaction by 30% and retention by 20%.'] },
  { company: 'Accenture', role: 'Application Development Analyst', dates: 'Feb 2022 — Jun 2024', mark: 'A', details: ['Built reusable React.js and Redux Toolkit components documented in Storybook.', 'Managed 15+ repositories; reduced automated alerts to single digits.', 'Reduced AWS costs by 15% through resource management.'] },
  { company: 'Infosys', role: 'Systems Engineer (React.js Developer)', dates: 'Nov 2020 — Feb 2022', mark: 'I', details: ['Built 15+ responsive React components and integrated 10+ REST APIs, cutting data latency by 20%.', 'Created and executed 50+ unit and integration tests, increasing test coverage by 25%.'] },
]

export const internships = [
  { company: 'Infosys', dates: 'Feb — Mar 2020', role: 'Frontend Developer Intern' },
  { company: 'Swecha Telangana', dates: 'Aug 2019 — Jan 2020', role: 'Frontend Web Developer Intern' },
]

export const skills = [
  { title: 'Frontend engineering', items: ['React.js (19)', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'Material UI', 'SASS', 'Styled Components', 'Responsive UI', 'Accessibility', 'Micro-frontends'] },
  { title: 'State & data', items: ['XState', 'Redux Toolkit', 'Redux', 'Context API', 'Zustand', 'React Query', 'REST APIs', 'GraphQL'] },
  { title: 'Backend & APIs', items: ['Node.js', 'Express.js', 'MongoDB', 'REST', 'WebSockets'] },
  { title: 'Testing & tooling', items: ['Jest', 'React Testing Library', 'Cypress', 'Git', 'Vite', 'Webpack', 'Storybook', 'Figma', 'CI/CD', 'Code quality & security'] },
  { title: 'Cloud & delivery', items: ['AWS', 'Azure', 'Google Cloud', 'Azure DevOps', 'Agile / Scrum', 'Jira'] },
  { title: 'AI-assisted engineering', items: ['Claude', 'GitHub Copilot', 'AI agents', 'Agentic skills', 'Workflow automation', 'Human-led code review'] },
]

export const certifications = [
  { issuer: 'Google Cloud', name: 'Associate Cloud Engineer', date: 'Feb 2025', mark: 'G' },
  { issuer: 'Microsoft Azure', name: 'Azure Developer Associate', date: 'May 2024', mark: 'AZ-204' },
  { issuer: 'Amazon Web Services', name: 'AWS Certified Cloud Practitioner', date: 'Oct 2023', mark: 'AWS' },
  { issuer: 'Microsoft Azure', name: 'Azure Fundamentals', date: 'Dec 2021', mark: 'AZ-900' },
]

export const awards = [
  { title: 'JPMC AWS AI League', text: 'Ranked 21st individually in the organization-wide AI competition.', date: 'JPMorganChase' },
  { title: 'Tech Star Award', text: 'Recognition for the top 1% of Accenture technology practitioners, as reported in my professional profile.', date: 'Jul 2024' },
  { title: 'APEX Award', text: 'Recognized for exceptional leadership, performance and impactful results.', date: 'Mar 2023' },
  { title: 'IS Elite Advocate', text: 'Recognized for leadership and promoting engineering best practices.', date: 'FY23 & FY24' },
]

export type Project = {
  slug: string; name: string; category: string; summary: string; repo: string;
  stack: string[]; architecture: string; features: string[]; tradeoffs: string[];
  visual: 'finance' | 'dashboard' | 'api' | 'chat';
}

export const projects: Project[] = [
  { slug: 'money-lens', name: 'MoneyLens', category: 'Personal finance utility', summary: 'A privacy-first expense dashboard that turns bank and card statements into actionable spending insights.', repo: 'money-lens', stack: ['JavaScript', 'PDF.js', 'Tesseract.js', 'SheetJS', 'Canvas'],
    architecture: 'A standalone browser application imports Excel, CSV and PDF statements, parses text or runs local OCR, normalizes transactions and stores reviewed data in the browser.',
    features: ['Import bank spreadsheets and multiple credit card PDFs, including scanned English documents.', 'Review and correct extracted transactions, categorize spending and reconcile cash flow.', 'Visualize monthly trends and budgets, flag likely duplicates, export Excel and back up data as JSON.'],
    tradeoffs: ['Client-side processing avoids uploading financial files to an application server, but OCR accuracy depends on the statement format.', 'Local storage keeps setup simple; it is not encrypted, so backups and a trusted browser are important.', 'Automatic categories and duplicate flags need user verification.'],
    visual: 'finance' },
  { slug: 'react-mui-dashboard', name: 'React MUI Dashboard', category: 'Frontend practice project', summary: 'A responsive analytics dashboard composed of reusable React and Material UI components.', repo: 'dashboard-react-mui-components', stack: ['React', 'Material UI', 'Emotion', 'Chart.js'],
    architecture: 'A themed Material UI application organizes navigation, a collapsible drawer and a responsive grid of dashboard widgets.',
    features: ['Reusable sections for team payments, savings, income statistics and plan summaries.', 'Transactions and recent payments components.', 'Material UI theme and responsive grid-based layout.'],
    tradeoffs: ['The project demonstrates component composition with example content rather than a live financial integration.', 'The original repository uses Create React App and Material UI; a production version could migrate its build tooling and add more interaction tests.'],
    visual: 'dashboard' },
  { slug: 'task-manager-api', name: 'Task Manager API', category: 'Backend practice project', summary: 'An Express REST API with user-scoped task management, MongoDB persistence and JWT authentication.', repo: 'task-manager-api', stack: ['Node.js', 'Express', 'MongoDB', 'JWT', 'Jest'],
    architecture: 'Express routes connect to Mongoose models with JWT authentication middleware. Task reads and writes are associated with the authenticated owner.',
    features: ['Task creation, listing, update and deletion.', 'List filtering, pagination and sorting.', 'User model, password hashing and authentication; Jest and Supertest route tests.'],
    tradeoffs: ['The original code is a learning implementation, not a production service.', 'A commercial deployment would need stronger error semantics, stricter query validation, dependency updates, security review and operational controls.'],
    visual: 'api' },
  { slug: 'real-time-chat', name: 'Real-Time Chat', category: 'Realtime practice project', summary: 'A Socket.IO messaging experiment with event acknowledgements and a location-sharing interaction.', repo: 'chat-app', stack: ['Node.js', 'Express', 'Socket.IO', 'JavaScript'],
    architecture: 'An Express HTTP server hosts a browser client and Socket.IO connections. Events broadcast chat messages and optional user-initiated location links.',
    features: ['Real-time message broadcasting and join/disconnect notices.', 'Event acknowledgements and profanity checks.', 'Opt-in geolocation sharing and timestamped message rendering.'],
    tradeoffs: ['The original app demonstrates a single shared conversation; it does not implement production-ready rooms or authorization.', 'A deployed chat service would require privacy controls, authentication, abuse prevention and secure location handling.'],
    visual: 'chat' },
]
