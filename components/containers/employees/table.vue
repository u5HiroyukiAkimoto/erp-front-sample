<script setup lang="ts">
import type {
  UserData,
  TableDisplayUser,
} from '@/components/containers/employees/types'
import type { SearchUsers } from '@/components/containers/employees/types/search'

type Props = {
  fetching?: boolean
  searchConditions?: SearchUsers
}
const props = withDefaults(defineProps<Props>(), {
  fetching: false,
  searchConditions: () => ({
    fullName: '',
    email: '',
    authorityGroup: '',
  }),
})

type Emit = {
  'update:fetching': [value: boolean]
}

const emit = defineEmits<Emit>()

const { handleApiError } = useApiErrorHandling()
const { setSearchConditionsFromQuery } = useEmployeeSearchQuery()
const route = useRoute()

const employeeStore = useEmployeeStore()
const { employees } = storeToRefs(employeeStore)
const { fetchEmployees } = employeeStore

// 検索条件の初期化（URLクエリから復元）
const internalSearchConditions = ref<SearchUsers>({
  fullName: '',
  email: '',
  authorityGroup: '',
})

// コンポーネントマウント時にクエリパラメータから検索条件を復元し、データを取得
onMounted(async () => {
  setSearchConditionsFromQuery(route.query, internalSearchConditions)
  await fetchEmployeeList()
})

// 検索条件の変更を監視してAPIを呼び出す
watch(
  () => props.searchConditions,
  async (newConditions) => {
    if (newConditions) {
      internalSearchConditions.value = { ...newConditions }
      await fetchEmployeeList()
    }
  },
  { deep: true }
)

const fetchEmployeeList = async () => {
  emit('update:fetching', true)
  try {
    await fetchEmployees(internalSearchConditions.value)
  } catch (err) {
    handleApiError(err, '社員データの取得に失敗しました。')
  } finally {
    emit('update:fetching', false)
  }
}

const formattedItems = computed<TableDisplayUser[]>(() =>
  employees.value.map((employee: UserData) => ({
    id: employee.id,
    userNumber: employee.number,
    lastName: employee.last_name,
    firstName: employee.first_name,
    fullName: `${employee.last_name} ${employee.first_name}`,
    email: employee.email,
    departmentName: employee.departments.map((dept) => dept.name).join(', '),
    positionName: '役職名', // APIにpositionがないため仮の値
    authorityGroup: '権限グループ', // APIにauthorityGroupがないため仮の値
    status: employee.is_active ? '在籍' : '退職',
  }))
)

const BASE_PER_PAGE = 25

const router = useRouter()
const onClickRow = (id: number | string) => {
  router.push(`/employees/${id}`)
}
</script>

<template>
  <UiEmployeesTable
    :items="formattedItems"
    :per-page="BASE_PER_PAGE"
    :loading="fetching"
    @click="onClickRow"
  />
</template>
