<script setup lang="ts">
const route = useRoute()
const id = Number(route.params.id)
// const isNewPage = computed(() => route.name === 'masters-departments-new')
const fetching = ref(false)

onMounted(async () => {
  fetching.value = true
  await getDepartmentById(id)
  fetching.value = false
})

const departmentEditStore = useDepartmentEditStore()
const { getDepartmentById } = departmentEditStore
const { department } = storeToRefs(departmentEditStore)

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
  <UiLoading :is-fetching="fetching" />
  <UiDepartmentsEditForm
    v-model="department"
    @submit="onSubmit"
    @cancel="onClickCancel"
    @delete="onClickDelete"
  />
</template>
