<script setup lang="ts">
import type { Project } from '@/types'
import { useI18n } from 'vue-i18n'

defineProps<{ project: Project }>()
const { t } = useI18n()
</script>

<template>
  <article class="card flex flex-col w-full">
    <img
      v-if="project.image"
      :src="project.image"
      alt=""
      class="mb-5 rounded-md border border-line-subtle"
      loading="lazy"
    >
    <p class="type-eyebrow mb-3">
      {{ t(`projects.categories.${project.category}`) }}
    </p>
    <h3 class="type-card-title">
      {{ project.title }}
    </h3>
    <p class="type-body-sm mt-2">
      {{ t(`projects.items.${project.id}.description`) }}
    </p>
    <ul v-if="project.tags.length" class="flex flex-wrap gap-2 mt-4">
      <li v-for="tag in project.tags" :key="tag" class="tag">
        {{ tag }}
      </li>
    </ul>
    <div v-if="project.github || project.demo" class="flex flex-wrap gap-x-5 mt-auto pt-5">
      <a
        v-if="project.github"
        :href="project.github"
        class="text-link type-body-sm inline-flex items-center gap-1 min-h-11"
        target="_blank"
        rel="noopener noreferrer"
      >
        {{ t('projects.view_source') }}
        <span class="i-mdi-arrow-top-right" aria-hidden="true" />
        <span class="sr-only">({{ t('contact.external') }})</span>
      </a>
      <a
        v-if="project.demo"
        :href="project.demo"
        class="text-link type-body-sm inline-flex items-center gap-1 min-h-11"
        target="_blank"
        rel="noopener noreferrer"
      >
        {{ t('projects.view_demo') }}
        <span class="i-mdi-arrow-top-right" aria-hidden="true" />
        <span class="sr-only">({{ t('contact.external') }})</span>
      </a>
    </div>
  </article>
</template>
