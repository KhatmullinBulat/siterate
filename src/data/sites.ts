export interface SiteItem {
  slug: string
  icon: string
  name: string
  address: string
  description: string
  fullDescription: string
  rating: number
  reviewsCount: number
  category: string
  color: string
  founded: string
}

export const sites: SiteItem[] = [
  {
    slug: 'figma',
    icon: 'F',
    name: 'Figma',
    address: 'https://figma.com',
    description: 'Облачный редактор интерфейсов для командной работы над дизайном.',
    fullDescription:
      'Figma помогает дизайнерам, продуктовым командам и разработчикам вместе проектировать интерфейсы, прототипы и дизайн-системы прямо в браузере.',
    rating: 4.8,
    reviewsCount: 1284,
    category: 'Дизайн',
    color: '#2f54eb',
    founded: '2012',
  },
  {
    slug: 'notion',
    icon: 'N',
    name: 'Notion',
    address: 'https://notion.so',
    description: 'Рабочее пространство для заметок, баз знаний и управления задачами.',
    fullDescription:
      'Notion объединяет документы, таблицы, базы данных и простые проектные доски, чтобы команда могла держать знания и процессы в одном месте.',
    rating: 4.6,
    reviewsCount: 943,
    category: 'Продуктивность',
    color: '#111827',
    founded: '2016',
  },
  {
    slug: 'vercel',
    icon: 'V',
    name: 'Vercel',
    address: 'https://vercel.com',
    description: 'Платформа для деплоя фронтенд-приложений и статических сайтов.',
    fullDescription:
      'Vercel делает быстрый деплой приложений на Next.js, Vue, Svelte и других фреймворках, добавляя превью для pull request и глобальную edge-инфраструктуру.',
    rating: 4.7,
    reviewsCount: 711,
    category: 'Хостинг',
    color: '#0f172a',
    founded: '2015',
  },
  {
    slug: 'github',
    icon: 'G',
    name: 'GitHub',
    address: 'https://github.com',
    description: 'Платформа для хранения кода, code review и совместной разработки.',
    fullDescription:
      'GitHub используется для контроля версий, обсуждения изменений, автоматизации CI/CD и ведения open source или приватных проектов.',
    rating: 4.9,
    reviewsCount: 2198,
    category: 'Разработка',
    color: '#334155',
    founded: '2008',
  },
]
