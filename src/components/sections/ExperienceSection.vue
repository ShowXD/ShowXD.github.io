<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import SectionWrapper from '@/components/common/SectionWrapper.vue'
import TimelineItem from '@/components/experience/TimelineItem.vue'
import { experiences } from '@/data/experience'

const { t } = useI18n()
</script>

<template>
  <SectionWrapper id="experience" :title="t('experience.title')" :lead="t('experience.subtitle')">
    <ol class="border-b border-line-subtle">
      <TimelineItem
        v-for="exp in experiences"
        :key="exp.id"
        :experience="exp"
      />
    </ol>
  </SectionWrapper>
</template>
