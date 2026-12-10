<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import TheFooter from '@/components/footer/TheFooter.vue'
import TheNavbar from '@/components/navigation/TheNavbar.vue'
import BeyondCodeSection from '@/components/sections/BeyondCodeSection.vue'
import ContactSection from '@/components/sections/ContactSection.vue'
import ExperienceSection from '@/components/sections/ExperienceSection.vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import PrinciplesSection from '@/components/sections/PrinciplesSection.vue'
import ProjectsSection from '@/components/sections/ProjectsSection.vue'
import SkillsSection from '@/components/sections/SkillsSection.vue'

const { t } = useI18n()
</script>

<template>
  <a href="#main-content" class="skip-link">{{ t('nav.skip_to_content') }}</a>
  <TheNavbar />
  <main id="main-content" tabindex="-1">
    <HeroSection />
    <PrinciplesSection />
    <ProjectsSection />
    <ExperienceSection />
    <SkillsSection />
    <BeyondCodeSection />
    <ContactSection />
  </main>
  <TheFooter />
</template>

<style scoped>
/* Hidden until keyboard focus, then shown above the navigation. */
.skip-link {
  position: fixed;
  top: 8px;
  left: 8px;
  z-index: var(--z-skip-link);
  padding: 10px 16px;
  border-radius: var(--radius-md);
  background: var(--color-accent);
  color: var(--color-accent-contrast);
  font-weight: 500;
  transform: translateY(-200%);
}

.skip-link:focus {
  transform: none;
}
</style>
