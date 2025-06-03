import { defineVuetifyConfiguration } from 'vuetify-nuxt-module/custom-configuration'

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
      ja: {
        input: {
          prependAction: '前に追加',
          appendAction: '後に追加',
          clear: 'クリア',
        },
        datePicker: {
          title: '日付選択',
          header: '日付選択',
          prevMonthAriaLabel: '前月',
          nextMonthAriaLabel: '翌月',
          prevYearAriaLabel: '前年',
          nextYearAriaLabel: '翌年',
        },
        confirmEdit: {
          cancel: 'キャンセル',
          ok: '確定',
        },
        open: '開く',
        close: '閉じる',
      },
    },
  },
  localeMessages: ['zhHans', 'pl'],
  defaults: {},
})
