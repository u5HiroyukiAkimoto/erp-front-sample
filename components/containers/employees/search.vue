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

const searchEmployees = ref<SearchEmployees>({
  departmentName: '',
  fullName: '',
  email: '',
  authorityGroup: '',
})

// コンポーネントマウント時にURLクエリパラメータから検索条件を復元
onMounted(() => {
  setSearchConditionsFromQuery(route.query, searchEmployees)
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

const authorityGroupOptions = computed(() => {
  return AUTHORITY_GROUP_OPTIONS.map((option) => ({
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

    <UiEmployeesSearch
      v-model="searchEmployees"
      :authority-group-options="authorityGroupOptions"
      @submit="onSearch"
    />
  </div>
</template>

<style scoped>
:deep(.v-input__details) {
  display: none;
}
</style>
