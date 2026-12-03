export type Job = {
  id: string
  bullets: number
  tech: string[]
}

/** Work history, newest first. Copy lives in the locale files under experience.job_<id>_*. */
export const JOBS: Job[] = [
  {
    id: 'mi',
    bullets: 5,
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Next.js', 'TypeScript', 'Docker', 'Bitrix24', 'MoySklad', 'Claude'],
  },
  {
    id: 'ic',
    bullets: 3,
    tech: ['Networking', 'Wi-Fi', 'PMS', 'POS', 'Support'],
  },
  {
    id: 'dev',
    bullets: 4,
    tech: ['React', 'Next.js', 'TypeScript', 'Zustand', 'REST', 'i18n', 'FSD'],
  },
  {
    id: 'ita',
    bullets: 3,
    tech: ['JavaScript', 'React', 'Git', 'Curriculum design'],
  },
]
