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
          secondary: '#CFE4FC',
        },
      },
    },
  },
  defaults: {},
})
