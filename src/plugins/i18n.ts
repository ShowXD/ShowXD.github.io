import { createI18n } from 'vue-i18n'
import en from '@/locales/en'
import zhTW from '@/locales/zh-TW'

const supportedLocales = ['en', 'zh-TW']
const storedLocale = localStorage.getItem('locale')
const savedLocale = storedLocale && supportedLocales.includes(storedLocale) ? storedLocale : 'en'

export const i18n = createI18n({
  legacy: false,
  locale: savedLocale,
  fallbackLocale: 'en',
  messages: {
    en,
    'zh-TW': zhTW,
  },
})
