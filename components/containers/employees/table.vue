<script setup lang="ts">
import type {
  employeeData,
  TableDisplayUser,
} from '@/components/containers/employees/types'

type Props = {
  fetching?: boolean
}
const { fetching } = defineProps<Props>()

const employeeStore = useEmployeeStore()
const { employees } = storeToRefs(employeeStore)

const formattedItems = computed<TableDisplayUser[]>(() =>
  employees.value.map((employee: employeeData) => ({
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
