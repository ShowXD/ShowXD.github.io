<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import SectionWrapper from '@/components/common/SectionWrapper.vue'
import { skills, skillCategories, exploringTopics } from '@/data/skills'

const { t } = useI18n()
const activeCategory = ref<string>('all')

const filteredSkills = computed(() =>
  activeCategory.value === 'all'
    ? skills
    : skills.filter(s => s.category === activeCategory.value),
)
</script>

<template>
  <SectionWrapper
    id="skills"
    :title="t('skills.title')"
    :subtitle="t('skills.subtitle')"
    dark
  >
    <div class="skill-filters">
      <button
        v-for="cat in skillCategories"
        :key="cat.key"
        class="filter-btn"
        :class="{ active: activeCategory === cat.key }"
        :aria-pressed="activeCategory === cat.key"
        @click="activeCategory = cat.key"
      >
        {{ t(`skills.categories.${cat.key}`) }}
      </button>
    </div>

    <Transition name="fade" mode="out-in">
      <ul :key="activeCategory" class="skills-list">
        <li
          v-for="skill in filteredSkills"
          :key="skill.name"
          class="skill-item"
        >
          {{ skill.name }}
        </li>
      </ul>
    </Transition>

    <div class="exploring">
      <h3 class="exploring-title">
        {{ t('skills.exploring_title') }}
      </h3>
      <p class="exploring-note">
        {{ t('skills.exploring_note') }}
      </p>
      <ul class="skills-list">
        <li
          v-for="topic in exploringTopics"
          :key="topic"
          class="skill-item is-exploring"
        >
          {{ topic }}
        </li>
      </ul>
    </div>
  </SectionWrapper>
</template>

<style scoped>
.skill-filters {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-bottom: 2.5rem;
}

.filter-btn {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: var(--color-text-secondary);
  padding: 0.4rem 1.25rem;
  border-radius: 2rem;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  font-family: 'Inter', sans-serif;
  transition: all 0.2s ease;
}

.filter-btn:hover {
  border-color: rgba(108, 99, 255, 0.4);
  color: var(--color-text-primary);
}

.filter-btn.active {
  background: rgba(108, 99, 255, 0.15);
  border-color: rgba(108, 99, 255, 0.5);
  color: var(--color-primary);
}

.skills-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.skill-item {
  padding: 0.5rem 1rem;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 0.5rem;
  background: rgba(255, 255, 255, 0.03);
  color: var(--color-text-primary);
  font-size: 0.9rem;
  font-weight: 500;
}

.skill-item.is-exploring {
  border-style: dashed;
  color: var(--color-text-secondary);
}

.exploring {
  margin-top: 3rem;
}

.exploring-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: 0.25rem;
}

.exploring-note {
  color: var(--color-text-secondary);
  font-size: 0.9rem;
  margin-bottom: 1rem;
}
</style>
