export type ProjectKey =
  | 'textManipulator'
  | 'airdropBot'
  | 'streea'
  | 'randevu'
  | 'inspectRelease'
  | 'dolap'
  | 'giderGelir'
  | 'glowScan'
  | 'mealoop'
  | 'chassis'
  | 'carParking'
  | 'mailPreview'
  | 'gozcu'
  | 'contentAutomation'
  | 'designSystem';

export type ProjectStatus = 'live' | 'dev' | 'planned';

export type ProjectCategory = 'web' | 'mobile' | 'game' | 'platform';

export interface ProjectDefinition {
  key: ProjectKey;
  /** URL slug of the project detail page; identical in both locales. */
  slug: string;
  category: ProjectCategory;
  /** Public store listing, when the product is published. */
  storeUrl?: string;
  /** Product's own domain. The visit button appears only while `status` is `live`; other sites are access-gated. */
  url?: string;
  /** Locale-relative path of an in-site product page (e.g. `fisly`). */
  path?: string;
  status: ProjectStatus;
  /** Released and free of charge; adds a zero-price offer to the structured data. */
  isFree?: boolean;
  /** Overrides the platform derived from the category. */
  operatingSystem?: string;
  tech: string[];
  color: string;
}

export const PROJECT_STATUS_STYLES: Record<ProjectStatus, { bg: string; fg: string }> = {
  live: { bg: '#DCFCE7', fg: '#166534' },
  dev: { bg: '#FEF3C7', fg: '#92400E' },
  planned: { bg: '#E0E7FF', fg: '#3730A3' },
};

export const PROJECTS: ProjectDefinition[] = [
  {
    key: 'textManipulator',
    slug: 'text-manipulator',
    category: 'web',
    url: 'https://textmanipulator.com',
    status: 'live',
    isFree: true,
    tech: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Go',
      'RabbitMQ',
      'Redis',
      'MongoDB',
      'Grafana',
      'Uptime Kuma',
    ],
    color: '#1E6FD9',
  },
  {
    key: 'airdropBot',
    slug: 'airdropbot-pro',
    category: 'web',
    url: 'https://airdropbotpro.com',
    status: 'dev',
    tech: [
      'Next.js',
      'Tailwind CSS',
      'ASP.NET Core API',
      'PostgreSQL',
      'Redis',
      'RabbitMQ',
      'Node.js',
    ],
    color: '#7C3AED',
  },
  {
    key: 'streea',
    slug: 'streea',
    category: 'web',
    url: 'https://streea.com',
    status: 'dev',
    tech: [
      'Next.js',
      'Tailwind CSS',
      '.NET Core',
      'Python',
      'RabbitMQ',
      'PostgreSQL',
      'Redis',
      'Elasticsearch',
    ],
    color: '#059669',
  },
  {
    key: 'randevu',
    slug: 'greetside',
    category: 'web',
    url: 'https://greetside.com',
    status: 'dev',
    tech: [
      '.NET 10',
      'CQRS / MediatR',
      'Next.js 15',
      'TypeScript',
      'PostgreSQL',
      'Redis',
      'RabbitMQ',
      'Traefik',
      'Paddle',
      'Docker',
    ],
    color: '#0891B2',
  },
  {
    key: 'inspectRelease',
    slug: 'inspectrelease',
    category: 'web',
    url: 'https://inspectrelease.com',
    status: 'dev',
    tech: [
      'Next.js 15',
      'React 19',
      'NestJS',
      'Playwright',
      'PostgreSQL',
      'Prisma',
      'Redis',
      'BullMQ',
      'Cloudflare R2',
      'Claude AI',
    ],
    color: '#DB2777',
  },
  {
    key: 'dolap',
    slug: 'closetkin',
    category: 'mobile',
    url: 'https://closetkin.com',
    status: 'dev',
    tech: [
      '.NET 10',
      'Next.js',
      'React Native',
      'Expo',
      'TypeScript',
      'PostgreSQL',
      'EF Core',
      'Claude AI',
      'Turborepo',
      'Docker',
    ],
    color: '#C026D3',
  },
  {
    key: 'giderGelir',
    slug: 'fisly',
    category: 'mobile',
    path: 'fisly',
    status: 'dev',
    tech: [
      'React Native',
      'Expo',
      '.NET 10',
      'PostgreSQL',
      'Hangfire',
      'OCR + LLM',
      'SQLite',
      'Docker',
      'GitHub Actions',
    ],
    color: '#65A30D',
  },
  {
    key: 'glowScan',
    slug: 'novadermiq',
    category: 'mobile',
    path: 'novadermiq',
    status: 'dev',
    tech: [
      'React Native',
      'Expo',
      'TypeScript',
      '.NET 8',
      'PostgreSQL',
      'Redis',
      'Cloudflare R2',
      'AI Skin Analysis',
      'IAP',
    ],
    color: '#E11D48',
  },
  {
    key: 'mealoop',
    slug: 'mealoop',
    category: 'mobile',
    status: 'dev',
    tech: [
      'React Native',
      'Expo',
      'TypeScript',
      '.NET 10',
      'PostgreSQL',
      'Redis',
      'Cloudflare R2',
      'OpenRouter',
    ],
    color: '#15803D',
  },
  {
    key: 'chassis',
    slug: 'chassis',
    category: 'game',
    status: 'dev',
    tech: [
      'Unity 6',
      'C#',
      'URP',
      '.NET 10',
      'EF Core',
      'PostgreSQL',
      'Redis',
      'Docker',
    ],
    color: '#EA580C',
  },
  {
    key: 'carParking',
    slug: 'car-parking-trainer',
    category: 'game',
    path: 'carparking',
    storeUrl: 'https://apps.apple.com/app/id6838862696',
    status: 'live',
    isFree: true,
    operatingSystem: 'iOS',
    tech: ['Unity', 'C#', 'URP', 'iOS', 'Vehicle Physics'],
    color: '#0D9488',
  },
  {
    key: 'mailPreview',
    slug: 'mail-preview',
    category: 'platform',
    status: 'planned',
    tech: [
      'Next.js',
      'TypeScript',
      'NestJS',
      'Playwright',
      'PostgreSQL',
      'Redis',
      'Appium',
    ],
    color: '#4F46E5',
  },
  {
    key: 'gozcu',
    slug: 'gozcu',
    category: 'platform',
    status: 'dev',
    tech: ['Go', '.NET', 'TypeScript', 'Protobuf', 'Metrics · Logs · Traces', 'Docker'],
    color: '#0369A1',
  },
  {
    key: 'contentAutomation',
    slug: 'postaven',
    category: 'web',
    url: 'https://postaven.com',
    status: 'dev',
    tech: ['.NET 10', 'Hangfire', '.NET Aspire', 'Next.js 16', 'Tailwind CSS 4', 'PostgreSQL', 'Redis', 'Cloudflare R2', 'LLM'],
    color: '#9333EA',
  },
  {
    key: 'designSystem',
    slug: 'design-system',
    category: 'platform',
    url: 'https://wowsyler.github.io/general-design-systems/',
    status: 'live',
    tech: ['React', 'React Native', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Storybook', 'Design Tokens', 'npm'],
    color: '#0B5CFF',
  },
];

export function getProjectBySlug(slug: string) {
  return PROJECTS.find((project) => project.slug === slug);
}
