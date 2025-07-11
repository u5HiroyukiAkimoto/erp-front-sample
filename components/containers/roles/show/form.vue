<script setup lang="ts">
const route = useRoute()
const roleId = Number(route.params.id)

const items = {
  id: roleId,
  role: '役員／部門長',
  hasRole: ['cash', 'order', 'report', 'progress', 'storage', 'stockImport'],
}

const isFetching = ref(false)

const onClickToEditPage = () => {
  navigateTo(`/administrators/roles/${roleId}/edit`)
}
const onClickDelete = () => {
  console.log('delete')
}
</script>

<template>
  <UiLoading :is-fetching="isFetching" />
  <UiRolesShowDisplay
    :items
    @to-edit-page="onClickToEditPage"
    @delete="onClickDelete"
  />
</template>
