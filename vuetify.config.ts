import { defineVuetifyConfiguration } from 'vuetify-nuxt-module/custom-configuration'
import ja from './locales/ja'

export default defineVuetifyConfiguration({
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        colors: {
          primary: '#CFE4FC',
          primaryDark: '#0360C3',
          primaryLight: '#E0EEFD',
          dangerLight: '#FDE5E5',
          danger: '#FF0000',
          gray: '#707070',
          grayLight: '#F2F2F2',
        },
      },
    },
  },
  locale: {
    locale: 'ja',
    fallback: 'en',
    messages: {
      ja,
    },
  },
  localeMessages: ['zhHans', 'pl'],
  defaults: {
    VTextField: {
      variant: 'outlined',
      density: 'compact',
    },
    VSelect: {
      variant: 'outlined',
      density: 'compact',
    },
    VCheckbox: {
      variant: 'outlined',
      density: 'compact',
    },
    VDataTable: {
      variant: 'outlined',
      density: 'compact',
      multiSort: true,
      fixedHeader: true,
      hover: true,
      hideDefaultFooter: true,
      noDataText: 'データがありません',
      align: 'center',
      class: 'whitespace-nowrap',
      headerProps: { class: 'text-nowrap' },
    },
  },
})
