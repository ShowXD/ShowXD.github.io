<script setup lang="ts">
import type { NavSection } from '@/composables/useActiveSection'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { navSections } from '@/composables/useActiveSection'

const props = defineProps<{
  id: NavSection
  title: string
  lead?: string
}>()

const { t } = useI18n()
const index = computed(() => String(navSections.indexOf(props.id) + 1).padStart(2, '0'))
</script>

<template>
  <section :id="props.id" :aria-labelledby="`${props.id}-title`" class="section-block">
    <div class="container-page">
      <header class="mb-12">
        <p class="type-eyebrow mb-3">
          {{ index }} / {{ t(`nav.${props.id}`) }}
        </p>
        <h2 :id="`${props.id}-title`" class="type-title-lg">
          {{ props.title }}
        </h2>
        <p v-if="props.lead" class="type-body-lg reading-width mt-4">
          {{ props.lead }}
        </p>
      </header>
      <slot />
    </div>
  </section>
</template>
