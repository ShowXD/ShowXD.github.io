import { onMounted, onUnmounted, ref } from 'vue'

export const navSections = ['principles', 'work', 'experience', 'toolbox', 'beyond-code', 'contact'] as const

export type NavSection = typeof navSections[number]

export function useActiveSection() {
  const activeSection = ref<NavSection | ''>('')

  let observer: IntersectionObserver | null = null

  onMounted(() => {
    // A section is active while it crosses a band just below the 56px navigation.
    // A visibility-ratio threshold would never fire for sections taller than the viewport.
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting)
            activeSection.value = entry.target.id as NavSection
          else if (activeSection.value === entry.target.id)
            activeSection.value = ''
        })
      },
      { rootMargin: '-56px 0px -60% 0px' },
    )

    navSections.forEach((id) => {
      const el = document.getElementById(id)
      if (el)
        observer?.observe(el)
    })
  })

  onUnmounted(() => {
    observer?.disconnect()
  })

  return { activeSection }
}
