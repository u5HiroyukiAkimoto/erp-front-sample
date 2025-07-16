<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-database-cog',
  breadcrumbs: [
    {
      title: 'マスター管理',
      to: '/masters/admin',
    },
    {
      title: 'サイトマスター',
      to: '/masters/sites',
    },
  ],
})

const fetching = ref(false)
</script>
<template>
  <div class="flex justify-end items-center gap-2 mb-4">
    <v-btn color="primaryDark" to="/masters/sites/new">
      サイトマスター新規登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
    <ContainersSitesCsvDownload />
  </div>

  <div class="mb-4">
    <ContainersSitesTable :fetching="fetching" />
  </div>
</template>
