<script setup lang="ts">
// 後に削除される型宣言
export type Item = {
  projectId: string
  department: string
  orderId: string
  siteId: string
  projectName: string
  constructionName: string
  constructionStatus: string
  isSbRelated: boolean | null
}
const formData = defineModel<Item>({
  default: {
    projectId: '',
    department: '',
    orderId: '',
    projectName: '',
    siteId: '',
    constructionName: '',
    constructionStatus: '',
    isSbRelated: null,
  },
})

const onSubmit = async () => {}

const onClickCancel = () => {
  navigateTo('/orders')
}
const route = useRoute()
const onClickToEditPage = () => {
  navigateTo(`/orders/${route.params.id}/edit`)
}
const onClickDelete = () => {
  showError('削除機能はまだ実装されていません')
}

const isIndexPage = computed(() => route.name === 'orders-id')

const orderEditStore = useOrderEditStore()
const { order } = storeToRefs(orderEditStore)





</script>

<template>
  <template v-if="isIndexPage">
    <UiOrdersEditDisplay :items="order" @to-edit-page="onClickToEditPage" />
  </template>

  <template v-else>
    <UiOrdersEditForm
      v-model="formData"
      :is-editable="true"
      @submit="onSubmit"
      @cancel="onClickCancel"
      @to-edit-page="onClickToEditPage"
      @delete="onClickDelete"
    />
  </template>
</template>
