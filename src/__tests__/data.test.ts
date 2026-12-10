import { describe, expect, it } from 'vitest'
import { experiences } from '@/data/experience'
import { projects } from '@/data/projects'
import { exploringTopics, skills } from '@/data/skills'
import { socialLinks } from '@/data/social'
import en from '@/locales/en'
import zhTW from '@/locales/zh-TW'

const locales = { en, 'zh-TW': zhTW }

function keyPaths(node: unknown, prefix = ''): string[] {
  if (node === null || typeof node !== 'object' || Array.isArray(node))
    return [prefix]
  return Object.entries(node).flatMap(([key, child]) => keyPaths(child, prefix ? `${prefix}.${key}` : key))
}

describe('locales', () => {
  it('have identical key structures', () => {
    expect(keyPaths(zhTW).sort()).toEqual(keyPaths(en).sort())
  })
})

describe.each(Object.entries(locales))('content in %s', (_, messages) => {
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

describe('skills', () => {
  it('keeps topics being studied separate from practiced skills', () => {
    const practiced = new Set(skills.map(skill => skill.name))
    exploringTopics.forEach(topic => expect(practiced.has(topic), topic).toBe(false))
  })
})

describe('links', () => {
  const urls = [
    ...socialLinks.map(link => link.url),
    ...projects.flatMap(project => [project.github, project.demo, project.image]).filter(Boolean),
  ]

  it('point to real https resources, never placeholders', () => {
    urls.forEach(url => expect(url).toMatch(/^https:\/\/\S+$/))
  })
})
