import { createI18n } from 'vue-i18n'
import en from '@/locales/en'
import zhTW from '@/locales/zh-TW'

const savedLocale = localStorage.getItem('locale') || 'en'
// CJK typography rules key off :lang(), so the document language must match from the first render.
document.documentElement.lang = savedLocale

export const i18n = createI18n({
  legacy: false,
  locale: savedLocale,
  fallbackLocale: 'en',
  messages: {
    en,
    'zh-TW': zhTW,
  },
})
