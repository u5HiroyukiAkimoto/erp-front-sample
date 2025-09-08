<script setup lang="ts">
definePageMeta({
  breadcrumbs: [
    {
      title: 'ダッシュボード',
      to: '/',
    },
  ],
})

const env = useRuntimeConfig().public.config.environment
const currentEnvironmentText = computed(() => {
  switch (env) {
    case 'development':
      return '開発環境'
    case 'staging':
      return 'ステージング環境'
    case 'production':
      return '本番環境'
    default:
      return '不明な環境'
  }
})
</script>

<template>
  <v-alert type="info" class="mb-4">
    <div>現在は{{ currentEnvironmentText }}です。</div>
  </v-alert>
</template>
