<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import SectionWrapper from '@/components/common/SectionWrapper.vue'
import ProjectCard from '@/components/projects/ProjectCard.vue'
import { projectCategories, projects } from '@/data/projects'

const { t } = useI18n()
const activeFilter = ref<string>('all')

const filteredProjects = computed(() =>
  activeFilter.value === 'all'
    ? projects
    : projects.filter(p => p.category === activeFilter.value),
)
</script>

<template>
  <SectionWrapper id="work" :title="t('projects.title')" :lead="t('projects.subtitle')">
    <fieldset class="flex flex-wrap gap-2 mb-8 min-w-0 border-0">
      <legend class="sr-only">
        {{ t('projects.filter_label') }}
      </legend>
      <button
        v-for="cat in projectCategories"
        :key="cat.key"
        type="button"
        class="filter-button type-label"
        :aria-pressed="activeFilter === cat.key"
        @click="activeFilter = cat.key"
      >
        {{ t(`projects.categories.${cat.key}`) }}
      </button>
    </fieldset>

    <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <li v-for="project in filteredProjects" :key="project.id" class="flex">
        <ProjectCard :project="project" />
      </li>
    </ul>
  </SectionWrapper>
</template>

<style scoped>
.filter-button {
  min-height: 44px;
  padding: 0 14px;
  border: 1px solid var(--color-line-subtle);
  border-radius: var(--radius-md);
  color: var(--color-ink-secondary);
  transition:
    color var(--duration-fast) var(--ease-standard),
    border-color var(--duration-fast) var(--ease-standard);
}

.filter-button:hover {
  color: var(--color-ink);
  border-color: var(--color-line-strong);
}

.filter-button[aria-pressed='true'] {
  color: var(--color-ink);
  background: var(--color-surface-2);
  border-color: var(--color-line-strong);
}
</style>
