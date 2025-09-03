<script setup lang="ts">
import { initialOrdersFormData } from '@/stores/orders/edit'
import {
  CONSTRUCTION_STATUS_OPTIONS,
  SB_RELATED_WORK_OPTIONS,
} from '@/constants/orders'
import type { OrderData as OrdersEditData } from '@/components/containers/orders/edit/types'
type Props = {
  items: OrdersEditData | undefined
}

const props = withDefaults(defineProps<Props>(), {
  items: () => initialOrdersFormData,
})
const { items } = toRefs(props)

const emit = defineEmits(['toEditPage'])
const onClickToEditPage = () => {
  emit('toEditPage')
}

const sbRelatedLabel = computed(() =>
  items.value.isSbRelated
    ? SB_RELATED_WORK_OPTIONS[0].label
    : SB_RELATED_WORK_OPTIONS[1].label
)

const constructionStatusLabel = computed(() => {
  const status = CONSTRUCTION_STATUS_OPTIONS.find(
    (option) => option.value === items.value.constructionStatusId
  )
  return status ? status.label : '不明'
})
</script>

<template>
  <div class="flex-col lg:grid lg:grid-cols-2">
    <UiFormRowDisplay
      :model-value="items.code"
      label="オーダーID"
      tooltip="オーダー名を選択または入力"
      class="lg:border-l lg:border-r border-t"
    />

    <UiFormRowDisplay
      :model-value="items.siteId"
      label="サイトID"
      tooltip="サイトIDを入力"
      class="lg:border-r border-t"
    />

    <UiFormRowDisplay
      :model-value="items.projectName"
      label="プロジェクト名"
      tooltip="プロジェクトIDを入力すると表示されます"
      class="lg:border-l lg:border-r border-t"
    />

    <UiFormRowDisplay
      :model-value="items.name"
      label="工事名"
      tooltip="工事名を入力"
      class="lg:border-r border-t"
    />

    <UiFormRowDisplay
      :model-value="constructionStatusLabel"
      label="オーダーステータス"
      tooltip="オーダーステータスを選択"
      class="lg:border-l lg:border-r border-t"
    />

    <UiFormRowDisplay
      :model-value="sbRelatedLabel"
      label="SB関連"
      tooltip="SB関連の有無を選択"
      class="lg:border-r border-t"
    />

    <UiFormRowDisplay
      :model-value="items.managerName"
      label="担当者"
      tooltip="担当者（社員）を入力"
      class="lg:border-r border-t border-b lg:border-l"
    />

    <UiFormRowDisplay
      :model-value="items.acceptancePlannedMonth"
      label="検収予定月"
      tooltip="検収予定月を入力"
      class="lg:border-r border-t border-b"
    />

    <div class="lg:col-span-2 flex gap-10 my-10 justify-center">
      <v-btn color="primaryDark" @click="onClickToEditPage">
        <span class="font-bold px-4">編集</span>
      </v-btn>
    </div>
  </div>
</template>
