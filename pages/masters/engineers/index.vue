<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-database-cog',
  breadcrumbs: [
    {
      title: 'マスター管理',
      to: '/masters/admin',
    },
    {
      title: '技術者マスター',
      to: '/masters/engineers',
    },
  ],
})

const fetching = ref(false)
</script>
<template>
  <div class="flex justify-end items-center gap-2 mb-4">
    <v-btn color="primaryDark" to="/masters/engineers/new">
      技術者マスター新規登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
    <ContainersEngineersCsvDownload />
  </div>

  <div class="mb-4">
    <ContainersEngineersTable :fetching="fetching" />
  </div>
</template>
