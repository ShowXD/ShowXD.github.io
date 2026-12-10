<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import SectionWrapper from '@/components/common/SectionWrapper.vue'

const principles = ['correctness', 'clarity', 'evidence', 'maintainability'] as const

const { t } = useI18n()
</script>

<template>
  <SectionWrapper id="principles" :title="t('principles.title')">
    <ol class="grid gap-x-8 sm:grid-cols-2">
      <li
        v-for="(id, i) in principles"
        :key="id"
        class="border-t border-line-subtle py-6"
      >
        <p class="type-meta mb-2">
          {{ String(i + 1).padStart(2, '0') }}
        </p>
        <h3 class="type-card-title">
          {{ t(`principles.items.${id}.title`) }}
        </h3>
        <p class="type-body mt-2">
          {{ t(`principles.items.${id}.description`) }}
        </p>
      </li>
    </ol>
  </SectionWrapper>
</template>
