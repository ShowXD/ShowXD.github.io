import { describe, it, expect } from 'vitest'
import en from '@/locales/en'
import zhTW from '@/locales/zh-TW'
import { skills, exploringTopics } from '@/data/skills'
import { projects } from '@/data/projects'
import { experiences } from '@/data/experience'
import { socialLinks } from '@/data/social'

const locales = { en, 'zh-TW': zhTW }

function keyPaths(node: unknown, prefix = ''): string[] {
  if (node === null || typeof node !== 'object' || Array.isArray(node))
    return [prefix]
  return Object.entries(node).flatMap(([key, child]) => keyPaths(child, prefix ? `${prefix}.${key}` : key))
}

describe('Locales', () => {
  it('have identical key structures', () => {
    expect(keyPaths(zhTW).sort()).toEqual(keyPaths(en).sort())
  })
})

describe.each(Object.entries(locales))('Content in %s', (_, messages) => {
  it('describes every project', () => {
    projects.forEach((project) => {
      const item = messages.projects.items[project.id as keyof typeof messages.projects.items]
      expect(item?.description, project.id).toBeTruthy()
    })
  })

  it('has a role and description for every experience', () => {
    experiences.forEach((exp) => {
      const item = messages.experience.items[exp.id as keyof typeof messages.experience.items]
      expect(item?.role, exp.id).toBeTruthy()
      expect(item?.description.length, exp.id).toBeGreaterThan(0)
    })
  })
})

describe('Skills', () => {
  it('keeps topics being studied separate from practiced skills', () => {
    const practiced = new Set(skills.map(skill => skill.name))
    exploringTopics.forEach(topic => expect(practiced.has(topic), topic).toBe(false))
  })
})

describe('Links', () => {
  const urls = [
    ...socialLinks.map(link => link.url),
    ...projects.flatMap(project => [project.github, project.demo, project.image]).filter(Boolean),
  ]

  it('point to real https resources, never placeholders', () => {
    urls.forEach(url => expect(url).toMatch(/^https:\/\/\S+$/))
  })
})
