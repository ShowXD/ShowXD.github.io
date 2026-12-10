<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import SectionWrapper from '@/components/common/SectionWrapper.vue'
import { exploringTopics, skillCategories, skills } from '@/data/skills'

const { t } = useI18n()

const groups = skillCategories.map(cat => ({
  key: cat.key,
  skills: skills.filter(s => s.category === cat.key),
}))
</script>

<template>
  <SectionWrapper id="toolbox" :title="t('skills.title')" :lead="t('skills.subtitle')">
    <div class="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      <div v-for="group in groups" :key="group.key">
        <h3 class="type-label text-ink pb-3 border-b border-line-subtle">
          {{ t(`skills.categories.${group.key}`) }}
        </h3>
        <ul class="flex flex-wrap gap-2 mt-4">
          <li v-for="skill in group.skills" :key="skill.name" class="tag">
            {{ skill.name }}
          </li>
        </ul>
      </div>
    </div>

    <div class="card mt-12">
      <h3 class="type-label text-ink">
        {{ t('skills.exploring_title') }}
      </h3>
      <p class="type-body-sm mt-2">
        {{ t('skills.exploring_note') }}
      </p>
      <ul class="flex flex-wrap gap-2 mt-4">
        <li v-for="topic in exploringTopics" :key="topic" class="tag border-dashed">
          {{ topic }}
        </li>
      </ul>
    </div>
  </SectionWrapper>
</template>
