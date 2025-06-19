<script setup lang="ts">
type Props = {
  isEditable: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isEditable: true,
})
const { isEditable } = toRefs(props)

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
</script>

<template>
  <UiOrdersForm
    v-model="formData"
    :is-editable="isEditable"
    @submit="onSubmit"
    @cancel="onClickCancel"
    @to-edit-page="onClickToEditPage"
    @delete="onClickDelete"
  />
</template>
