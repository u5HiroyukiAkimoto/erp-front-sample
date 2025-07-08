<script setup lang="ts">
import type { EmployeeData } from '@/components/containers/employees/edit/types'
// const snackbarStore = useSnackbarStore()

const route = useRoute()
const id = Number(route.params.id)
const isNewPage = computed(() => route.name === 'employees-new')
const isFetching = ref(false)

const formData = defineModel<EmployeeData>({
  default: {
    lastName: '',
    firstName: '',
    employeeNumber: '',
    email: '',
    departmentName: null,
    departmentNumber: null,
    authorityGroup: null,
  },
})

const onSubmit = async () => {
  console.log('submit')
}

const onClickCancel = () => {
  if (isNewPage.value) {
    navigateTo({ name: 'employees' })
    return
  }
  navigateTo({ name: 'employees-id', params: { id } })
}
</script>

<template>
  <UiLoading :is-fetching />
  <UiEmployeesEditForm
    v-model="formData"
    @submit="onSubmit"
    @cancel="onClickCancel"
  />
</template>
