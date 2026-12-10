import type { Project } from '@/types'

// Only add `github`, `demo` or `image` when a real, public resource exists.
// Work projects must stay anonymized: no employer, customer, topology or deployment details.
export const projects: Project[] = [
  {
    id: 'video-streaming',
    title: 'Real-time Video Streaming Platform',
    tags: [],
    category: 'work',
  },
  {
    id: 'ai-programming-education',
    title: 'AI-assisted Programming Education Platform',
    tags: ['LLM Fine-tuning', 'Prompt Engineering'],
    category: 'research',
  },
  {
    id: 'neural-network-comparison',
    title: 'Neural Network Model Comparison',
    tags: ['Neural Networks', 'Data Processing'],
    category: 'research',
  },
  {
    id: 'vision-transport',
    title: 'Vision-based Autonomous Transportation System',
    tags: ['Jetson Nano'],
    category: 'academic',
  },
  {
    id: 'smart-security-door',
    title: 'Smart Security Door',
    tags: ['Arduino', 'Servo Motor'],
    category: 'academic',
  },
  {
    id: 'personal-website',
    title: 'ShowXD Personal Website',
    tags: ['Vue 3', 'TypeScript', 'UnoCSS', 'GitHub Actions'],
    category: 'personal',
    github: 'https://github.com/ShowXD/ShowXD.github.io',
  },
]

export const projectCategories = [
  { key: 'all' },
  { key: 'work' },
  { key: 'research' },
  { key: 'academic' },
  { key: 'personal' },
] as const
