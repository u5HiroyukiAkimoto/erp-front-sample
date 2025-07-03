<script setup lang="ts">
// const snackbarStore = useSnackbarStore()

const route = useRoute()
const id = Number(route.params.id)
const isNewPage = computed(() => route.name === 'users-new')
const isFetching = ref(false)

// 後に削除される型宣言
export type Item = {
  number: number
  lastName: string
  firstName: string
  email: string
  departmentId: number
}
const formData = defineModel<Item>({
  default: {
    number: '',
    lastName: '',
    firstName: '',
    email: '',
    departmentId: '',
  },
})

const onSubmit = async () => {
  console.log('submit')
}

const onClickCancel = () => {
  if (isNewPage.value) {
    navigateTo({ name: 'users' })
    return
  }
  navigateTo({ name: 'users-id', params: { id } })
}
</script>

<template>
  <UiLoading :is-fetching />
  <UiUsersEditForm
    v-model="formData"
    @submit="onSubmit"
    @cancel="onClickCancel"
  />
</template>
