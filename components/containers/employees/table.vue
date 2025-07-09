<script setup lang="ts">
import type {
  employeeData,
  TableDisplayEmployee,
} from '@/components/containers/employees/types'

type Props = {
  fetching?: boolean
}
const { fetching } = defineProps<Props>()

const employeeStore = useEmployeeStore()
const { employees } = storeToRefs(employeeStore)

const formattedItems = computed<TableDisplayEmployee[]>(() =>
  employees.value.map((employee: employeeData) => ({
    id: employee.id,
    employeeNumber: employee.number,
    lastName: employee.lastName,
    firstName: employee.firstName,
    fullName: `${employee.lastName} ${employee.firstName}`,
    email: employee.email,
    departmentName: employee.departments.map((dept) => dept.name),
    positionName: '役職名', // FIXME: APIにpositionがないため仮の値
    authorityGroup: '権限グループ', // FIXME: APIにauthorityGroupがないため仮の値
    status: employee.isActive ? '在籍' : '退職',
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
