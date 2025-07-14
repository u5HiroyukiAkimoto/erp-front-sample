<script setup lang="ts">
const route = useRoute()
const id = Number(route.params.id)
const isNewPage = computed(() => route.name === 'administrators-roles-new')
const isFetching = ref(false)

const editRoleStore = useEditRoleStore()
const { role } = storeToRefs(editRoleStore)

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
  <UiRolesEditForm v-model="role" @submit="onSubmit" @cancel="onClickCancel" />
</template>
