<script setup lang="ts">
import { AUTHORITY_GROUP_OPTIONS } from '@/constants/employees'
import type { SearchEmployees } from '@/components/containers/employees/types/search'

const { handleApiError } = useApiErrorHandling()
const { buildQueryParams, setSearchConditionsFromQuery } =
  useEmployeeSearchQuery()
const route = useRoute()

const fetching = defineModel<boolean>({ default: false })

const employeeStore = useEmployeeStore()
const { fetchEmployees } = employeeStore

const departmentStore = useDepartmentStore()
const { fetchDepartments } = departmentStore
const { departments } = storeToRefs(departmentStore)

const searchEmployees = ref<SearchEmployees>({
  departmentId: null,
  lastName: '',
  firstName: '',
  email: '',
  roleId: null,
  remarks: '',
})

onMounted(async () => {
  setSearchConditionsFromQuery(route.query, searchEmployees)
  try {
    fetching.value = true
    await fetchDepartments()
  } catch (error) {
    handleApiError(error, '部門データの取得に失敗しました。')
  } finally {
    fetching.value = false
  }
})

const onSearch = async () => {
  try {
    const router = useRouter()
    const queryString = buildQueryParams(searchEmployees.value)

    const query = queryString
      ? Object.fromEntries(new URLSearchParams(queryString))
      : {}

    router.push({
      query,
    })
    await fetchEmployees(searchEmployees.value)
  } catch (err) {
    handleApiError(err, '社員データの検索に失敗しました。')
  }
}

const roleGroupOptions = computed(() => {
  return AUTHORITY_GROUP_OPTIONS.map((option) => ({
    label: option.label,
    value: option.value,
  }))
})

const departmentOptions = computed(() => {
  return departments.value.map((dept) => ({
    value: dept.id,
    title: dept.name,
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

    <UiEmployeesSearch
      v-model="searchEmployees"
      :role-group-options="roleGroupOptions"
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
