<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()
</script>

<template>
  <section id="top" aria-labelledby="top-title" class="pt-20 pb-16 md:pt-32 md:pb-24">
    <div class="container-page">
      <p class="type-meta mb-6">
        ShowXD · {{ t('profile.location') }}
      </p>
      <h1 id="top-title" class="type-display">
        {{ t('profile.name') }}
      </h1>
      <p class="type-body-lg text-ink mt-4">
        {{ (tm('hero.taglines') as string[]).join(' · ') }}
      </p>
      <p class="type-body-lg reading-width mt-6">
        {{ t('hero.bio') }}
      </p>
      <div class="flex flex-wrap gap-3 mt-10">
        <a href="#work" class="btn-primary">{{ t('hero.cta_work') }}</a>
        <a href="#contact" class="btn-secondary">{{ t('hero.cta_contact') }}</a>
      </div>
    </div>
  </section>
</template>
