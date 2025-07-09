<script setup lang="ts">
const route = useRoute()
const rollId = Number(route.params.id)

const items = {
  id: rollId,
  role: '役員／部門長',
  hasRole: ['cash', 'order', 'report', 'progress', 'storage', 'stockImport'],
}

const isFetching = ref(false)

const onClickToEditPage = () => {
  navigateTo(`/administrators/rolls/${rollId}/edit`)
}
const onClickDelete = () => {
  console.log('delete')
}
</script>

<template>
  <UiLoading :is-fetching="isFetching" />
  <UiAdministratorsRollsShowDisplay
    :items
    @to-edit-page="onClickToEditPage"
    @delete="onClickDelete"
  />
</template>
