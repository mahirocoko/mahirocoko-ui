import { defineI18n } from 'fumadocs-core/i18n'

const docsI18n = defineI18n({
  defaultLanguage: 'th',
  fallbackLanguage: 'th',
  hideLocale: 'default-locale',
  languages: ['th', 'en'],
})

export { docsI18n }
