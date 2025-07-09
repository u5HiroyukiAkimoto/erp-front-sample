<script setup lang="ts">
import type { UserData as UsersEditData } from '@/components/containers/users/edit/types'
// const snackbarStore = useSnackbarStore()

const route = useRoute()
const id = Number(route.params.id)
const isNewPage = computed(() => route.name === 'users-new')
const isFetching = ref(false)

const formData = defineModel<UsersEditData>({
  default: {
    lastName: '',
    firstName: '',
    userNumber: '',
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
    navigateTo({ name: 'users' })
    return
  }
  navigateTo({ name: 'users-id', params: { id } })
}
</script>

<template>
  <UiLoading :is-fetching />
  <UiAdministratorsRollsEditForm
    v-model="formData"
    @submit="onSubmit"
    @cancel="onClickCancel"
  />
</template>
