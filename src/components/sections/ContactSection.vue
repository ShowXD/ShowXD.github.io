<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import SectionWrapper from '@/components/common/SectionWrapper.vue'
import { socialLinks } from '@/data/social'

const { t } = useI18n()
</script>

<template>
  <SectionWrapper id="contact" :title="t('contact.title')" :lead="t('contact.subtitle')">
    <ul class="reading-width border-b border-line-subtle">
      <li v-for="link in socialLinks" :key="link.name" class="border-t border-line-subtle">
        <a
          :href="link.url"
          class="contact-link flex items-center gap-3 min-h-14 type-body"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span :class="link.icon" class="text-lg text-ink-tertiary" aria-hidden="true" />
          <span class="text-ink">{{ link.name }}</span>
          <span class="sr-only">({{ t('contact.external') }})</span>
          <span class="i-mdi-arrow-top-right ml-auto text-ink-tertiary" aria-hidden="true" />
        </a>
      </li>
    </ul>
  </SectionWrapper>
</template>

<style scoped>
.contact-link span {
  transition: color var(--duration-fast) var(--ease-standard);
}

.contact-link:hover span:not(.sr-only) {
  color: var(--color-accent-hover);
}
</style>
