<script setup lang="ts">
// const route = useRoute()
// const id = Number(route.params.id)
// const isNewPage = computed(() => route.name === 'masters-industries-new')
const isFetching = ref(false)

const industrie = ref({
  code: 0,
  name: '',
  abbreviation: '',
})

const onSubmit = async () => {
  console.log('submit')
}

const onClickCancel = () => {
  navigateTo({ name: 'masters-industries' })
}

const onClickDelete = async () => {
  console.log('delete')
}
</script>

<template>
  <UiLoading :is-fetching />
  <UiIndustriesEditForm
    v-model="industrie"
    @submit="onSubmit"
    @cancel="onClickCancel"
    @delete="onClickDelete"
  />
</template>
