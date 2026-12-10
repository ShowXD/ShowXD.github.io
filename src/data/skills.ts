import type { Skill } from '@/types'

// Skills used in actual work or research. Topics still being studied belong in
// `exploringTopics` so they are never presented as established expertise.
export const skills: Skill[] = [
  { name: 'Python', category: 'languages' },
  { name: 'JavaScript', category: 'languages' },
  { name: 'TypeScript', category: 'languages' },
  { name: 'Django', category: 'backend' },
  { name: 'PostgreSQL', category: 'backend' },
  { name: 'Linux', category: 'infrastructure' },
  { name: 'Docker', category: 'infrastructure' },
  { name: 'Docker Compose', category: 'infrastructure' },
  { name: 'Nginx', category: 'infrastructure' },
  { name: 'Git', category: 'infrastructure' },
  { name: 'MQTT', category: 'networking' },
  { name: 'HTTP/HTTPS', category: 'networking' },
  { name: 'RTSP', category: 'networking' },
  { name: 'WebRTC', category: 'networking' },
  { name: 'FFmpeg', category: 'networking' },
  { name: 'Frigate', category: 'networking' },
  { name: 'go2rtc', category: 'networking' },
  { name: 'pytest', category: 'testing' },
  { name: 'GitHub Actions', category: 'testing' },
  { name: 'Semgrep', category: 'testing' },
  { name: 'SonarQube', category: 'testing' },
  { name: 'Gitleaks', category: 'testing' },
  { name: 'LLM Integration', category: 'ai' },
  { name: 'Fine-tuning', category: 'ai' },
  { name: 'Prompt Engineering', category: 'ai' },
  { name: 'Neural Networks', category: 'ai' },
  { name: 'Data Processing', category: 'ai' },
]

export const skillCategories = [
  { key: 'all' },
  { key: 'languages' },
  { key: 'backend' },
  { key: 'infrastructure' },
  { key: 'networking' },
  { key: 'testing' },
  { key: 'ai' },
] as const

export const exploringTopics: string[] = [
  'Kubernetes',
  'Distributed Systems',
  'Advanced Networking',
  'AI Infrastructure',
  'Data Structures & Algorithms',
]
