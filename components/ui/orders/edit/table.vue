<script setup lang="ts">
export type CommonItem = {
  orderId: string
  siteId: string
  constructionName: string
}

type Props = {
  isEditable?: boolean
}

// type Emit = {
//   click: [item: Item]
// }

const commonItems = defineModel<CommonItem>('commonItems', {
  default: () => ({
    orderId: '',
    siteId: '',
    constructionName: '',
  }),
})

const { isEditable } = defineProps<Props>()
// const emit = defineEmits<Emit>()
</script>

<template>
  <div class="flex-col lg:grid lg:grid-cols-2">
    <UiFormRowTextField
      v-model="commonItems.orderId"
      :is-editable
      :required="isEditable"
      label="オーダーID"
      tooltip="オーダーIDを入力"
      placeholder="例: 123456"
      class="lg:border-l border-t lg:border-r lg:border-b"
    />
    <UiFormRowTextField
      v-model="commonItems.siteId"
      :is-editable
      :required="isEditable"
      label="サイトID"
      tooltip="サイトIDを入力"
      placeholder="例: 123456"
      class="border-b lg:border-r border-t"
    />
    <UiFormRowTextField
      v-model="commonItems.constructionName"
      :is-editable
      :required="isEditable"
      label="工事名"
      tooltip="工事名を入力"
      placeholder="例: 123456"
      class="border-b lg:border-r lg:border-l"
    />
  </div>
</template>
