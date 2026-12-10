<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-line-subtle py-8">
    <div class="container-page flex flex-col gap-1 sm:flex-row sm:justify-between type-caption text-ink-tertiary">
      <p>&copy; {{ currentYear }} {{ t('profile.name') }} (ShowXD)</p>
      <p>{{ t('footer.built_with') }}</p>
    </div>
  </footer>
</template>
