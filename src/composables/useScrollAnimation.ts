import type { Ref } from 'vue'
import { onMounted, onUnmounted } from 'vue'

export function useScrollAnimation(
  target: Ref<HTMLElement | null>,
  options: {
    threshold?: number
    once?: boolean
    className?: string
  } = {},
) {
  const { threshold = 0.15, once = true, className = 'animate-in' } = options

  let observer: IntersectionObserver | null = null

  onMounted(() => {
    if (!target.value)
      return

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(className)
            if (once)
              observer?.unobserve(entry.target)
          }
          else if (!once) {
            entry.target.classList.remove(className)
          }
        })
      },
      { threshold },
    )

    observer.observe(target.value)
  })

  onUnmounted(() => {
    observer?.disconnect()
  })
}
