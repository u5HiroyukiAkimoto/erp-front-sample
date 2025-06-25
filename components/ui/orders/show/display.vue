<script setup lang="ts">
import { initialOrdersFormData } from '@/stores/orders/edit'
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
  props.items.isSbRelated ? 'SB関連工事' : 'SB非関連工事'
)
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
      :model-value="items.site.code"
      label="サイトID"
      tooltip="サイトIDを入力"
      class="lg:border-r border-t"
    />

    <UiFormRowDisplay
      :model-value="items.project.name"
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
      :model-value="items.constructionStatus"
      label="工事の状態"
      tooltip="工事の状態を選択"
      class="lg:border-l lg:border-r border-t"
    />

    <UiFormRowDisplay
      :model-value="sbRelatedLabel"
      label="SB関連"
      tooltip="SB関連の有無を選択"
      class="lg:border-r border-t lg:border-b"
    />

    <UiFormRowDisplay
      :model-value="items.managerName"
      label="担当者"
      tooltip="担当者（社員）を入力"
      class="lg:border-r border-t border-b lg:border-l"
    />

    <div class="lg:col-span-2 flex gap-10 my-10 justify-center">
      <v-btn color="primaryDark" @click="onClickToEditPage">
        <span class="font-bold px-4">編集</span>
      </v-btn>
    </div>
  </div>
</template>
