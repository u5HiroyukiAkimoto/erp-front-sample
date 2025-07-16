<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-database-cog',
  breadcrumbs: [
    {
      title: 'マスター管理',
      to: '/masters',
    },
    {
      title: '建設業種マスター',
      to: '/masters/industries',
    },
  ],
})

const fetching = ref(false)
</script>
<template>
  <div class="flex justify-end items-center gap-2 mb-4">
    <v-btn color="primaryDark" to="/masters/industries/new">
      建設業種マスター新規登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
  </div>

  <div class="mb-4">
    <ContainersIndustriesTable :fetching="fetching" />
  </div>
  <div class="flex justify-end">
    <ContainersIndustriesCsvDownload />
  </div>
</template>
