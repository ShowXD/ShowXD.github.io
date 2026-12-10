<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { navSections, useActiveSection } from '@/composables/useActiveSection'

const { t, locale } = useI18n()
const { activeSection } = useActiveSection()

const isMenuOpen = ref(false)
const menuButton = ref<HTMLButtonElement | null>(null)

function toggleLocale() {
  locale.value = locale.value === 'en' ? 'zh-TW' : 'en'
  localStorage.setItem('locale', locale.value)
  document.documentElement.lang = locale.value
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && isMenuOpen.value) {
    isMenuOpen.value = false
    menuButton.value?.focus()
  }
}

onMounted(() => document.addEventListener('keydown', onKeydown))
onUnmounted(() => document.removeEventListener('keydown', onKeydown))
</script>

<template>
  <header class="navbar sticky top-0 h-14 border-b border-line-subtle bg-canvas/85">
    <div class="container-page h-full flex items-center justify-between gap-4">
      <a href="#top" class="min-h-11 inline-flex items-center type-label text-ink">ShowXD</a>

      <nav :aria-label="t('nav.label')" class="hidden md:block">
        <ul class="flex items-center">
          <li v-for="id in navSections" :key="id">
            <a
              :href="`#${id}`"
              class="nav-link type-body-sm"
              :aria-current="activeSection === id ? 'true' : undefined"
            >
              {{ t(`nav.${id}`) }}
            </a>
          </li>
        </ul>
      </nav>

      <div class="flex items-center gap-1">
        <button type="button" class="icon-button inline-flex items-center justify-center type-label" @click="toggleLocale">
          <span :lang="locale === 'en' ? 'zh-TW' : 'en'">{{ t('nav.language_toggle') }}</span>
          <span class="sr-only">{{ t('nav.switch_language') }}</span>
        </button>
        <button
          ref="menuButton"
          type="button"
          class="icon-button inline-flex items-center justify-center md:hidden"
          aria-controls="mobile-nav"
          :aria-expanded="isMenuOpen"
          :aria-label="t('nav.menu')"
          @click="isMenuOpen = !isMenuOpen"
        >
          <span :class="isMenuOpen ? 'i-mdi-close' : 'i-mdi-menu'" class="text-xl" aria-hidden="true" />
        </button>
      </div>
    </div>

    <nav
      v-show="isMenuOpen"
      id="mobile-nav"
      :aria-label="t('nav.label')"
      class="md:hidden absolute inset-x-0 top-14 border-b border-line-subtle bg-surface-1"
    >
      <ul class="container-page py-2">
        <li v-for="id in navSections" :key="id">
          <a
            :href="`#${id}`"
            class="mobile-link type-body"
            :aria-current="activeSection === id ? 'true' : undefined"
            @click="isMenuOpen = false"
          >
            {{ t(`nav.${id}`) }}
          </a>
        </li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
.navbar {
  z-index: var(--z-navbar);
}

.nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 12px;
  color: var(--color-ink-secondary);
  transition: color var(--duration-fast) var(--ease-standard);
}

.nav-link:hover,
.nav-link[aria-current='true'] {
  color: var(--color-ink);
}

/* The active item gets an accent rule aligned with the navigation's bottom border. */
.nav-link[aria-current='true']::after {
  content: '';
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: -6px;
  height: 2px;
  background: var(--color-accent);
}

/* Display comes from utility classes so `md:hidden` can still hide the menu button. */
.icon-button {
  min-width: 44px;
  min-height: 44px;
  padding: 0 8px;
  border-radius: var(--radius-md);
  color: var(--color-ink-secondary);
  transition:
    color var(--duration-fast) var(--ease-standard),
    background-color var(--duration-fast) var(--ease-standard);
}

.icon-button:hover {
  color: var(--color-ink);
  background: var(--color-surface-2);
}

.mobile-link {
  display: flex;
  align-items: center;
  min-height: 48px;
  padding-left: 12px;
  border-left: 2px solid transparent;
  color: var(--color-ink-secondary);
}

.mobile-link:hover,
.mobile-link[aria-current='true'] {
  color: var(--color-ink);
}

.mobile-link[aria-current='true'] {
  border-left-color: var(--color-accent);
}
</style>
