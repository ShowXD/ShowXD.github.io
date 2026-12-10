<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import SectionWrapper from '@/components/common/SectionWrapper.vue'

const interests = ['japanese-music', 'anime', 'games', 'travel'] as const

const { t } = useI18n()
</script>

<template>
  <SectionWrapper id="beyond-code" :title="t('beyond.title')" :lead="t('beyond.subtitle')">
    <ul class="grid gap-x-8 grid-cols-2 lg:grid-cols-4">
      <li
        v-for="id in interests"
        :key="id"
        class="border-t border-line-subtle py-5 type-card-title"
      >
        {{ t(`beyond.items.${id}`) }}
      </li>
    </ul>
  </SectionWrapper>
</template>
