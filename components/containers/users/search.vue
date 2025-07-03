<script setup lang="ts">
import { DEPARTMENT_OPTIONS } from '@/constants/users'
import type { SearchUsers } from '@/components/containers/users/types/search'

const SearchUsers = ref<SearchUsers>({
  number: '',
  lastName: '',
  firstName: '',
  email: '',
  departmentId: '',
})

const onSearch = async () => {}

const departmentOptions = computed(() => {
  return DEPARTMENT_OPTIONS.map((option) => ({
    label: option.label,
    value: option.value,
  }))
})
</script>

<template>
  <div class="p-4 bg-primary-light">
    <div class="flex justify-between items-center mb-4">
      <div class="flex items-center py-3">
        <v-icon class="mr-5">mdi-magnify</v-icon>
        <p class="text-sm font-bold">ユーザー検索</p>
      </div>
    </div>

    <UiUsersSearch
      v-model="SearchUsers"
      :department-options="departmentOptions"
      @submit="onSearch"
    />
  </div>
</template>

<style scoped>
:deep(.v-input__details) {
  display: none;
}
</style>
