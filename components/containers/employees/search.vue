<script setup lang="ts">
import { AUTHORITY_GROUP_OPTIONS } from '@/constants/employees'
import type { SearchEmployees } from '@/components/containers/employees/types/search'

type Props = {
  modelValue?: boolean
}

type Emit = {
  'update:modelValue': [value: boolean]
}

defineProps<Props>()

const emit = defineEmits<Emit>()

const { handleApiError } = useApiErrorHandling()
const { buildQueryParams, setSearchConditionsFromQuery } =
  useEmployeeSearchQuery()
const route = useRoute()

const employeeStore = useEmployeeStore()
const { fetchEmployees } = employeeStore

// 部門データの取得（他のストアと同様の実装を想定）
// 実際の実装では適切なストアを使用してください
const departments = ref<Array<{ id: number; name: string }>>([])

// 部門データを取得する関数（実際のAPIに合わせて実装してください）
const fetchDepartments = async () => {
  try {
    // ここで実際の部門データを取得
    // 例: const response = await $fetch('/api/departments')
    // departments.value = response.data

    // 仮のデータ（実際の実装時は削除してください）
    departments.value = [
      { id: 1, name: '営業部' },
      { id: 2, name: '開発部' },
      { id: 3, name: '総務部' },
      { id: 4, name: '人事部' },
    ]
  } catch (error) {
    console.error('部門データの取得に失敗しました:', error)
  }
}

const searchEmployees = ref<SearchEmployees>({
  departmentId: null,
  lastName: '',
  firstName: '',
  email: '',
  roleId: null,
  remarks: '',
})

// コンポーネントマウント時にURLクエリパラメータから検索条件を復元
onMounted(async () => {
  setSearchConditionsFromQuery(route.query, searchEmployees)
  await fetchDepartments() // 部門データの取得
})

const onSearch = async () => {
  emit('update:modelValue', true)
  try {
    // URLクエリパラメータを更新
    const router = useRouter()
    const queryString = buildQueryParams(searchEmployees.value)

    const query = queryString
      ? Object.fromEntries(new URLSearchParams(queryString))
      : {}

    router.push({
      query,
    })

    // 直接storeのfetchメソッドを呼び出し
    await fetchEmployees(searchEmployees.value)
  } catch (err) {
    handleApiError(err, '社員データの検索に失敗しました。')
  } finally {
    emit('update:modelValue', false)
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
