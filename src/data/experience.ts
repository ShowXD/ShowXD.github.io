import type { Experience } from '@/types'

// Role, organization, period and descriptions live in src/locales.
// Organization and period are omitted there until the owner confirms them.
export const experiences: Experience[] = [
  {
    id: 'current-role',
    tags: ['Python'],
    type: 'work',
  },
  {
    id: 'masters',
    tags: ['LLM Fine-tuning', 'Prompt Engineering', 'Django', 'Neural Networks'],
    type: 'education',
  },
  {
    id: 'undergraduate',
    tags: ['Python', 'JavaScript', 'Jetson Nano', 'Arduino'],
    type: 'education',
  },
]
