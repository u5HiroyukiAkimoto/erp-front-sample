<script setup lang="ts">
import type { SearchEmployees } from '@/components/containers/employees/types/search'

definePageMeta({
  pageIcon: 'mdi-database-cog',
  breadcrumbs: [
    {
      title: 'マスター管理',
      to: '/masters/admin',
    },
    {
      title: '社員一覧',
      to: '/masters/employees',
    },
  ],
})

const { handleApiError } = useApiErrorHandling()
const { setSearchConditionsFromQuery } = useEmployeeSearchQuery()
const route = useRoute()

const employeeStore = useEmployeeStore()
const { fetchEmployees } = employeeStore

// 初期データ取得用の検索条件
const initialSearchConditions = ref<SearchEmployees>({
  departmentId: null,
  lastName: '',
  firstName: '',
  email: '',
  roleId: null,
  remarks: '',
})

const fetching = ref(false)
onMounted(async () => {
  setSearchConditionsFromQuery(route.query, initialSearchConditions)
  fetching.value = true
  await fetchInitialData()
  fetching.value = false
})

const fetchInitialData = async () => {
  try {
    await fetchEmployees(initialSearchConditions.value)
  } catch (err) {
    handleApiError(err, '社員データの取得に失敗しました。')
  }
}
</script>
<template>
  <div class="flex justify-end items-center gap-2 mb-4">
    <v-btn color="primaryDark" to="/masters/employees/new">
      個別登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
  </div>

  <div class="mb-4">
    <ContainersEmployeesSearch v-model="fetching" />
  </div>
  <div class="mb-4">
    <ContainersEmployeesTable v-model="fetching" />
  </div>
</template>
