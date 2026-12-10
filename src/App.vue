<script setup lang="ts">
import { watchEffect } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterView } from 'vue-router'

const { t, locale } = useI18n()

// index.html carries the English defaults for crawlers; keep them in step with the active locale.
watchEffect(() => {
  document.documentElement.lang = locale.value
  document.title = t('meta.title')
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'))
})
</script>

<template>
  <RouterView />
</template>
