<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-database-cog',
  breadcrumbs: [
    {
      title: 'マスター管理',
      to: '/masters',
    },
    {
      title: 'プロジェクトマスター',
      to: '/masters/projects',
    },
  ],
})

const fetching = ref(false)
</script>
<template>
  <div class="flex justify-end items-center gap-2 mb-4">
    <v-btn color="primaryDark" to="/masters/projects/new">
      プロジェクトマスター新規登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
  </div>

  <div class="mb-4">
    <ContainersProjectsTable :fetching="fetching" />
  </div>
  <div class="flex justify-end">
    <ContainersProjectsCsvDownload />
  </div>
</template>
