<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-database-cog',
  breadcrumbs: [
    {
      title: 'マスター管理',
      to: '/masters/admin',
    },
    {
      title: '拠点マスター',
      to: '/masters/locations',
    },
  ],
})

const fetching = ref(false)
</script>
<template>
  <div class="flex justify-end items-center gap-2 mb-4">
    <v-btn color="primaryDark" to="/masters/locations/new">
      拠点マスター新規登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
    <ContainersLocationsCsvDownload />
  </div>

  <div class="mb-4">
    <ContainersLocationsTable :fetching="fetching" />
  </div>
</template>
