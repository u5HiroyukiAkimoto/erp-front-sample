<script setup lang="ts">
const isFetching = ref(false)

const department = ref({
  code: 0,
  name: '',
  abbreviation: '',
})

const onSubmit = async () => {
  console.log('submit')
}

const onClickCancel = () => {
  navigateTo({ name: 'masters-departments' })
}

const onClickDelete = async () => {
  console.log('delete')
}
</script>

<template>
  <UiLoading :is-fetching />
  <UiDepartmentsEditForm
    v-model="department"
    @submit="onSubmit"
    @cancel="onClickCancel"
    @delete="onClickDelete"
  />
</template>
