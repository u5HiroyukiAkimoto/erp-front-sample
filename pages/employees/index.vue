<script setup lang="ts">
import type { SearchUsers } from '@/components/containers/employees/types/search'

definePageMeta({
  pageIcon: 'mdi-clipboard-account',
  breadcrumbs: [
    {
      title: 'ユーザー管理',
      to: '/employees',
    },
  ],
})

const fetching = ref(false)
const searchConditions = ref<SearchUsers>({
  fullName: '',
  email: '',
  authorityGroup: '',
})

const onSearch = (conditions: SearchUsers) => {
  searchConditions.value = { ...conditions }
}
</script>
<template>
  <div class="flex justify-end items-center gap-2 mb-4">
    <v-btn color="primaryDark" to="/employees/new">
      個別登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
  </div>

  <div class="mb-4">
    <ContainersEmployeesSearch v-model="fetching" @search="onSearch" />
  </div>
  <div class="mb-4">
    <ContainersEmployeesTable
      v-model:fetching="fetching"
      :search-conditions="searchConditions"
    />
  </div>
</template>
