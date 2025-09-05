export default defineNuxtConfig({
  ssr: false,
  app: {
    head: {
      title: 'MTI社内管理システム',
      meta: [{ name: 'robots', content: 'noindex, nofollow' }],
    },
  },
  runtimeConfig: {
    public: {
      config: {
        environment: process.env.NODE_ENV || 'development',
        baseURL: process.env.NUXT_PUBLIC_API_BASE || '',
      },
      awsRegion: process.env.NUXT_PUBLIC_AWS_REGION || 'ap-northeast-1',
      cognitoClientId: process.env.NUXT_PUBLIC_COGNITO_CLIENT_ID || '',
    },
  },
  modules: [
    '@pinia/nuxt',
    '@nuxtjs/tailwindcss',
    '@nuxt/test-utils/module',
    '@nuxt/eslint',
    'vuetify-nuxt-module',
  ],
  imports: {
    dirs: ['./composables/**', './utils/**', './types/**'],
  },
  devtools: { enabled: true },
  css: [
    '@fortawesome/fontawesome-svg-core/styles.css',
    '@vuepic/vue-datepicker/dist/main.css',
  ],
  vuetify: {
    moduleOptions: {
      /**
       * https://nuxt.vuetifyjs.com/guide/
       * module specific options
       */
    },
    vuetifyOptions: './vuetify.config.ts',
  },
  compatibilityDate: '2024-11-01',
  pinia: {
    storesDirs: ['./stores/**'],
  },
  telemetry: false,
  sourcemap: { client: 'hidden' },
  vite: {
    server: {
      proxy: {
        '/api': {
          target:
            'https://ripsrxqhz3.execute-api.ap-northeast-1.amazonaws.com/prod',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
    },
  },
  hooks: {
    ready: () => {
      // envの値を確認するために追加
      console.log('====================')
      console.log(process.env)
      console.log('====================')
    },
  },
})
