<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-database-cog',
  breadcrumbs: [
    { title: 'マスター管理', to: '/masters/admin' },
    { title: '取引先マスター', to: '/masters/suppliers' },
  ],
})

const searchKeyword = ref('')
const fetching = ref(false)
</script>

<template>
  <div class="flex justify-between items-center gap-2 mb-4">
    <div class="flex items-center gap-2">
      <v-btn color="primaryDark" to="/masters/suppliers/new">
        取引先マスター新規登録
        <v-icon class="ml-1">mdi-plus</v-icon>
      </v-btn>
      <ContainersSuppliersCsvDownload />
    </div>
  </div>

  <div class="mb-4">
    <ContainersSuppliersTable
      :fetching="fetching"
      :search-keyword="searchKeyword"
    />
  </div>
</template>
