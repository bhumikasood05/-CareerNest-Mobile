export const STORAGE_KEY = 'careernest_mobile_state_v1'

export const STATUS_OPTIONS = [
  'Saved',
  'Applied',
  'Assessment',
  'Interview',
  'Offer',
  'Rejected',
]

export const SKILL_CATEGORIES = ['Technical', 'Design', 'Product', 'Soft Skills', 'Data']

export const OPPORTUNITY_CATEGORIES = [
  'All',
  'Product Design',
  'Frontend',
  'Data Science',
  'Software Eng',
  'Product Mgmt',
]

export const SAMPLE_OPPORTUNITIES = [
  {
    id: 'opp-1',
    company: 'Northstar Labs',
    companyInitials: 'NL',
    brandColor: '#292B68',
    role: 'Product Design Intern',
    category: 'Product Design',
    location: 'Bengaluru, IN',
    workMode: 'Hybrid',
    stipend: '₹35,000/mo',
    duration: '12 Weeks',
    postedAgo: '2d ago',
    matchScore: 94,
    isSample: true,
    tags: ['Figma', 'Design Systems', 'Prototyping'],
    summary:
      'Collaborate with senior designers and engineers to craft mobile-first student workflows, build reusable UI tokens, and run quick usability sessions.',
    responsibilities: [
      'Design high-fidelity mobile flows in Figma using the shared component library.',
      'Partner with frontend engineers during weekly design QA sprints.',
      'Synthesize user feedback into prioritized UX improvements.',
    ],
    requirements: [
      'Strong portfolio showcasing mobile or web product thinking.',
      'Comfort with Auto Layout, interactive prototyping, and accessibility basics.',
      'Currently enrolled in a bachelor’s or master’s degree program.',
    ],
  },
  {
    id: 'opp-2',
    company: 'Veridian Cloud',
    companyInitials: 'VC',
    brandColor: '#7457F5',
    role: 'Frontend Engineering Intern',
    category: 'Frontend',
    location: 'Remote (India)',
    workMode: 'Remote',
    stipend: '₹40,000/mo',
    duration: '16 Weeks',
    postedAgo: '3d ago',
    matchScore: 91,
    isSample: true,
    tags: ['React', 'TypeScript', 'Tailwind CSS'],
    summary:
      'Build responsive dashboard widgets and interactive analytics views for our developer platform used by fast-growing SaaS teams.',
    responsibilities: [
      'Ship clean, accessible React components with unit test coverage.',
      'Optimize client-side rendering performance and loading states.',
      'Participate in code reviews and sprint planning ceremonies.',
    ],
    requirements: [
      'Hands-on experience with React, modern JavaScript (ES6+), and CSS.',
      'Familiarity with Git workflows and REST APIs.',
      'Curiosity about crisp UI craft and micro-interactions.',
    ],
  },
  {
    id: 'opp-3',
    company: 'Lumina Health',
    companyInitials: 'LH',
    brandColor: '#10B981',
    role: 'Data Analyst Intern',
    category: 'Data Science',
    location: 'Hyderabad, IN',
    workMode: 'Hybrid',
    stipend: '₹30,000/mo',
    duration: '10 Weeks',
    postedAgo: '5d ago',
    matchScore: 84,
    isSample: true,
    tags: ['SQL', 'Python', 'Looker'],
    summary:
      'Turn patient onboarding metrics and engagement funnels into clear weekly insights that guide product decisions.',
    responsibilities: [
      'Write clean SQL queries to track retention and activation cohorts.',
      'Build automated KPI dashboards for product and operations leads.',
      'Present concise experiment readouts during bi-weekly reviews.',
    ],
    requirements: [
      'Solid foundation in SQL, spreadsheets, and basic statistics.',
      'Working knowledge of Python (Pandas) is a plus.',
      'Clear written communication skills.',
    ],
  },
  {
    id: 'opp-4',
    company: 'Kestrel Pay',
    companyInitials: 'KP',
    brandColor: '#1E2050',
    role: 'Associate Product Intern',
    category: 'Product Mgmt',
    location: 'Mumbai, IN',
    workMode: 'Onsite',
    stipend: '₹38,000/mo',
    duration: '12 Weeks',
    postedAgo: '1w ago',
    matchScore: 82,
    isSample: true,
    tags: ['Roadmapping', 'User Research', 'SQL'],
    summary:
      'Support the checkout experience squad by writing lightweight specs, interviewing campus users, and tracking feature launches.',
    responsibilities: [
      'Draft crisp product requirement docs for small UX enhancements.',
      'Conduct 5–8 structured student interviews per sprint.',
      'Coordinate launch checklists across design, QA, and engineering.',
    ],
    requirements: [
      'Structured problem-solving and empathy for end users.',
      'Interest in fintech products and consumer mobile apps.',
      'Ability to synthesize qualitative and quantitative feedback.',
    ],
  },
  {
    id: 'opp-5',
    company: 'Orbital AI',
    companyInitials: 'OA',
    brandColor: '#5B45D6',
    role: 'Software Engineering Intern',
    category: 'Software Eng',
    location: 'Remote (Global)',
    workMode: 'Remote',
    stipend: '₹45,000/mo',
    duration: '12 Weeks',
    postedAgo: '4d ago',
    matchScore: 88,
    isSample: true,
    tags: ['Node.js', 'APIs', 'PostgreSQL'],
    summary:
      'Help design reliable backend microservices, webhook pipelines, and developer tooling powering next-generation workflow automation.',
    responsibilities: [
      'Implement RESTful endpoints and schema migrations.',
      'Write integration tests and monitor service latency.',
      'Document API contracts for frontend collaborators.',
    ],
    requirements: [
      'Comfortable with data structures, algorithms, and backend basics.',
      'Experience with Node.js, Python, or Go.',
      'Strong ownership and eagerness to learn fast.',
    ],
  },
  {
    id: 'opp-6',
    company: 'Auspify Technologies',
    companyInitials: 'AT',
    brandColor: '#292B68',
    role: 'Mobile UI/UX Prototype Intern',
    category: 'Product Design',
    location: 'Remote (India)',
    workMode: 'Remote',
    stipend: '₹28,000/mo',
    duration: '8 Weeks',
    postedAgo: '1d ago',
    matchScore: 97,
    isSample: true,
    tags: ['Mobile UX', 'React', 'Prototyping'],
    summary:
      'Sample capstone role: craft mobile-first career tools, interactive React prototypes, and polished design documentation for student cohorts.',
    responsibilities: [
      'Translate product briefs into mobile-first user journeys.',
      'Build interactive prototypes with responsive micro-interactions.',
      'Present weekly design critiques and iteration rationales.',
    ],
    requirements: [
      'Eye for visual hierarchy, spacing, and typography.',
      'Experience with Figma or front-end prototyping.',
      'Passion for edtech and student productivity.',
    ],
  },
]

export const DEFAULT_APPLICATIONS = [
  {
    id: 'app-1',
    opportunityId: 'opp-6',
    company: 'Auspify Technologies',
    role: 'Mobile UI/UX Prototype Intern',
    location: 'Remote (India)',
    workMode: 'Remote',
    status: 'Interview',
    appliedDate: '2026-12-22',
    stipend: '₹28,000/mo',
    notes: 'Portfolio walkthrough scheduled with the design lead. Prepare Task 3 case study.',
  },
  {
    id: 'app-2',
    opportunityId: 'opp-2',
    company: 'Veridian Cloud',
    role: 'Frontend Engineering Intern',
    location: 'Remote (India)',
    workMode: 'Remote',
    status: 'Assessment',
    appliedDate: '2026-12-19',
    stipend: '₹40,000/mo',
    notes: 'Take-home React component challenge due Friday evening.',
  },
  {
    id: 'app-3',
    opportunityId: 'opp-1',
    company: 'Northstar Labs',
    role: 'Product Design Intern',
    location: 'Bengaluru, IN',
    workMode: 'Hybrid',
    status: 'Applied',
    appliedDate: '2026-12-28',
    stipend: '₹35,000/mo',
    notes: 'Submitted application with updated resume and Dribbble/Figma link.',
  },
]

export const DEFAULT_SKILLS = [
  {
    id: 'skill-1',
    name: 'React & State Patterns',
    category: 'Technical',
    targetLevel: 'Job-Ready',
    description: 'Master hooks, component composition, custom state stores, and performance optimization.',
    milestones: [
      { id: 'm1', title: 'Components, props & JSX fundamentals', completed: true },
      { id: 'm2', title: 'Hooks (useState, useEffect, useMemo)', completed: true },
      { id: 'm3', title: 'Persistent state with localStorage', completed: true },
      { id: 'm4', title: 'Custom hooks & form validation patterns', completed: false },
    ],
  },
  {
    id: 'skill-2',
    name: 'Mobile UI/UX Design',
    category: 'Design',
    targetLevel: 'Portfolio-Ready',
    description: 'Craft thumb-friendly navigation, clear typography scales, and thoughtful empty states.',
    milestones: [
      { id: 'm5', title: 'Thumb-zone ergonomics & bottom nav', completed: true },
      { id: 'm6', title: 'Color tokens & visual hierarchy', completed: true },
      { id: 'm7', title: 'Interactive prototyping & micro-motion', completed: false },
      { id: 'm8', title: 'Accessibility contrast & tap targets', completed: false },
    ],
  },
  {
    id: 'skill-3',
    name: 'SQL & Product Analytics',
    category: 'Data',
    targetLevel: 'Intermediate',
    description: 'Query product funnels, cohorts, and retention metrics with confidence during interviews.',
    milestones: [
      { id: 'm9', title: 'SELECT, WHERE, GROUP BY & aggregations', completed: true },
      { id: 'm10', title: 'JOINs & subqueries', completed: true },
      { id: 'm11', title: 'Window functions (ROW_NUMBER, LAG)', completed: true },
      { id: 'm12', title: 'Funnel & cohort case study', completed: true },
    ],
  },
  {
    id: 'skill-4',
    name: 'Interview Storytelling',
    category: 'Soft Skills',
    targetLevel: 'Confident',
    description: 'Structure concise STAR responses and walk through capstone projects with clarity.',
    milestones: [
      { id: 'm13', title: 'Write 60-second elevator pitch', completed: true },
      { id: 'm14', title: 'Prepare 3 STAR behavioral stories', completed: false },
      { id: 'm15', title: 'Run 2 mock portfolio reviews', completed: false },
    ],
  },
]

export function getWeekDays() {
  return [
    { key: 'Mon', label: 'M', dateNum: 28 },
    { key: 'Tue', label: 'T', dateNum: 29 },
    { key: 'Wed', label: 'W', dateNum: 30 },
    { key: 'Thu', label: 'T', dateNum: 31 },
    { key: 'Fri', label: 'F', dateNum: 1 },
    { key: 'Sat', label: 'S', dateNum: 2 },
    { key: 'Sun', label: 'S', dateNum: 3 },
  ]
}

export const DEFAULT_TASKS = [
  {
    id: 'task-1',
    title: 'Polish CareerNest case study slides',
    category: 'Portfolio',
    day: 'Fri',
    duration: '45 min',
    completed: false,
  },
  {
    id: 'task-2',
    title: 'Practice 2 React state management problems',
    category: 'Technical',
    day: 'Fri',
    duration: '60 min',
    completed: true,
  },
  {
    id: 'task-3',
    title: 'Review Veridian take-home requirements',
    category: 'Applications',
    day: 'Fri',
    duration: '30 min',
    completed: false,
  },
  {
    id: 'task-4',
    title: 'Mock behavioral interview with peer',
    category: 'Interview Prep',
    day: 'Sat',
    duration: '40 min',
    completed: false,
  },
  {
    id: 'task-5',
    title: 'Audit mobile accessibility contrast ratios',
    category: 'Design',
    day: 'Thu',
    duration: '35 min',
    completed: true,
  },
  {
    id: 'task-6',
    title: 'Write 2 STAR stories for leadership prompt',
    category: 'Interview Prep',
    day: 'Wed',
    duration: '30 min',
    completed: true,
  },
  {
    id: 'task-7',
    title: 'Update GitHub README with live screenshots',
    category: 'Portfolio',
    day: 'Tue',
    duration: '25 min',
    completed: true,
  },
  {
    id: 'task-8',
    title: 'Plan weekly internship outreach list',
    category: 'Applications',
    day: 'Mon',
    duration: '20 min',
    completed: true,
  },
  {
    id: 'task-9',
    title: 'Weekly reflection & next-week goals',
    category: 'Planning',
    day: 'Sun',
    duration: '20 min',
    completed: false,
  },
]

export const DEFAULT_NOTIFICATIONS = [
  {
    id: 'notif-1',
    type: 'application',
    title: 'Interview stage unlocked',
    body: 'Your sample application for Auspify Technologies moved to Interview stage.',
    time: '18m ago',
    read: false,
  },
  {
    id: 'notif-2',
    type: 'internship',
    title: 'New 97% match opportunity',
    body: 'Mobile UI/UX Prototype Intern (Sample) matches your React & Design skills.',
    time: '2h ago',
    read: false,
  },
  {
    id: 'notif-3',
    type: 'learning',
    title: 'Daily streak: 5 days active',
    body: 'Complete 2 remaining goals today to hit your Friday learning target.',
    time: '5h ago',
    read: false,
  },
  {
    id: 'notif-4',
    type: 'application',
    title: 'Assessment reminder',
    body: 'Veridian Cloud take-home challenge is marked due soon in your tracker.',
    time: '1d ago',
    read: true,
  },
]

export const DEFAULT_PROFILE = {
  fullName: 'Ananya Sharma',
  email: 'ananya.sharma@university.edu',
  headline: 'B.Tech CS Junior · Aspiring Product Designer & Frontend Dev',
  university: 'National Institute of Technology',
  degree: 'B.Tech in Computer Science',
  graduationYear: '2027',
  location: 'Bengaluru, India',
  bio: 'Passionate about building crisp, accessible mobile products that make learning and early-career discovery feel effortless.',
  interests: ['Product Design', 'Frontend Engineering', 'EdTech', 'Mobile UX'],
  skills: ['React', 'Figma', 'Tailwind CSS', 'TypeScript', 'SQL', 'Prototyping'],
}

export const WEEKLY_ACTIVITY = [
  { day: 'M', score: 62 },
  { day: 'T', score: 78 },
  { day: 'W', score: 85 },
  { day: 'T', score: 70 },
  { day: 'F', score: 92 },
  { day: 'S', score: 45 },
  { day: 'S', score: 30 },
]

export function getInitialState() {
  return {
    hasOnboarded: false,
    isAuthenticated: false,
    user: { ...DEFAULT_PROFILE },
    applications: DEFAULT_APPLICATIONS,
    savedOpportunityIds: ['opp-6', 'opp-1'],
    skills: DEFAULT_SKILLS,
    tasks: DEFAULT_TASKS,
    notifications: DEFAULT_NOTIFICATIONS,
    streakDays: 5,
  }
}
