<script setup lang="ts">
import type { Experience } from '@/types'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{ experience: Experience }>()

const { t, te, tm } = useI18n()

const itemKey = computed(() => `experience.items.${props.experience.id}`)
const descriptions = computed(() => tm(`${itemKey.value}.description`) as string[])
// Organization and period are optional until the owner confirms them.
const organizationKey = computed(() => `${itemKey.value}.organization`)
const periodKey = computed(() => `${itemKey.value}.period`)
</script>

<template>
  <li class="grid gap-x-8 gap-y-2 border-t border-line-subtle py-6 md:grid-cols-[180px_1fr]">
    <p class="type-meta">
      {{ t(`experience.types.${props.experience.type}`) }}
      <template v-if="te(periodKey)">
        · {{ t(periodKey) }}
      </template>
    </p>
    <div>
      <h3 class="type-card-title">
        {{ t(`${itemKey}.role`) }}
      </h3>
      <p v-if="te(organizationKey)" class="type-body-sm text-ink-secondary mt-1">
        {{ t(organizationKey) }}
      </p>
      <ul class="type-body-sm mt-4 space-y-2 reading-width list-disc pl-5 marker:text-ink-tertiary">
        <li v-for="(item, i) in descriptions" :key="i">
          {{ item }}
        </li>
      </ul>
      <ul v-if="props.experience.tags.length" class="flex flex-wrap gap-2 mt-4">
        <li v-for="tag in props.experience.tags" :key="tag" class="tag">
          {{ tag }}
        </li>
      </ul>
    </div>
  </li>
</template>
