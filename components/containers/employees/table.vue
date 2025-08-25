<script setup lang="ts">
import type {
  employeeData,
  TableDisplayEmployee,
} from '@/components/containers/employees/types'

const fetching = defineModel<boolean>({
  default: false,
})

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
    departmentName: employee.departments.map((dept) => dept.abbreviation),
    remarks: employee.remarks,
    roleName: employee.role.name,
    status: employee.isActive ? '可' : '不可',
  }))
)

const BASE_PER_PAGE = 25

const router = useRouter()
const onClickRow = (id: number | string) => {
  router.push(`/masters/employees/${id}`)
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
