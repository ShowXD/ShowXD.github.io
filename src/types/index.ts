// User-facing text (titles, roles, descriptions) lives in src/locales, keyed by id.

export interface Project {
  id: string
  title: string
  tags: string[]
  category: 'work' | 'research' | 'academic' | 'personal'
  image?: string
  github?: string
  demo?: string
}

export interface Skill {
  name: string
  category: 'languages' | 'backend' | 'infrastructure' | 'networking' | 'testing' | 'ai'
}

export interface Experience {
  id: string
  tags: string[]
  type: 'work' | 'education'
}

export interface SocialLink {
  name: string
  url: string
  icon: string
}
