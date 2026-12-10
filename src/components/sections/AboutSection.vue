<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import SectionWrapper from '@/components/common/SectionWrapper.vue'
import { socialLinks } from '@/data/social'

const { t } = useI18n()
</script>

<template>
  <SectionWrapper
    id="about"
    :title="t('about.title')"
    :subtitle="t('about.subtitle')"
  >
    <div class="about-content">
      <h3 class="about-subtitle">
        {{ t('about.who_am_i') }}
      </h3>
      <p class="about-bio">
        {{ t('hero.bio') }}
      </p>

      <div class="detail-item">
        <span class="i-mdi-map-marker-outline text-accent-cyan mr-2" />
        <span>{{ t('profile.location') }}</span>
      </div>

      <div class="about-socials">
        <a
          v-for="link in socialLinks"
          :key="link.name"
          :href="link.url"
          :aria-label="link.name"
          class="social-btn glass-card"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span :class="link.icon" class="text-lg" />
        </a>
      </div>
    </div>
  </SectionWrapper>
</template>

<style scoped>
.about-content {
  max-width: 48rem;
}

.about-subtitle {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: 1rem;
}

.about-bio {
  color: var(--color-text-secondary);
  line-height: 1.9;
  margin-bottom: 1.5rem;
  font-size: 1.025rem;
}

.detail-item {
  display: flex;
  align-items: center;
  color: var(--color-text-secondary);
  font-size: 0.95rem;
  margin-bottom: 1.5rem;
}

.about-socials {
  display: flex;
  gap: 0.75rem;
}

.social-btn {
  width: 42px;
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 0.75rem !important;
  color: var(--color-text-secondary);
  transition: color 0.2s ease, transform 0.2s ease;
  padding: 0 !important;
}

.social-btn:hover {
  color: var(--color-primary);
  transform: translateY(-3px);
}
</style>
