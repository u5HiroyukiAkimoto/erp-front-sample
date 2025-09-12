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
  if (
    env === 'production' &&
    window.location.hostname === 'stg-erpsys.mediatec-isshin.co.jp'
  ) {
    return 'ステージング環境'
  }
  if (env === 'production') {
    return '本番環境'
  }
  return '開発環境'
})
</script>

<template>
  <v-alert type="info" class="mb-4">
    <div>現在は{{ currentEnvironmentText }}です。</div>
  </v-alert>
</template>
