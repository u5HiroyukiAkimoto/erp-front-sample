<script setup lang="ts">
// 後に削除される型宣言
export type Item = {
  orderId: string
  department: string
  siteId: string
  projectId: string
  projectName: string
  constructionName: string
  constructionStatus: string
  managerName: string
  isSbRelated: boolean | null
}
const formData = defineModel<Item>({
  default: {
    orderId: '',
    department: '',
    siteId: '',
    projectId: '',
    projectName: '',
    constructionName: '',
    constructionStatus: '',
    managerName: '',
    isSbRelated: null,
  },
})

const emit = defineEmits(['submit', 'cancel', 'delete', 'toEditPage'])

const onClickToEditPage = () => {
  emit('toEditPage')
}
</script>

<template>
  <div class="flex-col lg:grid lg:grid-cols-2">
    <UiFormRowDisplay
      :model-value="formData.orderId"
      label="オーダーID"
      tooltip="オーダー名を選択または入力"
      class="lg:border-l lg:border-r border-t"
    />
  </div>

  <div class="flex-col lg:grid lg:grid-cols-2">
    <UiFormRowDisplay
      :model-value="formData.siteId"
      label="サイトID"
      tooltip="サイトIDを入力"
      class="lg:border-l lg:border-r border-t"
    />

    <UiFormRowDisplay
      :model-value="formData.department"
      label="部門名/部門略称"
      tooltip="部門名または部門略称を選択してください"
      class="lg:border-r border-t"
    />

    <UiFormRowDisplay
      :model-value="formData.projectName"
      label="プロジェクト名"
      tooltip="プロジェクトIDを入力すると表示されます"
      class="lg:border-l lg:border-r border-t"
    />

    <UiFormRowDisplay
      :model-value="formData.constructionName"
      label="工事名"
      tooltip="工事名を入力"
      class="lg:border-r border-t"
    />

    <UiFormRowDisplay
      :model-value="formData.constructionStatus"
      label="工事の状態"
      tooltip="工事の状態を選択"
      class="lg:border-l lg:border-r border-t lg:border-b"
    />

    <UiFormRowDisplay
      :model-value="formData.managerName"
      label="担当者"
      tooltip="担当者（社員）を入力"
      class="lg:border-r border-t border-b"
    />

    <div class="lg:col-span-2 flex gap-10 my-10 justify-center">
      <v-btn color="primaryDark" @click="onClickToEditPage">
        <span class="font-bold px-4">編集</span>
      </v-btn>
    </div>
  </div>
</template>
