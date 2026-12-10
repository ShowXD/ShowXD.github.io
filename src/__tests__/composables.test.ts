import { describe, expect, it } from 'vitest'
import { navSections } from '@/composables/useActiveSection'
import en from '@/locales/en'
import zhTW from '@/locales/zh-TW'

describe('navSections', () => {
  it('lists the page sections in document order', () => {
    expect(navSections).toEqual(['principles', 'work', 'experience', 'toolbox', 'beyond-code', 'contact'])
  })

  it('has a navigation label for every section in both locales', () => {
    for (const messages of [en, zhTW]) {
      for (const id of navSections)
        expect(messages.nav[id]).toBeTruthy()
    }
  })
})
