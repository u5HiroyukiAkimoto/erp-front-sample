import { defineVuetifyConfiguration } from 'vuetify-nuxt-module/custom-configuration'

export default defineVuetifyConfiguration({
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        colors: {
          primary: '#0360C3',
          secondary: '##CFE4FC',
        },
      },
    },
  },
  defaults: {},
})
