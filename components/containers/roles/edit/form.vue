<script setup lang="ts">
import type { RoleGroupData as RoleGroupEditData } from '~/components/containers/roles/edit/types'
// const snackbarStore = useSnackbarStore()

const route = useRoute()
const id = Number(route.params.id)
const isNewPage = computed(() => route.name === 'administrators-roles-new')
const isFetching = ref(false)

const formData = defineModel<RoleGroupEditData>({
  default: {
    id: null,
    role: '',
    hasRole: [],
  },
})

const onSubmit = async () => {
  console.log('submit')
}

const onClickCancel = () => {
  if (isNewPage.value) {
    navigateTo({ name: 'administrators-roles' })
    return
  }
  navigateTo({ name: 'administrators-roles-id', params: { id } })
}
</script>

<template>
  <UiLoading :is-fetching />
  <UiRolesEditForm
    v-model="formData"
    @submit="onSubmit"
    @cancel="onClickCancel"
  />
</template>
