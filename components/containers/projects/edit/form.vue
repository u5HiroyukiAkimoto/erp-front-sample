<script setup lang="ts">
// const route = useRoute()
// const id = Number(route.params.id)
// const isNewPage = computed(() => route.name === 'masters-projects-new')
const isFetching = ref(false)

const project = ref({
  code: '',
  name: '',
  gross_profit_margin: 0,
  operating_profit_margin: 0,
})

const onSubmit = async () => {
  console.log('submit')
}

const onClickCancel = () => {
  navigateTo({ name: 'masters-projects' })
}

const onClickDelete = async () => {
  console.log('delete')
}
</script>

<template>
  <UiLoading :is-fetching />
  <UiProjectsEditForm
    v-model="project"
    @submit="onSubmit"
    @cancel="onClickCancel"
    @delete="onClickDelete"
  />
</template>
