<script setup lang="ts">
const route = useRoute()
const employeeId = Number(route.params.id)

const items = {
  id: employeeId,
  lastName: '山田',
  firstName: '太郎',
  employeeNumber: '123',
  email: 'yamada@mail.com',
  departmentName: 1,
  departmentNumber: 11,
  authorityGroup: 1,
}

const isFetching = ref(false)

const onClickToEditPage = () => {
  navigateTo(`/employees/${employeeId}/edit`)
}
</script>

<template>
  <UiLoading :is-fetching="isFetching" />
  <UiEmployeesShowDisplay :items @to-edit-page="onClickToEditPage" />
</template>
