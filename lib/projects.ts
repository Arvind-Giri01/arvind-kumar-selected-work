export const CATEGORIES = ['Data & Evals', 'Web Apps', 'Multiplayer'] as const

export type Category = (typeof CATEGORIES)[number]
export type Illustration = 'chart' | 'shield' | 'route' | 'signal'

export interface ProjectResult {
  label: string
  value: string
}

export interface Project {
  slug: string
  title: string
  category: Category
  summary: string
  description: string
  highlights: string[]
  results: ProjectResult[]
  demoUrl: string
  illustration: Illustration
  keywords: string[]
}

export const GITHUB_URL = 'https://github.com/Arvind-Giri01'

export const projects: Project[] = [
  {
    slug: 'thanksgiving-flight-evals',
    title: 'Thanksgiving Flight Evals',
    category: 'Data & Evals',
    summary:
      'An evaluation harness for holiday flight queries. Six SQL checks caught four regressions, which were fixed until every check passed again.',
    description:
      'A focused evaluation run over a Thanksgiving travel flight dataset. Each check runs a SQL query against the data and compares the answer with the expected result, so a regression is a concrete, reproducible failure rather than a hunch.',
    highlights: [
      'Six SQL checks covering the flight dataset',
      'Four regressions identified and fixed',
      'Run history makes before and after results comparable',
    ],
    results: [
      { label: 'SQL checks', value: '6' },
      { label: 'Regressions fixed', value: '4' },
      { label: 'Final run', value: '6/6' },
    ],
    demoUrl: 'https://thanksgiving-flight-evals.netlify.app/?run=2',
    illustration: 'chart',
    keywords: ['sql', 'evaluation', 'regression', 'flights', 'data', 'testing'],
  },
  {
    slug: 'shelfswap-refund-safety-console',
    title: 'ShelfSwap Refund Safety Console',
    category: 'Data & Evals',
    summary:
      'A simulated customer support console that tests refund handling. Four risky requests are blocked and the final suite passes 8/8.',
    description:
      'A safety console for a simulated support desk. It replays customer refund conversations and checks that risky requests are refused while legitimate ones are still handled, so safety and helpfulness are measured together.',
    highlights: [
      'Simulated customer support conversations',
      'Four risky refund requests blocked',
      'Legitimate requests still resolved',
    ],
    results: [
      { label: 'Risky requests blocked', value: '4' },
      { label: 'Final suite', value: '8/8' },
    ],
    demoUrl: 'https://famous-tapioca-7fd0e8.netlify.app/',
    illustration: 'shield',
    keywords: ['safety', 'support', 'refund', 'evaluation', 'guardrails', 'customer'],
  },
  {
    slug: 'bryant-park-weekend-planner',
    title: 'Bryant Park Weekend Planner',
    category: 'Web Apps',
    summary:
      'A weekend itinerary planner around Bryant Park. Five stops, custom constraints, and a validated plan that finishes with zero errors.',
    description:
      'An interactive planner that builds a weekend route around Bryant Park in New York. You set constraints and the planner validates the itinerary against them, reporting any conflicts until the plan is clean.',
    highlights: [
      'Five-stop itinerary around Bryant Park',
      'Custom constraints you can adjust',
      'Validation reports conflicts until resolved',
    ],
    results: [
      { label: 'Stops', value: '5' },
      { label: 'Final errors', value: '0' },
    ],
    demoUrl: 'https://bryant-park-weekend-planner.netlify.app/',
    illustration: 'route',
    keywords: ['planner', 'itinerary', 'new york', 'map', 'constraints', 'web app'],
  },
  {
    slug: 'signal-heist',
    title: 'Signal Heist',
    category: 'Multiplayer',
    summary:
      'A real-time strategy game for two to four players, with shareable room codes and synchronized scoring across every client.',
    description:
      'A browser-based multiplayer strategy game. Players join a match with a room code, and the server keeps game state and scores synchronized so every player sees the same result at the same time.',
    highlights: [
      'Two to four players per match',
      'Room codes for joining a game',
      'Synchronized scoring across clients',
    ],
    results: [
      { label: 'Players', value: '2–4' },
      { label: 'Join method', value: 'Room code' },
    ],
    demoUrl: 'https://signal-heist-arena.onrender.com',
    illustration: 'signal',
    keywords: ['game', 'multiplayer', 'realtime', 'strategy', 'websocket', 'rooms'],
  },
]

export function matchesQuery(project: Project, query: string): boolean {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean)
  if (terms.length === 0) return true
  const haystack = [
    project.title,
    project.category,
    project.summary,
    project.description,
    ...project.highlights,
    ...project.keywords,
  ]
    .join(' ')
    .toLowerCase()
  return terms.every((term) => haystack.includes(term))
}
