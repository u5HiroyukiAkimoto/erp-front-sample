<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-database-cog',
  breadcrumbs: [
    {
      title: 'マスター管理',
      to: '/masters',
    },
    {
      title: '取引先マスター',
      to: '/masters/suppliers',
    },
  ],
})

const fetching = ref(false)
</script>
<template>
  <div class="flex justify-end items-center gap-2 mb-4">
    <v-btn color="primaryDark" to="/masters/suppliers/new">
      取引先マスター新規登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
  </div>

  <div class="mb-4">
    <ContainersSuppliersTable :fetching="fetching" />
  </div>
  <div class="flex justify-end">
    <ContainersSuppliersCsvDownload />
  </div>
</template>
